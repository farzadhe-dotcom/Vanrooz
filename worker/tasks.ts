import type { WorkflowStep } from "cloudflare:workers";
import type { Candidate } from "../shared/schema";
import type { VerifiedEvent } from "./collect";
import { hash, type Env } from "./db";
export type EditorialTask =
  | { kind: "source"; run: string; day: string; sourceId: string; timestamp: string }
  | { kind: "article"; run: string; day: string; candidate: Candidate }
  | { kind: "event"; run: string; day: string; event: VerifiedEvent };
export const CHILD_POLL_LIMIT = 18;
export async function runTask<T>(env: Env, step: WorkflowStep, name: string, task: EditorialTask): Promise<T> {
  const id = "task-" + await hash(task.run + ":" + name);
  // createBatch skips existing IDs, so replaying the start step is safe.
  await step.do(name + " start", { retries: { limit: 0, delay: "1 second" } }, async () => {
    await env.EDITORIAL.createBatch([{ id, params: task }]);
    return true;
  });
  for (let i = 0; i < CHILD_POLL_LIMIT; i++) {
    const status = await step.do(name + " status " + i, { retries: { limit: 0, delay: "1 second" } }, async () => {
      const instance = await env.EDITORIAL.get(id);
      const current = await instance.status();
      return { status: current.status, outputJson: JSON.stringify(current.output ?? null), errorCode: current.error?.message ?? "" };
    });
    if (status.status === "complete") {
      const output: unknown = JSON.parse(status.outputJson);
      if (!output || typeof output !== "object") throw Error("CHILD_OUTPUT_MISSING");
      return output as T;
    }
    if (status.status === "errored" || status.status === "terminated") {
      const code = status.errorCode;
      throw Error(/^[A-Z_0-9]+$/.test(code) ? code : "CHILD_TASK_FAILED");
    }
    if (i + 1 < CHILD_POLL_LIMIT) await step.sleep(name + " pause " + i, "10 seconds");
  }
  await step.do(name + " timeout cleanup", { retries: { limit: 0, delay: "1 second" } }, async () => {
    const instance = await env.EDITORIAL.get(id);
    const status = await instance.status();
    if (status.status !== "complete" && status.status !== "errored" && status.status !== "terminated") await instance.terminate();
    return true;
  });
  throw Error("CHILD_TASK_TIMEOUT");
}
