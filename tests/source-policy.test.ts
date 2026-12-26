import {describe,it,expect} from "vitest";
import {officialSource,officialCandidate} from "../worker/source-policy";
import {sources} from "../worker/sources";
describe("official-only ingestion",()=>{
 it("allows current 46 explicitly reviewed official feeds and blocks unreviewed/unknown feeds",()=>{expect(sources.filter(officialSource)).toHaveLength(46);const s=sources.find(x=>x.id==="canada")!;expect(officialSource({...s,id:"cbc"})).toBe(false);expect(officialSource({...s,rightsReviewed:false})).toBe(false);expect(officialSource({...s,feedOnly:false})).toBe(false);expect(officialSource({...s,hosts:[...s.hosts,"cbc.ca"]})).toBe(false)});
 it("allows the 13 newly reviewed feeds with unique IDs",()=>{const ids=["rcmp-bc-all","rcmp-bc-highway","rcmp-pacific","rcmp-ihit","rcmp-bowen-island","rcmp-maple-ridge","rcmp-pitt-meadows","rcmp-university","rcmp-white-rock","federal-cbsa","federal-cfia","federal-environment","federal-competition"];expect(new Set(sources.map(s=>s.id)).size).toBe(sources.length);for(const id of ids){const s=sources.find(x=>x.id===id)!;expect(officialSource(s)).toBe(true);expect(officialSource({...s,hosts:[...s.hosts,"cbc.ca"]})).toBe(false);expect(officialSource({...s,rightsReviewed:false})).toBe(false)}});
 it("restricts newly approved RCMP feeds to their reviewed endpoints",()=>{const s=sources.find(x=>x.id==="rcmp-bc-all")!;expect(officialSource({...s,url:"https://www.rcmp.ca/en/feed-flux/news-nouvelles/division/f"})).toBe(false);const metro=sources.find(x=>x.id==="rcmp-white-rock")!;expect(officialSource({...metro,url:"https://www.rcmp.ca/en/feed-flux/news-nouvelles/detachment-detachement/790"})).toBe(false)});
 it("restricts the seven new official feeds to their exact reviewed endpoints",()=>{
   const ids=["bc-transportation","bc-health","bc-housing","bc-labour","bc-public-safety","bc-finance","federal-consumer-recalls"];
   for(const id of ids){const s=sources.find(x=>x.id===id)!;expect(officialSource(s)).toBe(true);expect(officialSource({...s,url:s.url+"?extra=1"})).toBe(false);expect(officialSource({...s,rightsReviewed:false})).toBe(false)}
   const s=sources.find(x=>x.id==="federal-consumer-recalls")!;
   const candidate={id:"test",sourceId:s.id,sourceName:s.name,url:"https://recalls-rappels.canada.ca/en/alert-recall/test",title:"Test",publishedAt:"2026-12-24T12:00:00Z",text:"test",hash:"test",section:s.section,maxWords:s.maxWords,imageKey:s.imageKey};
   expect(officialCandidate(candidate)).toBe(true);expect(officialCandidate({...candidate,url:s.url})).toBe(false);expect(officialCandidate({...candidate,url:"http://rsams-drupal-nginx/en/alert-recall/test"})).toBe(false);
 });
 it("rejects external media links even if presented as an official candidate",()=>{const s=sources.find(x=>x.id==="canada")!;const c={id:"x",sourceId:s.id,sourceName:s.name,url:"https://www.canada.ca/en/news/test",title:"Test",publishedAt:"2026-12-13T00:00:00Z",text:"test",hash:"x",section:s.section,maxWords:s.maxWords,imageKey:s.imageKey};expect(officialCandidate(c)).toBe(true);expect(officialCandidate({...c,url:"https://www.cbc.ca/news/test"})).toBe(false)});
});
