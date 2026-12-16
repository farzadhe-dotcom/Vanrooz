import {expect,it,describe} from "vitest";
import {load} from "cheerio";
import {allOttawaGuides,ottawaGuidePath,showOttawaGuides} from "../shared/ottawa-guides";
import {browseState} from "../shared/browse";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Ottawa travel guides",()=>{
 it("shows the complete collection under the Ottawa region only, not BC or a second homepage nav",()=>{
  const metro=load(homeBody([],[],new URL("/?city=ottawa",origin)));
  expect(metro("#ottawa-guides h2").text()).toBe("اتاواگردی");
  expect(metro("#ottawa-guides .guide-title-link")).toHaveLength(allOttawaGuides.length);
  expect(metro("#ottawa-guides .guide-index-heading").attr("href")).toBe(ottawaGuidePath);
  for(const path of ["/","/?city=bc","/?city=ontario","/?city=toronto","/?city=quebec","/?city=vancouver","/?city=ottawa&q=abc","/?city=ottawa&page=2","/?city=ottawa&topic=immigration","/?city=ottawa&date=2026-12-15"]){
   expect(showOttawaGuides(browseState(new URL(path,origin)))).toBe(false);
   expect(load(homeBody([],[],new URL(path,origin)))("#ottawa-guides")).toHaveLength(0);
  }
  const home=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  expect(home(".home-guide-links")).toHaveLength(0);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===ottawaGuidePath)).toHaveLength(1);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===ottawaGuidePath).prev().attr("href")).toBe("/?city=ottawa");
 });
 it("publishes a dedicated index, all Persian article pages, English sources, canonicals and sitemap",async()=>{
  expect(allOttawaGuides.length).toBe(27);
  expect(new Set(allOttawaGuides.map(g=>g.articlePath)).size).toBe(allOttawaGuides.length);
  const response=await seoResponse(new Request(origin+ottawaGuidePath),env);
  expect(response?.status).toBe(200);
  const $=load(await response!.text());
  expect($("h1").text()).toBe("اتاواگردی");
  expect($(".guide-index-page>.back").attr("href")).toBe("/?city=ottawa");
  expect($(".guide-title-link")).toHaveLength(allOttawaGuides.length);
  expect($('link[rel=canonical]').attr("href")).toBe(origin+ottawaGuidePath);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  expect(sitemap).toContain("<loc>"+origin+ottawaGuidePath+"</loc>");
  for(const g of allOttawaGuides){
   expect($(".guide-title-link").filter((_,el)=>$(el).attr("href")===g.articlePath)).toHaveLength(1);
   const article=await seoResponse(new Request(origin+g.articlePath),env);
   expect(article?.status).toBe(200);
   const reader=load(await article!.text());
   expect(reader(".ottawa-guide-reader h1").text()).toBe(g.title);
   expect(reader(".guide-article-section h2")).toHaveLength(4);
   expect(reader(".guide-official-sources a")).toHaveLength(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect(reader('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
  expect((await seoResponse(new Request(origin+ottawaGuidePath+"/missing"),env))?.status).toBe(404);
  expect((await seoResponse(new Request(origin+ottawaGuidePath+"/"),env))?.status).toBe(301);
 });
});
