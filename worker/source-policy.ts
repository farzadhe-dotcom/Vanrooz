import type {Source,Candidate} from "../shared/schema";
import {sources} from "./sources";
import {approvedUrl} from "./fetch";
// Explicitly reviewed official feeds only. No third-party newsroom, even if enabled accidentally.
// Review records: docs/OFFICIAL-MANUAL-POLICY.md. New IDs require a code review.
const federalIds=new Set(["canada","ircc","federal-alberta","federal-ontario","federal-quebec","federal-bc","federal-finance","federal-employment","federal-health","federal-housing","federal-irb","federal-transport","federal-revenue","federal-pacific-economic","federal-manitoba","federal-saskatchewan"]);
const rcmpIds=new Set(["rcmp-burnaby","rcmp-coquitlam","rcmp-langley","rcmp-north-vancouver","rcmp-richmond","rcmp-surrey"]);
export function officialSource(s:Source){
 if(!s.enabled||!s.rightsReviewed||!s.rightsNote.trim()||s.kind!=="rss"||s.feedOnly!==true)return false;
 try{
  const u=approvedUrl(s.url,s.hosts);
  if(federalIds.has(s.id))return u.hostname==="api.io.canada.ca"&&u.pathname==="/io-server/gc/news/en/v2"&&s.hosts.every(h=>["api.io.canada.ca","www.canada.ca"].includes(h));
  if(rcmpIds.has(s.id))return u.hostname==="www.rcmp.ca"&&u.pathname.startsWith("/en/feed-flux/news-nouvelles/detachment-detachement/")&&s.hosts.every(h=>["www.rcmp.ca","rcmp.ca"].includes(h));
  if(s.id==="bc-government")return u.hostname==="news.gov.bc.ca"&&u.pathname==="/feed"&&s.hosts.every(h=>h==="news.gov.bc.ca");
  if(s.id==="calgary-city")return u.hostname==="newsroom.calgary.ca"&&u.pathname.startsWith("/tagfeed/")&&s.hosts.every(h=>h==="newsroom.calgary.ca");
  if(s.id==="bank-of-canada")return u.hostname==="www.bankofcanada.ca"&&u.pathname==="/content_type/press-releases/feed/"&&s.hosts.every(h=>["www.bankofcanada.ca","bankofcanada.ca"].includes(h));
  if(s.id==="statistics-canada")return u.hostname==="www150.statcan.gc.ca"&&u.pathname==="/n1/rss/dai-quo/0-eng.atom"&&s.hosts.every(h=>["www150.statcan.gc.ca","www.statcan.gc.ca","statcan.gc.ca"].includes(h));
 }catch{}
 return false;
}
export function officialCandidate(c:Candidate){
 const s=sources.find(x=>x.id===c.sourceId);
 if(!s||!officialSource(s)||c.sourceName!==s.name||c.maxWords!==s.maxWords)return false;
 try{const u=approvedUrl(c.url,s.hosts);return u.hostname!=="api.io.canada.ca";}catch{return false;}
}
