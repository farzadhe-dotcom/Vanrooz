import {expect,it,describe} from "vitest";
import {load} from "cheerio";
import {allCalgaryGuides,calgaryGuidePath,showCalgaryGuides} from "../shared/calgary-guides";
import {browseState} from "../shared/browse";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Calgary travel guides",()=>{
 it("shows the complete collection under the Calgary region only, not BC or a second homepage nav",()=>{
  const metro=load(homeBody([],[],new URL("/?city=calgary",origin)));
  expect(metro("#calgary-guides h2").text()).toBe("کلگری‌گردی");
  expect(metro("#calgary-guides .guide-title-link")).toHaveLength(allCalgaryGuides.length);
  expect(metro("#calgary-guides .guide-index-heading").attr("href")).toBe(calgaryGuidePath);
  for(const path of ["/","/?city=bc","/?city=alberta","/?city=ontario","/?city=ottawa","/?city=toronto","/?city=quebec","/?city=vancouver","/?city=calgary&q=abc","/?city=calgary&page=2","/?city=calgary&topic=immigration","/?city=calgary&date=2026-12-15"]){
   expect(showCalgaryGuides(browseState(new URL(path,origin)))).toBe(false);
   expect(load(homeBody([],[],new URL(path,origin)))("#calgary-guides")).toHaveLength(0);
  }
  const home=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  expect(home(".home-guide-links")).toHaveLength(0);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===calgaryGuidePath)).toHaveLength(1);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===calgaryGuidePath).prev().attr("href")).toBe("/?city=calgary");
  expect(home('.menu-panel a[href="/?city=calgary"]').closest('details[data-region="alberta"]')).toHaveLength(1);
 });
 it("publishes a dedicated index, all Persian article pages, English sources, canonicals and sitemap",async()=>{
  expect(allCalgaryGuides.length).toBe(27);
  expect(new Set(allCalgaryGuides.map(g=>g.articlePath)).size).toBe(allCalgaryGuides.length);
  const response=await seoResponse(new Request(origin+calgaryGuidePath),env);
  expect(response?.status).toBe(200);
  const $=load(await response!.text());
  expect($("h1").text()).toBe("کلگری‌گردی");
  expect($(".guide-index-page>.back").attr("href")).toBe("/?city=calgary");
  expect($(".guide-title-link")).toHaveLength(allCalgaryGuides.length);
  expect($('link[rel=canonical]').attr("href")).toBe(origin+calgaryGuidePath);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  expect(sitemap).toContain("<loc>"+origin+calgaryGuidePath+"</loc>");
  for(const g of allCalgaryGuides){
   expect($(".guide-title-link").filter((_,el)=>$(el).attr("href")===g.articlePath)).toHaveLength(1);
   const article=await seoResponse(new Request(origin+g.articlePath),env);
   expect(article?.status).toBe(200);
   const reader=load(await article!.text());
   expect(reader(".calgary-guide-reader h1").text()).toBe(g.title);
   expect(reader(".guide-article-section h2")).toHaveLength(4);
   expect(reader(".guide-official-sources a")).toHaveLength(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect(reader('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
  expect((await seoResponse(new Request(origin+calgaryGuidePath+"/missing"),env))?.status).toBe(404);
  expect((await seoResponse(new Request(origin+calgaryGuidePath+"/"),env))?.status).toBe(301);
 });
});
