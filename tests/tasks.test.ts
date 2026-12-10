import { describe, expect, it, vi } from "vitest";
import { runTask, taskErrorCode, type EditorialTask } from "../worker/tasks";
import type { Env } from "../worker/db";
import type { WorkflowStep } from "cloudflare:workers";
const task: EditorialTask = { kind: "source", run: "run-a", day: "2026-12-10", sourceId: "canada", timestamp: "2026-12-10T16:00:00Z" };
function setup(reply: unknown, timeout = false) {
  const createBatch = vi.fn(async (_items: unknown) => []);
  const get = vi.fn(() => { throw Error("POLLING_FORBIDDEN"); });
  const wait = vi.fn(async (_name: string, _config: unknown) => {
    if (timeout) throw Error("timeout");
    return { payload: JSON.stringify(reply) };
  });
  const env = { EDITORIAL: { createBatch, get } } as unknown as Env;
  const step = { do: async (_name: string, _config: unknown, fn: () => Promise<unknown>) => fn(), waitForEvent: wait } as unknown as WorkflowStep;
  return { env, step, createBatch, get, wait };
}
describe("event-driven editorial tasks", () => {
  it("creates one child and waits without status requests", async () => {
    const value = { ok: true, news: [], events: [] };
    const t = setup({ ok: true, value });
    expect(await runTask(t.env, t.step, "collect canada", task)).toEqual(value);
    expect(t.createBatch).toHaveBeenCalledTimes(1);
    expect(t.get).not.toHaveBeenCalled();
    const items = t.createBatch.mock.calls[0][0] as { id: string; params: EditorialTask }[];
    expect(items[0].params.replyType).toBe(items[0].id);
    expect(t.wait).toHaveBeenCalledWith("collect canada result", { type: items[0].id, timeout: "5 minutes" });
  });
  it("propagates fatal errors and preserves item-level rejection", async () => {
    const t = setup({ ok: false, code: "BUDGET_LIMIT" });
    await expect(runTask(t.env, t.step, "collect canada", task)).rejects.toThrow("BUDGET_LIMIT");
    const v = setup({ ok: true, value: { ok: false, code: "EDITORIAL_REVIEW_FAILED" } });
    expect(await runTask(v.env, v.step, "collect canada", task)).toEqual({ ok: false, code: "EDITORIAL_REVIEW_FAILED" });
  });
  it("fails safely on timeout without polling", async () => {
    const t = setup(null, true);
    await expect(runTask(t.env, t.step, "collect canada", task)).rejects.toThrow("CHILD_RESULT_TIMEOUT");
    expect(t.get).not.toHaveBeenCalled();
  });
  it("keeps the known subrequest error code", () => expect(taskErrorCode(Error("Too many subrequests by single Worker invocation"))).toBe("SUBREQUEST_LIMIT_EXCEEDED"));
});
