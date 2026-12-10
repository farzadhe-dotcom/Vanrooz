import { describe, expect, it, vi } from "vitest";
import { runTask, type EditorialTask } from "../worker/tasks";
import type { Env } from "../worker/db";
import type { WorkflowStep } from "cloudflare:workers";
const payload: EditorialTask = { kind: "source", run: "run-a", day: "2026-12-10", sourceId: "canada", timestamp: "2026-12-10T16:00:00Z" };
function setup(statuses: any[]) {
  const createBatch = vi.fn(async () => []);
  const status = vi.fn(async () => statuses.shift());
  const get = vi.fn(async () => ({ status }));
  const sleep = vi.fn(async () => {});
  const env = { EDITORIAL: { createBatch, get } } as unknown as Env;
  const step = { do: async (_name: string, _config: unknown, fn: () => Promise<unknown>) => fn(), sleep } as unknown as WorkflowStep;
  return { env, step, createBatch, get, sleep };
}
describe("isolated editorial workflows", () => {
  it("creates a deterministic child and waits for its successful result", async () => {
    const t = setup([{ status: "running" }, { status: "complete", output: { ok: true, news: [], events: [] } }]);
    expect(await runTask(t.env, t.step, "collect canada", payload)).toEqual({ ok: true, news: [], events: [] });
    expect(t.createBatch).toHaveBeenCalledTimes(1);
    expect(t.createBatch.mock.calls[0]).toBeDefined();
    expect(t.sleep).toHaveBeenCalledTimes(1);
  });
  it("propagates fatal errors instead of publishing incomplete work", async () => {
    const t = setup([{ status: "errored", error: { message: "BUDGET_LIMIT" } }]);
    await expect(runTask(t.env, t.step, "collect canada", payload)).rejects.toThrow("BUDGET_LIMIT");
  });
});
