import { describe, expect, it } from "vitest";
import { reviewItem } from "../worker/review-item";
describe("item-local editorial review", () => {
  it("retains approved reports and excludes rejected reports", async () => {
    const results = await Promise.all([
      reviewItem(async () => "approved"),
      reviewItem(async () => { throw Error("EDITORIAL_REVIEW_FAILED"); }),
      reviewItem(async () => "another approved"),
    ]);
    expect(results).toEqual([
      { ok: true, value: "approved" },
      { ok: false, code: "EDITORIAL_REVIEW_FAILED" },
      { ok: true, value: "another approved" },
    ]);
  });
  it.each(["EVIDENCE_SPAN_INVALID", "EDITORIAL_LIMIT", "EVENT_REVIEW_FAILED"])("excludes %s", async (code) => {
    expect(await reviewItem(async () => { throw Error(code); })).toEqual({ ok: false, code });
  });
  it.each(["BUDGET_LIMIT", "OPENAI_HTTP_401", "DATABASE_HTTP_503", "LICENSED_IMAGE_MISSING"])("does not hide %s", async (code) => {
    await expect(reviewItem(async () => { throw Error(code); })).rejects.toThrow(code);
  });
});
