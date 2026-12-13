import {describe,it,expect} from "vitest";
import {officialSource,officialCandidate} from "../worker/source-policy";
import {sources} from "../worker/sources";
describe("official-only ingestion",()=>{
 it("allows current 26 explicitly reviewed official feeds and blocks unreviewed/unknown feeds",()=>{expect(sources.filter(officialSource)).toHaveLength(26);const s=sources.find(x=>x.id==="canada")!;expect(officialSource({...s,id:"cbc"})).toBe(false);expect(officialSource({...s,rightsReviewed:false})).toBe(false);expect(officialSource({...s,feedOnly:false})).toBe(false);expect(officialSource({...s,hosts:[...s.hosts,"cbc.ca"]})).toBe(false)});
 it("rejects external media links even if presented as an official candidate",()=>{const s=sources.find(x=>x.id==="canada")!;const c={id:"x",sourceId:s.id,sourceName:s.name,url:"https://www.canada.ca/en/news/test",title:"Test",publishedAt:"2026-12-13T00:00:00Z",text:"test",hash:"x",section:s.section,maxWords:s.maxWords,imageKey:s.imageKey};expect(officialCandidate(c)).toBe(true);expect(officialCandidate({...c,url:"https://www.cbc.ca/news/test"})).toBe(false)});
});
