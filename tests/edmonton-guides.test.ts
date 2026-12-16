import {expect,it,describe} from "vitest";
import {load} from "cheerio";
import {allEdmontonGuides,edmontonGuidePath,showEdmontonGuides} from "../shared/edmonton-guides";
import {browseState} from "../shared/browse";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Edmonton travel guides",()=>{
 it("shows the complete collection under the Edmonton region only, not BC or a second homepage nav",()=>{
  const metro=load(homeBody([],[],new URL("/?city=edmonton",origin)));
  expect(metro("#edmonton-guides h2").text()).toBe("ادمونتون‌گردی");
  expect(metro("#edmonton-guides .guide-title-link")).toHaveLength(allEdmontonGuides.length);
  expect(metro("#edmonton-guides .guide-index-heading").attr("href")).toBe(edmontonGuidePath);
  for(const path of ["/","/?city=bc","/?city=alberta","/?city=calgary","/?city=ontario","/?city=ottawa","/?city=toronto","/?city=quebec","/?city=vancouver","/?city=edmonton&q=abc","/?city=edmonton&page=2","/?city=edmonton&topic=immigration","/?city=edmonton&date=2026-12-15"]){
   expect(showEdmontonGuides(browseState(new URL(path,origin)))).toBe(false);
   expect(load(homeBody([],[],new URL(path,origin)))("#edmonton-guides")).toHaveLength(0);
  }
  const home=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  expect(home(".home-guide-links")).toHaveLength(0);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===edmontonGuidePath)).toHaveLength(1);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===edmontonGuidePath).prev().attr("href")).toBe("/?city=edmonton");
  expect(home('.menu-panel a[href="/?city=edmonton"]').prev().attr("href")).toBe("/guides/city-services/calgary");
 });
 it("publishes a dedicated index, all Persian article pages, English sources, canonicals and sitemap",async()=>{
  expect(allEdmontonGuides.length).toBe(27);
  expect(new Set(allEdmontonGuides.map(g=>g.articlePath)).size).toBe(allEdmontonGuides.length);
  const response=await seoResponse(new Request(origin+edmontonGuidePath),env);
  expect(response?.status).toBe(200);
  const $=load(await response!.text());
  expect($("h1").text()).toBe("ادمونتون‌گردی");
  expect($(".guide-index-page>.back").attr("href")).toBe("/?city=edmonton");
  expect($(".guide-title-link")).toHaveLength(allEdmontonGuides.length);
  expect($('link[rel=canonical]').attr("href")).toBe(origin+edmontonGuidePath);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  expect(sitemap).toContain("<loc>"+origin+edmontonGuidePath+"</loc>");
  for(const g of allEdmontonGuides){
   expect($(".guide-title-link").filter((_,el)=>$(el).attr("href")===g.articlePath)).toHaveLength(1);
   const article=await seoResponse(new Request(origin+g.articlePath),env);
   expect(article?.status).toBe(200);
   const reader=load(await article!.text());
   expect(reader(".edmonton-guide-reader h1").text()).toBe(g.title);
   expect(reader(".guide-article-section h2")).toHaveLength(4);
   expect(reader(".guide-official-sources a")).toHaveLength(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect(reader('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
  expect((await seoResponse(new Request(origin+edmontonGuidePath+"/missing"),env))?.status).toBe(404);
  expect((await seoResponse(new Request(origin+edmontonGuidePath+"/"),env))?.status).toBe(301);
 });
});
