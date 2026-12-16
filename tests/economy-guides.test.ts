import {provincialGuides} from "../shared/provincial-guides";
import {describe,expect,it} from "vitest";
import {load as loadHtml} from "cheerio";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
import {economyGuideContent} from "../shared/economy-guide-content";
import {allEconomyGuides,getEconomyGuide,economyGuideReviewedOn} from "../shared/economy-guides";
import {homeBody} from "../worker/seo-html";
import {navigationAvailability} from "../shared/newsroom-home";
import type {Article,Edition} from "../shared/schema";
import {fallbackNewsImage} from "../shared/news-image";

const article:Article={id:"2026-12-15-economy",section:"canada",headline:"خبر اقتصاد نمونه",category:"اقتصاد",intro:"خلاصه خبر",paragraphs:["متن خبر"],publishedAt:"2026-12-15T12:00:00Z",sourceName:"منبع",sourceUrl:"https://example.com",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-15",publishedAt:"2026-12-15T12:00:00Z",note:"",articles:[article],events:[]};
const html=(path:string,editions=[edition])=>homeBody(editions,[],new URL(path,"https://parsivancouver.com"));
const shell='<!DOCTYPE html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("work and finance guides",()=>{
 it("renders nineteen linked articles after economy news and remains visible without news",()=>{
  const page=html("/?topic=economy");
  expect(page.indexOf(article.headline)).toBeGreaterThan(-1);
  expect(page.indexOf(article.headline)).toBeLessThan(page.indexOf('id="economy-guides"'));
  expect(allEconomyGuides).toHaveLength(19);
  expect(new Set(allEconomyGuides.map(g=>g.id)).size).toBe(19);
  const $=loadHtml(page);
  expect($("#economy-guides a.guide-title-link").length).toBe(19+provincialGuides.filter(g=>g.topic==="economy").length);
  for(const g of allEconomyGuides){expect(page).toContain(g.title);expect(page).toContain('href="'+g.articlePath+'"');expect(getEconomyGuide(g.id)).toEqual(g);}
  expect(navigationAvailability([]).topics).toContain("economy");
  expect(html("/?topic=economy",[])).toContain('id="economy-guides"');
 });
 it("keeps unrelated and filtered news separate",()=>{
  for(const path of ["/","/?topic=news","/?topic=immigration","/?topic=life","/?topic=events","/?topic=economy&page=2","/?topic=economy&q=کار","/?topic=economy&date=2026-12-15","/?topic=economy&city=bc"])
   expect(html(path)).not.toContain('id="economy-guides"');
 });
 it("serves every Persian guide with English official sources, canonical and article metadata",async()=>{
  expect(Object.keys(economyGuideContent).sort()).toEqual(allEconomyGuides.map(g=>g.id).sort());
  for(const guide of allEconomyGuides){
   const content=economyGuideContent[guide.id];
   expect(content.sections.length).toBeGreaterThanOrEqual(4);
   expect(content.sections.flatMap(s=>s.items).join(" ").length).toBeGreaterThan(700);
   expect(content.sources.length).toBeGreaterThanOrEqual(2);
   const response=await seoResponse(new Request("https://parsivancouver.com"+guide.articlePath),env);
   expect(response?.status).toBe(200);
   const $=loadHtml(await response!.text());
   expect($(".economy-guide-reader h1").text()).toBe(guide.title);
   expect($(".guide-article-section h2").length).toBe(content.sections.length);
   expect($(".guide-official-sources ul").attr("lang")).toBe("en");
   expect($(".guide-official-sources ul").attr("dir")).toBe("ltr");
   expect($(".guide-official-sources a").map((_,a)=>$(a).attr("href")).get()).toEqual(content.sources.map(s=>s.url));
   expect($('link[rel=canonical]').attr("href")).toBe("https://parsivancouver.com"+guide.articlePath);
   expect(JSON.parse($('script[type="application/ld+json"]').text())["@type"]).toBe("Article");
   expect($(".economy-guide-reader time").attr("datetime")).toBe(economyGuideReviewedOn);
   expect($(".economy-guide-reader .back").last().attr("href")).toBe("/guides/economy");
  }
 });
 it("returns 404 for unknown economy guides and includes all articles in the sitemap",async()=>{
  expect((await seoResponse(new Request("https://parsivancouver.com/guides/economy/nonexistent"),env))?.status).toBe(404);
  const sm=await seoResponse(new Request("https://parsivancouver.com/sitemap-pages.xml"),env);
  const xml=await sm!.text();
  for(const g of allEconomyGuides)expect(xml).toContain("https://parsivancouver.com"+g.articlePath);
 });
});
