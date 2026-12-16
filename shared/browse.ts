import type {Article,Edition} from "./schema";
import {articleRegions,matchesRegion,validRegion,regionLabel,type Region} from "./regions";
import {matchesTopic,validTopic} from "./topics";
import {validDay} from "./date";
import {mergeNews} from "./feed";
const regionalOrder:Region[]=["vancouver","bc","victoria","kelowna","nanaimo","ontario","toronto","ottawa","hamilton","london","kitchener-waterloo","windsor","alberta","calgary","edmonton","quebec","montreal","quebec-city","manitoba","winnipeg","saskatchewan","saskatoon","regina","nova-scotia","halifax","new-brunswick","moncton","fredericton","newfoundland-labrador","st-johns","other"];
export const provinceOptions:[Region,string][]=[["all","همه‌ی کانادا"],...regionalOrder.map((id):[Region,string]=>[id,id==="other"?"سایر":regionLabel(id)])];
export const pageSize=12;
export function browseRegion(raw:string|null,day=""):Region{return raw===null||raw===""?"all":validRegion(raw);}
export function browseMatches(a:Article,city:Region){return city==="vancouver"?articleRegions(a).has("bc")||articleRegions(a).has("vancouver"):matchesRegion(a,city);}
export function normalizeSearch(s:string){return s.normalize("NFKC").toLowerCase().replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064b-\u065f\u0670]/g,"").replace(/[‌‍]/g," ").replace(/[۰-۹]/g,x=>String("۰۱۲۳۴۵۶۷۸۹".indexOf(x))).replace(/[٠-٩]/g,x=>String("٠١٢٣٤٥٦٧٨٩".indexOf(x))).replace(/\s+/g," ").trim();}
export function searchMatches(a:Article,q:string){const text=normalizeSearch([a.headline,a.category,a.intro,...a.paragraphs,a.sourceName].join(" "));return normalizeSearch(q).split(" ").filter(Boolean).every(t=>text.includes(t));}
export function browseState(url:URL){const raw=url.searchParams.get("date")||"",day=validDay(raw)?raw:"",topic=validTopic(url.searchParams.get("topic")),city=browseRegion(url.searchParams.get("city"),day),q=(url.searchParams.get("q")||"").trim().slice(0,160),page=Math.min(100000,Math.max(1,Math.floor(Number(url.searchParams.get("page"))||1))),layout=["magazine","editorial","briefing"].includes(url.searchParams.get("layout")||"")?url.searchParams.get("layout")!:"";return {day,topic,city,q,page,layout};}
export type BrowseState=ReturnType<typeof browseState>;
export function browsePath(s:Partial<BrowseState>={}){const q=new URLSearchParams();if(s.day)q.set("date",s.day);if(s.topic&&s.topic!=="all")q.set("topic",s.topic);if(s.city)q.set("city",s.city);if(s.q)q.set("q",s.q);if(s.page&&s.page>1)q.set("page",String(s.page));if(s.layout)q.set("layout",s.layout);return "/"+(q.size?"?"+q.toString():"");}
export function browseResults(editions:Edition[],s:BrowseState){
 const all=mergeNews(s.day?editions.filter(e=>e.date===s.day):editions).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)||a.id.localeCompare(b.id));
 const relevant=all.filter(a=>matchesTopic(a,s.topic)&&searchMatches(a,s.q));
 const provinces=provinceOptions.filter(([id])=>id==="all"||relevant.some(a=>matchesRegion(a,id)));
 const matching=relevant.filter(a=>browseMatches(a,s.city)),start=(s.page-1)*pageSize;
 return {provinces,total:matching.length,news:matching.slice(start,start+pageSize),hasMore:start+pageSize<matching.length};
}
export function regionMenuLabel(city:Region){return provinceOptions.find(([id])=>id===city)?.[1]||"همه‌ی کانادا";}

