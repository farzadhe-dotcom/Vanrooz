import {afterEach,describe,it,expect,vi} from "vitest";
import {parseIndicators,getIndicators,statisticsBody,parseParkRecords,getParks,parksBody,parksPath,statisticsPath} from "../worker/public-data";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
import {load} from "cheerio";
const entry=(title:string,value:string,geo="0",day="2026-12-18")=>({title:{en:title},value:{en:value},geo_code:geo,release_date:day,refper:{en:"November 2026"},growth_rate:{growth:{en:"0.2%"},details:{en:"(monthly change)"}},daily_url:{en:"/daily-quotidien/261218/dq261218a-eng.htm"}});
const indicators=(...rows:unknown[])=>({results:{indicators:rows}});
const park=(id:number,name="Park "+id,neighbourhood="Downtown",washrooms="Y")=>({parkid:id,name,neighbourhoodname:neighbourhood,streetnumber:100,streetname:"Main St",washrooms,facilities:"N",hectare:2.25});
const parks=(results:unknown[],total=results.length)=>({results,total_count:total});
afterEach(()=>vi.unstubAllGlobals());
describe("official Canadian public information APIs",()=>{
 it("selects Canadian, dated, known indicators and never guesses inflation from the CPI index",()=>{
  const parsed=parseIndicators(indicators(entry("Unemployment rate","6.5%"),entry("Employment","20,000,000"),entry("Consumer Price Index","160.5"),entry("Unemployment rate","1.0%","5"),entry("Employment","invalid"),entry("Employment","10,000","0","2025-01-01")));
  expect(parsed.map(x=>x.label)).toEqual(["نرخ بیکاری","تعداد شاغلان","شاخص قیمت مصرف‌کننده"]);
  expect(parsed[0].value).toBe("6.5%");
  expect(parsed[1].value).toBe("20,000,000");
  expect(parsed[2].value).toBe("160.5");
 });
 it("displays official growth-only inflation without claiming an index level",()=>{
  const data=parseIndicators(indicators({...entry("Consumer Price Index",""),growth_rate:{growth:{en:"2.4%"},details:{en:"(12-month change)"}}},entry("Employment level","21,124,000"),{...entry("Shelter",""),growth_rate:{growth:{en:"1.4%"},details:{en:"(12-month change)"}}}));
  expect(data[0].value).toBe("21,124,000");
  expect(data[1]).toMatchObject({label:"نرخ تورم سالانه (شاخص قیمت مصرف‌کننده)",value:"2.4%",valueDetails:"تغییر نسبت به ۱۲ ماه قبل",growth:""});
  expect(data[2].value).toBe("1.4%");
 });
 it("displays official dates, values, source and an unavailable state",async()=>{
  vi.stubGlobal("fetch",vi.fn(async()=>Response.json(indicators(entry("Employment","20,000,000"),entry("Unemployment rate","6.5%"),entry("Consumer Price Index","160.5")))));
  const html=await statisticsBody();
  expect(html).toContain("۶٫۵٪"); expect(html).toContain("نوامبر ۲۰۲۶");expect(html).toContain("۱۸ دسامبر ۲۰۲۶");expect(html).toContain("Statistics Canada");expect(html).not.toContain("invalid");
  vi.stubGlobal("fetch",vi.fn(async()=>new Response("",{status:503})));
  expect(await getIndicators()).toEqual([]);
  expect(await statisticsBody()).toContain("فعلاً در دسترس نیست");
 });
 it("parses municipal facilities without treating missing details as available",()=>{
  const data=parseParkRecords(parks([park(1),{...park(2),washrooms:null,hectare:null},{}]))!;
  expect(data.records.length).toBe(2);expect(data.records[0].washrooms).toBe(true);expect(data.records[1].washrooms).toBe(null);expect(data.records[1].area).toBe(null);
 });
 it("loads every page and preserves partial status if a page fails",async()=>{
  const request=vi.fn(async(url:string)=>url.includes("offset=0")?Response.json(parks(Array.from({length:100},(_,i)=>park(i+1)),101)):Response.json(parks([park(101)],101)));
  const result=await getParks(request as typeof fetch);
  expect(result?.parks.length).toBe(101);expect(result?.complete).toBe(true);expect(request).toHaveBeenCalledTimes(2);
  const incomplete=await getParks((async(url:string)=>url.includes("offset=0")?Response.json(parks([park(1)],101)):new Response("",{status:503})) as typeof fetch);
  expect(incomplete?.complete).toBe(false);
 });
 it("offers server-rendered filters and source links and includes new canonical paths in sitemap",async()=>{
  vi.stubGlobal("fetch",vi.fn(async()=>Response.json(parks([park(1,"A Park"),park(2,"B Park","Killarney","N")]))));
  const $=load(await parksBody(new URLSearchParams({washroom:"1"})));
  expect($(".park-card").length).toBe(1);expect($(".park-card h3").text()).toBe("A Park");expect($("form").attr("action")).toBe(parksPath);expect($(".park-card").text()).toContain("۲٫۲۵");expect($.text()).toContain("Open Government Licence");
  const sitemap=await (await seoResponse(new Request("https://parsivancouver.com/sitemap-pages.xml"),{} as Env))!.text();
  expect(sitemap).toContain("https://parsivancouver.com"+parksPath);expect(sitemap).toContain("https://parsivancouver.com"+statisticsPath);expect(sitemap).not.toContain("?city=all");
 });
});
