import {describe,it,expect} from "vitest";
import {EditorialRejection,reviewItem} from "../worker/review-item";
describe("editorial diagnostics",()=>{
 it("preserves actionable rejection reasons",async()=>expect(await reviewItem(async()=>{throw new EditorialRejection(["attempt 1: EVIDENCE_SPAN_INVALID","attempt 2: unsupported date"])})).toEqual({ok:false,code:"EDITORIAL_REVIEW_FAILED",detail:["attempt 1: EVIDENCE_SPAN_INVALID","attempt 2: unsupported date"]}));
 it("does not hide budget failures",async()=>expect(reviewItem(async()=>{throw Error("BUDGET_LIMIT")})).rejects.toThrow("BUDGET_LIMIT"));
});