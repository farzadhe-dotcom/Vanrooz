import type { Candidate } from "../shared/schema";
export type RejectedCandidate={id:string;hash?:string;code:string;detail?:string[];policy?:string};
export const editorialPolicyVersion="official-v3";
export type RankDecision={id:string;eventKey:string;score:number;reason:string;significantChange:boolean;disposition:"review"|"duplicate"|"irrelevant"};
// Never treat an omitted or invalid answer as an editorial rejection.
export function reconcileRanking(candidates:Pick<Candidate,"id">[],decisions:RankDecision[]){
 const valid=new Map<string,RankDecision>();const expected=new Set(candidates.map(c=>c.id));
 for(const d of decisions){if(!expected.has(d.id)||valid.has(d.id)||!Number.isFinite(d.score)||d.score<0||d.score>100||!d.reason.trim()||(d.disposition==="review"&&!/^[a-z0-9-]{3,160}$/.test(d.eventKey)))continue;valid.set(d.id,d);}
 return {ranked:[...valid.values()].sort((a,b)=>b.score-a.score),missing:candidates.filter(c=>!valid.has(c.id)).map(c=>c.id)};
}
export function reviewBatches<T>(items:T[],size=8){const out:T[][]=[];for(let i=0;i<items.length;i+=size)out.push(items.slice(i,i+size));return out;}

const editorialRejections=new Set(["EDITORIAL_REVIEW_FAILED","EVIDENCE_SPAN_INVALID","EDITORIAL_LIMIT","ARTICLE_VALIDATION_FAILED"]);
export function isItemFailure(code:string){return editorialRejections.has(code)||["OPENAI_INCOMPLETE","OPENAI_CONTENT_FILTER","OPENAI_REFUSAL","AI_SCHEMA_INVALID"].includes(code)}
export function rejectedUnchanged(c:Pick<Candidate,"id"|"hash">,rejected:RejectedCandidate[]){return rejected.some(r=>r.id===c.id&&r.hash===c.hash&&editorialRejections.has(r.code))}
export function distinctCandidates(candidates:Candidate[]){
 const byId=new Map<string,Candidate>();
 for(const c of candidates){const old=byId.get(c.id);if(!old||c.text.length>old.text.length)byId.set(c.id,c)}
 const byTitle=new Map<string,Candidate>();
 for(const c of byId.values()){
  const key=c.title.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim()||c.id;
  const old=byTitle.get(key);if(!old||c.text.length>old.text.length)byTitle.set(key,c);
 }
 return [...byTitle.values()];
}

// Metro first, then BC, while guaranteeing regular opportunities for other regions.
export function prioritizeCandidates(items:Candidate[]):Candidate[]{
 const metro:Candidate[]=[],bc:Candidate[]=[],other:Candidate[]=[];
 for(const item of [...items].sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)||a.id.localeCompare(b.id))){
  if(item.section==="vancouver")metro.push(item);
  else if(["bc-government","federal-bc","federal-pacific-economic"].includes(item.sourceId)||/\b(?:british columbia|victoria|kelowna|nanaimo|abbotsford|chilliwack|kamloops|prince george|okanagan)\b/i.test(item.title))bc.push(item);
  else other.push(item);
 }
 const ordered:Candidate[]=[];for(let i=0;i<Math.max(metro.length,bc.length,other.length);i++){if(metro[i])ordered.push(metro[i]);if(bc[i])ordered.push(bc[i]);if(other[i])ordered.push(other[i]);}return ordered;
}
