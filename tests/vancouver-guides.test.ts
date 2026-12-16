import {expect,it,describe} from "vitest";
import {load} from "cheerio";
import {allVancouverGuides,vancouverGuidePath,showVancouverGuides} from "../shared/vancouver-guides";
import {browseState} from "../shared/browse";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Vancouver travel guides",()=>{
 it("shows the complete collection under the Metro Vancouver region only, not BC or a second homepage nav",()=>{
  const metro=load(homeBody([],[],new URL("/?city=vancouver",origin)));
  expect(metro("#vancouver-guides h2").text()).toBe("ونکوورگردی");
  expect(metro("#vancouver-guides .guide-title-link")).toHaveLength(allVancouverGuides.length);
  expect(metro("#vancouver-guides .guide-index-heading").attr("href")).toBe(vancouverGuidePath);
  for(const path of ["/","/?city=bc","/?city=ontario","/?city=vancouver&q=abc","/?city=vancouver&page=2","/?city=vancouver&topic=immigration","/?city=vancouver&date=2026-12-15"]){
   expect(showVancouverGuides(browseState(new URL(path,origin)))).toBe(false);
   expect(load(homeBody([],[],new URL(path,origin)))("#vancouver-guides")).toHaveLength(0);
  }
  const home=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  expect(home(".home-guide-links")).toHaveLength(0);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===vancouverGuidePath)).toHaveLength(1);
  expect(home(".menu-panel a.region-child").filter((_,el)=>home(el).attr("href")===vancouverGuidePath).prev().attr("href")).toBe("/?city=vancouver");
  const metroLink=home('.menu-panel a[href="/?city=vancouver"]');
  expect(metroLink.hasClass("region-child")).toBe(true);
  expect(metroLink.closest('details[data-region="bc"]')).toHaveLength(1);
  expect(metroLink.closest('details[data-region="bc"]').find('a[href="/?city=bc"]').hasClass("region-child")).toBe(false);
  expect(metroLink.next().hasClass("region-grandchild")).toBe(true);

 });
 it("publishes a dedicated index, all Persian article pages, English sources, canonicals and sitemap",async()=>{
  expect(allVancouverGuides.length).toBe(27);
  expect(new Set(allVancouverGuides.map(g=>g.articlePath)).size).toBe(allVancouverGuides.length);
  const response=await seoResponse(new Request(origin+vancouverGuidePath),env);
  expect(response?.status).toBe(200);
  const $=load(await response!.text());
  expect($("h1").text()).toBe("ونکوورگردی");
  expect($(".guide-index-page>.back").attr("href")).toBe("/?city=vancouver");
  expect($(".guide-title-link")).toHaveLength(allVancouverGuides.length);
  expect($('link[rel=canonical]').attr("href")).toBe(origin+vancouverGuidePath);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  expect(sitemap).toContain("<loc>"+origin+vancouverGuidePath+"</loc>");
  for(const g of allVancouverGuides){
   expect($(".guide-title-link").filter((_,el)=>$(el).attr("href")===g.articlePath)).toHaveLength(1);
   const article=await seoResponse(new Request(origin+g.articlePath),env);
   expect(article?.status).toBe(200);
   const reader=load(await article!.text());
   expect(reader(".vancouver-guide-reader h1").text()).toBe(g.title);
   expect(reader(".guide-article-section h2")).toHaveLength(4);
   expect(reader(".guide-official-sources a")).toHaveLength(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect(reader('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
  expect((await seoResponse(new Request(origin+vancouverGuidePath+"/missing"),env))?.status).toBe(404);
  expect((await seoResponse(new Request(origin+vancouverGuidePath+"/"),env))?.status).toBe(301);
 });
});
