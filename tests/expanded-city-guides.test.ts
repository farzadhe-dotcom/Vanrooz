import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {expandedCollections,allExpandedGuides,expandedGuideForState} from "../shared/expanded-city-guides";
import {expandedIndexForState} from "../shared/expanded-city-index";
import {addedCities,addedCityParent,addedGuidePath,addedCityName} from "../shared/expanded-regions";
import {browseState} from "../shared/browse";
import {matchesRegion,validRegion,articlePlace} from "../shared/regions";
import {homeBody,renderDocument} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("expanded city collections",()=>{
 it("creates 15 cities with 75 independent articles and exactly matching client index",()=>{
  expect(expandedCollections).toHaveLength(15);
  expect(allExpandedGuides).toHaveLength(75);
  expect(new Set(allExpandedGuides.map(g=>g.articlePath)).size).toBe(75);
  for(const c of expandedCollections){
   const s=browseState(new URL("/?city="+c.city,origin));
   expect(expandedGuideForState(s)?.city).toBe(c.city);
   expect(expandedIndexForState(s)?.guides).toEqual(c.guides.map(({id,title,articlePath})=>({id,title,articlePath})));
   expect(expandedGuideForState({...s,page:2})).toBeUndefined();
   expect(expandedGuideForState({...s,q:"abc"})).toBeUndefined();
   expect(expandedGuideForState({...s,topic:"immigration"})).toBeUndefined();
   const $=load(homeBody([],[],new URL("/?city="+c.city,origin)));
   expect($("#"+c.city+"-guides .guide-title-link")).toHaveLength(5);
  }
 });
 it("nests cities and guide links under their province, leaving horizontal navigation unchanged",()=>{
  const $=load(renderDocument(shell,homeBody([],[],new URL("/",origin)),{title:"Home",description:"",path:"/"}));
  const links=$(".menu-panel a").toArray();
  for(const [id] of addedCities){
   const cityLink=$('.menu-panel a[href="/?city='+id+'"]');
   const parentLink=$('.menu-panel a[href="/?city='+addedCityParent(id)+'"]');
   expect(cityLink.hasClass("region-child")).toBe(true);
   expect(parentLink.hasClass("region-child")).toBe(false);
   expect(cityLink.closest('details[data-region="'+addedCityParent(id)+'"]')).toHaveLength(1);
   expect(links.indexOf(cityLink[0])).toBeGreaterThan(links.indexOf(parentLink[0]));
   expect(cityLink.next().attr("href")).toBe(addedGuidePath(id));
   expect(cityLink.next().hasClass("region-grandchild")).toBe(true);
  }
  expect($(".newsroom-nav a[href^='/guides/'][href$='/winnipeg']")).toHaveLength(0);
 });
 it("routes historic articles by headline and retains provincial and legacy other coverage",()=>{
  for(const [id] of addedCities)expect(validRegion(id)).toBe(id);
  const a={headline:"افتتاح مرکز جدید در وینیپگ",section:"canada" as const,sourceName:"دولت کانادا"};
  expect(matchesRegion(a,"winnipeg")).toBe(true);
  expect(matchesRegion(a,"manitoba")).toBe(true);
  expect(matchesRegion(a,"other")).toBe(true);
  expect(matchesRegion(a,"halifax")).toBe(false);
  expect(articlePlace(a)).toBe("وینیپگ");
  const b={...a,headline:"برنامه در کلونا",section:"vancouver" as const};
  expect(matchesRegion(b,"kelowna")).toBe(true);
  expect(matchesRegion(b,"bc")).toBe(true);
  expect(matchesRegion(b,"vancouver")).toBe(false);
  expect(matchesRegion({...a,headline:"خبر جدید در لندن انتاریو"},"london")).toBe(true);
  expect(matchesRegion({...a,headline:"خبر جدید در لندن انگلستان"},"london")).toBe(false);
  expect(matchesRegion({...a,headline:"خبر کبک‌سیتی"},"quebec-city")).toBe(true);
  expect(matchesRegion({...a,headline:"خبر مونترال"},"quebec-city")).toBe(false);
 });
 it("serves every index and guide with Persian body, official English sources, canonical and sitemap",async()=>{
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  for(const c of expandedCollections){
   const index=await seoResponse(new Request(origin+c.path),env);
   expect(index?.status).toBe(200);
   const $=load(await index!.text());
   expect($("h1").text()).toBe(c.title);
   expect($(".guide-title-link")).toHaveLength(5);
   expect($(".guide-index-page>.back").attr("href")).toBe("/?city="+c.city);
   expect(sitemap).toContain("<loc>"+origin+c.path+"</loc>");
   expect((await seoResponse(new Request(origin+c.path+"/missing"),env))?.status).toBe(404);
   expect((await seoResponse(new Request(origin+c.path+"/"),env))?.status).toBe(301);
   for(const g of c.guides){
    const response=await seoResponse(new Request(origin+g.articlePath),env);
    expect(response?.status).toBe(200);
    const $=load(await response!.text());
    expect($("h1").text()).toBe(g.title);
    expect($(".guide-article-section")).toHaveLength(3);
    expect($(".guide-official-sources a").length).toBeGreaterThanOrEqual(2);
    expect($('link[rel=canonical]').attr("href")).toBe(origin+g.articlePath);
    expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
   }
  }
 });
});
