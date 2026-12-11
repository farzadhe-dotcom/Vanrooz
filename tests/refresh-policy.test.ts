import {describe,it,expect} from "vitest";
import {distinctCandidates,rejectedUnchanged,isItemFailure} from "../worker/refresh-policy";
import type {Candidate} from "../shared/schema";
const c=(id:string,title:string,text:string,hash="hash"):Candidate=>({id,title,text,hash,sourceId:"a",sourceName:"a",url:"https://example.com/"+id,publishedAt:"2026-12-11T00:00:00Z",section:"canada",maxWords:100,imageKey:"canada"});
describe("resilient refresh",()=>{
 it("deduplicates matching URLs and normalized headlines, preferring longer evidence",()=>expect(distinctCandidates([c("1","A title","short"),c("1","A title","longer evidence"),c("2","A TITLE!","short"),c("3","Different","facts")]).map(x=>[x.id,x.text])).toEqual([["1","longer evidence"],["3","facts"]]));
 it("skips previously rejected unchanged facts but not changed material or transient API errors",()=>{const a=c("1","A","text");expect(rejectedUnchanged(a,[{id:"1",hash:"hash",code:"EDITORIAL_REVIEW_FAILED"}])).toBe(true);expect(rejectedUnchanged({...a,hash:"new"},[{id:"1",hash:"hash",code:"EDITORIAL_REVIEW_FAILED"}])).toBe(false);expect(rejectedUnchanged(a,[{id:"1",hash:"hash",code:"OPENAI_INCOMPLETE"}])).toBe(false)});
 it("distinguishes recoverable item errors from budget and infrastructure failures",()=>{expect(isItemFailure("OPENAI_INCOMPLETE")).toBe(true);expect(isItemFailure("AI_SCHEMA_INVALID")).toBe(true);expect(isItemFailure("BUDGET_LIMIT")).toBe(false);expect(isItemFailure("DATABASE_HTTP_503")).toBe(false)});
});
