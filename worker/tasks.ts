import type { WorkflowStep } from "cloudflare:workers";
import type { Candidate } from "../shared/schema";
import type { VerifiedEvent } from "./collect";
import { hash, type Env } from "./db";
export type EditorialTask = { replyType?: string } & (
  | { kind: "source"; run: string; day: string; sourceId: string; timestamp: string }
  | { kind: "article"; run: string; day: string; candidate: Candidate }
  | { kind: "event"; run: string; day: string; event: VerifiedEvent }
);
export function taskErrorCode(error: unknown): string {
  const message = error instanceof Error ? error.message : "";
  if (/too many subrequests/i.test(message)) return "SUBREQUEST_LIMIT_EXCEEDED";
  return /^[A-Z_0-9]+$/.test(message) ? message : "CHILD_TASK_FAILED";
}
export async function runTask<T>(env: Env, step: WorkflowStep, name: string, task: EditorialTask): Promise<T> {
  const id = "task-" + await hash(task.run + ":" + name);
  // One create request; no status polling. The child sends a uniquely typed
  // completion event, buffered even if it arrives before waitForEvent.
  await step.do(name + " start", { retries: { limit: 0, delay: "1 second" } }, async () => {
    await env.EDITORIAL.createBatch([{ id, params: { ...task, replyType: id } }]);
    return true;
  });
  let payload: string;
  try {
    const event = await step.waitForEvent<string>(name + " result", { type: id, timeout: task.kind==="article"?"13 minutes":"5 minutes" });
    payload = event.payload;
  } catch {
    throw Error("CHILD_RESULT_TIMEOUT");
  }
  let output: any;
  try { output = JSON.parse(payload); } catch { throw Error("CHILD_OUTPUT_INVALID"); }
  if (output?.ok === false) throw Error(taskErrorCode(Error(output.code)));
  if (output?.ok !== true || !output.value || typeof output.value !== "object") throw Error("CHILD_OUTPUT_MISSING");
  return output.value as T;
}
