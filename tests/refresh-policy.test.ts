import {describe,it,expect} from "vitest";
import {distinctCandidates,rejectedUnchanged,isItemFailure,reconcileRanking,reviewBatches,prioritizeCandidates} from "../worker/refresh-policy";
import type {Candidate} from "../shared/schema";
const c=(id:string,title:string,text:string,hash="hash"):Candidate=>({id,title,text,hash,sourceId:"a",sourceName:"a",url:"https://example.com/"+id,publishedAt:"2026-12-11T00:00:00Z",section:"canada",maxWords:100,imageKey:"canada"});
describe("resilient refresh",()=>{
 it("deduplicates matching URLs and normalized headlines, preferring longer evidence",()=>expect(distinctCandidates([c("1","A title","short"),c("1","A title","longer evidence"),c("2","A TITLE!","short"),c("3","Different","facts")]).map(x=>[x.id,x.text])).toEqual([["1","longer evidence"],["3","facts"]]));
 it("skips previously rejected unchanged facts but not changed material or transient API errors",()=>{const a=c("1","A","text");expect(rejectedUnchanged(a,[{id:"1",hash:"hash",code:"EDITORIAL_REVIEW_FAILED"}])).toBe(true);expect(rejectedUnchanged({...a,hash:"new"},[{id:"1",hash:"hash",code:"EDITORIAL_REVIEW_FAILED"}])).toBe(false);expect(rejectedUnchanged(a,[{id:"1",hash:"hash",code:"OPENAI_INCOMPLETE"}])).toBe(false)});
 it("distinguishes recoverable item errors from budget and infrastructure failures",()=>{expect(isItemFailure("OPENAI_INCOMPLETE")).toBe(true);expect(isItemFailure("AI_SCHEMA_INVALID")).toBe(true);expect(isItemFailure("BUDGET_LIMIT")).toBe(false);expect(isItemFailure("DATABASE_HTTP_503")).toBe(false)});
});

describe("complete editorial queue",()=>{
 const decision=(id:string,disposition:"review"|"duplicate"|"irrelevant"="review",score=1)=>({id,eventKey:"test-event",score,reason:"specific reason",significantChange:false,disposition});
 it("does not discard low-priority stories or alternative unpublished sources with the same event key",()=>{const r=reconcileRanking([{id:"a"},{id:"b"}],[decision("a"),decision("b")]);expect(r.ranked.map(x=>x.id)).toEqual(["a","b"]);expect(r.missing).toEqual([])});
 it("identifies missing or invalid classifications for retry instead of silently excluding them",()=>{const r=reconcileRanking([{id:"a"},{id:"b"},{id:"c"}],[decision("a","duplicate"),{...decision("b"),eventKey:""} ,decision("unknown")]);expect(r.ranked.map(x=>x.id)).toEqual(["a"]);expect(r.missing).toEqual(["b","c"])});
 it("places every eligible candidate in a bounded batch",()=>expect(reviewBatches(Array.from({length:25},(_,i)=>i)).map(x=>x.length)).toEqual([8,8,8,1]));
});

it("prioritizes metro and BC while keeping all national candidates",()=>{const national=Array.from({length:45},(_,i)=>c("n"+i,"National "+i,"facts"));const local={...c("local","Burnaby update","facts"),section:"vancouver" as const};const bc={...c("bc","BC update","facts"),sourceId:"bc-government"};const result=prioritizeCandidates([...national,bc,local]);expect(result.slice(0,3).map(x=>x.id)).toEqual(["local","bc","n0"]);expect(result).toHaveLength(47);});
