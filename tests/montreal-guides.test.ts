import {expect,it,describe} from "vitest";
import {load} from "cheerio";
import {allMontrealGuides,montrealGuidePath,showMontrealGuides} from "../shared/montreal-guides";
import {browseState} from "../shared/browse";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Montreal travel guides",()=>{
 it("shows the complete collection under the Greater Montreal region only, not other regions or a second homepage nav",()=>{
  const metro=load(homeBody([],[],new URL("/?city=montreal",origin)));
  expect(metro("#montreal-guides h2").text()).toBe("مونترال‌گردی");
  expect(metro("#montreal-guides .guide-title-link")).toHaveLength(allMontrealGuides.length);
  expect(metro("#montreal-guides .guide-index-heading").attr("href")).toBe(montrealGuidePath);
  for(const path of ["/","/?city=bc","/?city=quebec","/?city=toronto","/?city=vancouver","/?city=montreal&q=abc","/?city=montreal&page=2","/?city=montreal&topic=immigration","/?city=montreal&date=2026-12-15"]){
   expect(showMontrealGuides(browseState(new URL(path,origin)))).toBe(false);
   expect(load(homeBody([],[],new URL(path,origin)))("#montreal-guides")).toHaveLength(0);
  }
  const home=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  expect(home(".home-guide-links")).toHaveLength(0);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===montrealGuidePath)).toHaveLength(1);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===montrealGuidePath).prev().attr("href")).toBe("/?city=montreal");
 });
 it("publishes a dedicated index, all Persian article pages, English sources, canonicals and sitemap",async()=>{
  expect(allMontrealGuides.length).toBe(28);
  expect(new Set(allMontrealGuides.map(g=>g.articlePath)).size).toBe(allMontrealGuides.length);
  const response=await seoResponse(new Request(origin+montrealGuidePath),env);
  expect(response?.status).toBe(200);
  const $=load(await response!.text());
  expect($("h1").text()).toBe("مونترال‌گردی");
  expect($(".guide-index-page>.back").attr("href")).toBe("/?city=montreal");
  expect($(".guide-title-link")).toHaveLength(allMontrealGuides.length);
  expect($('link[rel=canonical]').attr("href")).toBe(origin+montrealGuidePath);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  expect(sitemap).toContain("<loc>"+origin+montrealGuidePath+"</loc>");
  for(const g of allMontrealGuides){
   expect($(".guide-title-link").filter((_,el)=>$(el).attr("href")===g.articlePath)).toHaveLength(1);
   const article=await seoResponse(new Request(origin+g.articlePath),env);
   expect(article?.status).toBe(200);
   const reader=load(await article!.text());
   expect(reader(".montreal-guide-reader h1").text()).toBe(g.title);
   expect(reader(".guide-article-section h2")).toHaveLength(4);
   expect(reader(".guide-official-sources a")).toHaveLength(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect(reader('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
  expect((await seoResponse(new Request(origin+montrealGuidePath+"/missing"),env))?.status).toBe(404);
  expect((await seoResponse(new Request(origin+montrealGuidePath+"/"),env))?.status).toBe(301);
 });
});
it("offers province-specific guide links on both Quebec and Montreal regional pages",async()=>{
 for(const city of ["quebec","montreal"]){
  const $=load(homeBody([],[],new URL("/?city="+city,origin)));
  const links=$('[aria-labelledby="quebec-guide-links-title"] a.guide-title-link');
  expect(links).toHaveLength(3);
  for(const topic of ["immigration","economy","life"]){
   const path="/guides/"+topic;
   expect(links.filter((_,a)=>$(a).attr("href")===path+"#quebec")).toHaveLength(1);
   const res=await seoResponse(new Request(origin+path),env);
   const page=load(await res!.text());
   expect(page("#quebec h3").text()).toBe("کبک");
   expect(page("#quebec .guide-title-link").length).toBeGreaterThanOrEqual(8);
  }
 }
});
