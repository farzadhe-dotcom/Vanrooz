import type {Source,Candidate} from "../shared/schema";
import {sources} from "./sources";
import {approvedUrl} from "./fetch";
// Explicitly reviewed official feeds only. No third-party newsroom, even if enabled accidentally.
// Review records: docs/OFFICIAL-MANUAL-POLICY.md. New IDs require a code review.
const federalIds=new Set(["canada","ircc","federal-alberta","federal-ontario","federal-quebec","federal-bc","federal-finance","federal-employment","federal-health","federal-housing","federal-irb","federal-transport","federal-revenue","federal-pacific-economic","federal-manitoba","federal-saskatchewan","federal-cbsa","federal-cfia","federal-environment","federal-competition"]);
const rcmpIds=new Set(["rcmp-burnaby","rcmp-coquitlam","rcmp-langley","rcmp-north-vancouver","rcmp-richmond","rcmp-surrey"]);
const additionalRcmpPaths=new Map<string,string>([
 ["rcmp-bc-all","/en/feed-flux/news-nouvelles/division/e"],
 ["rcmp-bc-highway","/en/feed-flux/news-nouvelles/detachment-detachement/646"],
 ["rcmp-pacific","/en/feed-flux/news-nouvelles/detachment-detachement/614"],
 ["rcmp-ihit","/en/feed-flux/news-nouvelles/detachment-detachement/628"],
 ["rcmp-bowen-island","/en/feed-flux/news-nouvelles/detachment-detachement/656"],
 ["rcmp-maple-ridge","/en/feed-flux/news-nouvelles/detachment-detachement/790"],
 ["rcmp-pitt-meadows","/en/feed-flux/news-nouvelles/detachment-detachement/787"],
 ["rcmp-university","/en/feed-flux/news-nouvelles/detachment-detachement/726"],
 ["rcmp-white-rock","/en/feed-flux/news-nouvelles/detachment-detachement/729"],
]);
const bcMinistryPaths = new Map<string,string>([["bc-transportation","/ministries/transportation-and-infrastructure/feed"],["bc-health","/ministries/health/feed"],["bc-housing","/news-subscribe/housing-affordability/feed"],["bc-labour","/ministries/post-secondary-education-and-labour/feed"],["bc-public-safety","/ministries/public-safety-and-solicitor-general/feed"],["bc-finance","/ministries/finance/feed"]]);
export function officialSource(s:Source){
 if(!s.enabled||!s.rightsReviewed||!s.rightsNote.trim()||s.kind!=="rss"||s.feedOnly!==true)return false;
 try{
  const u=approvedUrl(s.url,s.hosts);
  if(federalIds.has(s.id))return u.hostname==="api.io.canada.ca"&&u.pathname==="/io-server/gc/news/en/v2"&&s.hosts.every(h=>["api.io.canada.ca","www.canada.ca"].includes(h));
  if(additionalRcmpPaths.has(s.id))return u.hostname==="www.rcmp.ca"&&u.pathname===additionalRcmpPaths.get(s.id)&&s.hosts.every(h=>["www.rcmp.ca","rcmp.ca"].includes(h));
  if(rcmpIds.has(s.id))return u.hostname==="www.rcmp.ca"&&u.pathname.startsWith("/en/feed-flux/news-nouvelles/detachment-detachement/")&&s.hosts.every(h=>["www.rcmp.ca","rcmp.ca"].includes(h));
  if(bcMinistryPaths.has(s.id))return u.hostname==="news.gov.bc.ca"&&u.pathname===bcMinistryPaths.get(s.id)&&!u.search&&s.hosts.every(h=>h==="news.gov.bc.ca");
  if(s.id==="federal-consumer-recalls")return u.hostname==="recalls-rappels.canada.ca"&&u.pathname==="/en/feed/consumer-products-alerts-recalls"&&!u.search&&s.hosts.every(h=>h==="recalls-rappels.canada.ca");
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
 try{const u=approvedUrl(c.url,s.hosts);return u.hostname!=="api.io.canada.ca"&&(s.id!=="federal-consumer-recalls"||u.pathname.startsWith("/en/alert-recall/"));}catch{return false;}
}
