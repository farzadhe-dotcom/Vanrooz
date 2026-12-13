import {describe,it,expect} from "vitest";
import {browseState,browseResults,browsePath,searchMatches,pageSize} from "../shared/browse";
import {homeBody,archiveBody} from "../worker/seo-html";
import {fallbackNewsImage} from "../shared/news-image";
import type {Article,Edition} from "../shared/schema";
const u=(p:string)=>new URL(p,"https://parsivancouver.com");
const a=(id:string,section:Article["section"],headline:string,stamp:string,category="خبر"):Article=>({id,section,headline,category,intro:"خلاصه آزمایشی خبر در صفحه اصلی",paragraphs:["متن آزمایشی برای بررسی جست‌وجوی خبرها."],publishedAt:stamp,sourceName:"منبع رسمی",sourceUrl:"https://example.com/news/"+id,olderReason:"",image:fallbackNewsImage});
const ed=(date:string,articles:Article[]):Edition=>({date,publishedAt:date+"T20:00:00Z",note:"",articles,events:[]});
const metro=a("metro","vancouver","خبر محلی ونکوور","2026-12-10T20:00:00Z"),bc=a("bc","canada","خبر بریتیش کلمبیا","2026-12-12T12:00:00Z"),on=a("on","toronto","خبر تورنتو","2026-12-11T12:00:00Z"),imm=a("imm","canada","مهاجرت و اجازه کار کانادا","2026-12-10T14:00:00Z","مهاجرت");
const data=[ed("2026-12-12",[bc]),ed("2026-12-11",[on]),ed("2026-12-10",[metro,imm])];
describe("mobile browse",()=>{
 it("defaults to metro and BC, retains all and legacy dated links",()=>{expect(browseResults(data,browseState(u("/"))).news.map(a=>a.id)).toEqual(["bc","metro"]);expect(browseResults(data,browseState(u("/?city=all"))).total).toBe(4);expect(browseResults(data,browseState(u("/?date=2026-12-11"))).total).toBe(1);expect(browseResults(data,browseState(u("/?city=toronto"))).news[0].id).toBe("on")});
 it("Ontario includes Toronto and empty provinces are hidden",()=>{const r=browseResults(data,browseState(u("/?city=ontario")));expect(r.news[0].id).toBe("on");expect(r.provinces.map(x=>x[0])).toEqual(["all","bc","ontario"])});
 it("searches prior editions with normalized Persian and explicit filters",()=>{expect(searchMatches(imm,"مهاجرت")).toBe(true);expect(browseResults(data,browseState(u("/?city=all&topic=immigration"))).news[0].id).toBe("imm");expect(browseResults(data,browseState(u("/?city=all&topic=immigration&date=2026-12-11"))).total).toBe(0);expect(browseResults(data,browseState(u("/?city=all&q=اجازه+كار"))).news[0].id).toBe("imm")});
 it("orders and pages older results",()=>{const records=Array.from({length:25},(_,i)=>a("n"+i,"vancouver","خبر محلی "+i,new Date(Date.UTC(2026,11,1,i)).toISOString()));const editions=[ed("2026-12-12",records)];const r=browseResults(editions,browseState(u("/")));expect(r.news).toHaveLength(pageSize);expect(r.hasMore).toBe(true);expect(browseResults(editions,browseState(u("/?page=3"))).news).toHaveLength(1);expect(browsePath({city:"all",page:2,q:"خبر"})).toContain("page=2")});
 it("renders compact controls and archive without top date picker or latest tab",()=>{const html=homeBody(data,[],u("/"));expect(html).toContain("region-switch");expect(html).toContain("کل کانادا");expect(html).toContain('type="search"');expect(html).not.toContain('name="date"');expect(html).not.toContain('archive-bar');expect(html).not.toContain(">آخرین مطالب</a>");expect(archiveBody(["2026-12-11"])).toContain("date=2026-12-11")});
});