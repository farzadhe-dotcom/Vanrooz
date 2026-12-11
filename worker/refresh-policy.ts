import type { Candidate } from "../shared/schema";
export type RejectedCandidate={id:string;hash?:string;code:string};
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
