import {provincialGuides,provinceNames} from "../shared/provincial-guides";
import {describe,expect,it} from "vitest";
import {load} from "cheerio";
import {homeBody} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
import {guideNavigation} from "../shared/guide-navigation";
import {allImmigrationGuides} from "../shared/immigration-guides";
import {allLifeGuides} from "../shared/life-guides";
import {allEconomyGuides} from "../shared/economy-guides";
const origin="https://parsivancouver.com";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
const html=(path:string)=>load(homeBody([],[],new URL(path,origin)));
describe("hierarchical guide navigation",()=>{
 it("keeps the parents as direct news links and provides nested guide indexes per topic",()=>{
  const $=html("/");
  expect($(".newsroom-nav .guide-nav-group")).toHaveLength(3);
  expect($(".home-guide-links,.home-guide-link")).toHaveLength(0);
  for(const [topic,g] of Object.entries(guideNavigation)){
   const parent=$('.guide-nav-group').filter((_,el)=>$(el).children('a').attr('href')==="/?topic="+topic);
   expect(parent).toHaveLength(1);
   expect(parent.find("details summary").attr("aria-label")).toBeTruthy();
   expect(parent.find(".guide-nav-panel a").attr("href")).toBe(g.path);
   expect(parent.find(".guide-nav-panel a").first().text()).toBe(g.label);
   expect($("a").filter((_,a)=>$(a).attr("href")===g.path)).toHaveLength(1);
   const section=html("/?topic="+topic);
   expect(section("#"+topic+"-guides .guide-index-heading").attr("href")).toBe(g.path);
  }
 });
 it("serves three distinct guide-only index pages, preserving all existing article paths",async()=>{
  for(const [topic,g,articles] of [
    ["immigration",guideNavigation.immigration,allImmigrationGuides],
    ["life",guideNavigation.life,allLifeGuides],
    ["economy",guideNavigation.economy,allEconomyGuides]
  ] as const){
   const res=await seoResponse(new Request(origin+g.path),env);
   expect(res?.status).toBe(200);
   const $=load(await res!.text());
   expect($("h1").text()).toBe(g.title);
   expect($(".newsroom-list,.story,.newsroom-headlines")).toHaveLength(0);
   expect($(".guide-title-link")).toHaveLength(articles.length+provincialGuides.filter(g=>g.topic===topic).length);
   for(const name of Object.values(provinceNames))expect($(".guide-group h3").filter((_,el)=>$(el).text()===name)).toHaveLength(1);
   for(const article of articles)expect($(".guide-title-link").filter((_,a)=>$(a).attr("href")===article.articlePath)).toHaveLength(1);
   expect($(".guide-index-page>.back").attr("href")).toBe("/?topic="+topic);
   expect($(".guide-nav-panel a[aria-current=page]").attr("href")).toBe(g.path);
   expect($('link[rel=canonical]').attr("href")).toBe(origin+g.path);
   const redir=await seoResponse(new Request(origin+g.path+"/"),env);
   expect(redir?.status).toBe(301);
   expect(redir?.headers.get("location")).toBe(origin+g.path);
  }
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  for(const g of Object.values(guideNavigation))expect(sitemap).toContain("<loc>"+origin+g.path+"</loc>");
 });
});
