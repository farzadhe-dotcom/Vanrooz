import {provincialGuides} from "../shared/provincial-guides";
import {describe,expect,it} from "vitest";
import {load as loadHtml} from "cheerio";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
import {lifeGuideContent} from "../shared/life-guide-content";
import {allLifeGuides,getLifeGuide,lifeGuideReviewedOn,lifeGuideTitle} from "../shared/life-guides";
import {homeBody} from "../worker/seo-html";
import {navigationAvailability} from "../shared/newsroom-home";
import type {Article,Edition} from "../shared/schema";
import {fallbackNewsImage} from "../shared/news-image";

const article:Article={id:"2026-12-15-housing",section:"canada",headline:"خبر مسکن نمونه",category:"مسکن",intro:"خلاصه خبر",paragraphs:["متن خبر"],publishedAt:"2026-12-15T12:00:00Z",sourceName:"منبع",sourceUrl:"https://example.com",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-15",publishedAt:"2026-12-15T12:00:00Z",note:"",articles:[article],events:[]};
const html=(path:string,editions=[edition])=>homeBody(editions,[],new URL(path,"https://parsivancouver.com"));
const shell='<!DOCTYPE html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("life in Canada guides",()=>{
 it("renders twenty linked articles after life news and remains visible without news",()=>{
  const page=html("/?topic=life");
  expect(page.indexOf(article.headline)).toBeGreaterThan(-1);
  expect(page.indexOf(article.headline)).toBeLessThan(page.indexOf('id="life-guides"'));
  expect(allLifeGuides).toHaveLength(20);
  expect(new Set(allLifeGuides.map(g=>g.id)).size).toBe(20);
  const $=loadHtml(page);
  expect($("#life-guides a.guide-title-link").length).toBe(20+provincialGuides.filter(g=>g.topic==="life").length);
  for(const g of allLifeGuides){expect(page).toContain(g.title);expect(page).toContain('href="'+g.articlePath+'"');expect(getLifeGuide(g.id)).toEqual(g);}
  expect(navigationAvailability([]).topics).toContain("life");
  expect(html("/?topic=life",[])).toContain('id="life-guides"');
 });
 it("keeps unrelated and filtered news separate",()=>{
  for(const path of ["/","/?topic=news","/?topic=immigration","/?topic=events","/?topic=life&page=2","/?topic=life&q=خانه","/?topic=life&date=2026-12-15","/?topic=life&city=bc"])
   expect(html(path)).not.toContain('id="life-guides"');
 });
 it("serves every Persian guide with English official sources, canonical and article metadata",async()=>{
  expect(Object.keys(lifeGuideContent).sort()).toEqual(allLifeGuides.map(g=>g.id).sort());
  for(const guide of allLifeGuides){
   const content=lifeGuideContent[guide.id];
   expect(content.sections.length).toBeGreaterThanOrEqual(4);
   expect(content.sections.flatMap(s=>s.items).join(" ").length).toBeGreaterThan(700);
   expect(content.sources.length).toBeGreaterThanOrEqual(2);
   const response=await seoResponse(new Request("https://parsivancouver.com"+guide.articlePath),env);
   expect(response?.status).toBe(200);
   const $=loadHtml(await response!.text());
   expect($(".life-guide-reader h1").text()).toBe(guide.title);
   expect($(".guide-article-section h2").length).toBe(content.sections.length);
   expect($(".guide-official-sources ul").attr("lang")).toBe("en");
   expect($(".guide-official-sources ul").attr("dir")).toBe("ltr");
   const hrefs=$(".guide-official-sources a").map((_,a)=>$(a).attr("href")).get();
   expect(hrefs).toEqual(content.sources.map(s=>s.url));
   expect($('link[rel=canonical]').attr("href")).toBe("https://parsivancouver.com"+guide.articlePath);
   expect(JSON.parse($('script[type="application/ld+json"]').text())["@type"]).toBe("Article");
   expect($(".life-guide-reader time").attr("datetime")).toBe(lifeGuideReviewedOn);
   expect($(".life-guide-reader .back").first().attr("href")).toBe("/?topic=life#life-guides");
  }
 });
 it("returns 404 for unknown life guides and includes all articles in the sitemap",async()=>{
  expect((await seoResponse(new Request("https://parsivancouver.com/guides/life/nonexistent"),env))?.status).toBe(404);
  const sm=await seoResponse(new Request("https://parsivancouver.com/sitemap-pages.xml"),env);
  const xml=await sm!.text();
  for(const g of allLifeGuides)expect(xml).toContain("https://parsivancouver.com"+g.articlePath);
 });
});
