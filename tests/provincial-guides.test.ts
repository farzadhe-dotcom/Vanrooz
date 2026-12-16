import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {provincialGuides,provinceNames,guideScope} from "../shared/provincial-guides";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("provincial guides",()=>{
 it("adds unique articles for each of four provinces and topics",()=>{
  expect(new Set(provincialGuides.map(g=>g.articlePath)).size).toBe(provincialGuides.length);
  for(const topic of ["immigration","life","economy"] as const)for(const province of ["bc","on","ab","qc"] as const){
   if(topic==="life"&&province==="bc")continue; // existing 13 BC articles
   expect(provincialGuides.some(g=>g.topic===topic&&g.province===province)).toBe(true);
  }
  expect(guideScope("life","msp")).toBe("bc");
  expect(guideScope("life","sin")).toBe("national");
  expect(guideScope("economy","tfsa")).toBe("national");
  expect(guideScope("immigration","rural")).toBe("regional");
 });
 it("serves every new guide with its province, Persian explanation, English sources, canonical, and sitemap entry",async()=>{
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  for(const g of provincialGuides){
   const response=await seoResponse(new Request(origin+g.articlePath),env);
   expect(response?.status,g.articlePath).toBe(200);
   const $=load(await response!.text());
   expect($(".reader h1").text()).toBe(g.title);
   expect($(".reader .meta").text()).toContain(provinceNames[g.province]);
   expect($(".guide-article-section h2").length).toBeGreaterThanOrEqual(3);
   expect($(".guide-official-sources a").length).toBe(g.content.sources.length);
   expect(g.content.sources.length).toBeGreaterThanOrEqual(2);
   expect($("link[rel=canonical]").attr("href")).toBe(origin+g.articlePath);
   expect(sitemap).toContain("<loc>"+origin+g.articlePath+"</loc>");
  }
 });
});
