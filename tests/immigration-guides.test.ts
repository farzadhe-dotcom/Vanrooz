import {describe,expect,it} from "vitest";
import {load as loadHtml} from "cheerio";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
import {immigrationGuideContent,guidesReviewedOn,officialFeeSource,officialTimeSource} from "../shared/immigration-guide-content";
import {immigrationGuideGroups,immigrationGuideTitle,allImmigrationGuides,getImmigrationGuide} from "../shared/immigration-guides";
import {homeBody} from "../worker/seo-html";
import {navigationAvailability} from "../shared/newsroom-home";
import type {Article,Edition} from "../shared/schema";
import {fallbackNewsImage} from "../shared/news-image";

const article:Article={id:"2026-12-15-immigration",section:"canada",headline:"خبر مهاجرت نمونه",category:"مهاجرت",intro:"خلاصه خبر",paragraphs:["متن خبر"],publishedAt:"2026-12-15T12:00:00Z",sourceName:"منبع",sourceUrl:"https://example.com",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-15",publishedAt:"2026-12-15T12:00:00Z",note:"",articles:[article],events:[]};
const html=(path:string,editions=[edition])=>homeBody(editions,[],new URL(path,"https://parsivancouver.com"));
describe("immigration guides",()=>{
 it("renders nineteen linked Persian articles after immigration news",()=>{
  const page=html("/?topic=immigration");
  expect(page).toContain("اخبار مهاجرت");
  expect(page.indexOf(article.headline)).toBeLessThan(page.indexOf('id="immigration-guides"'));
  expect(page).toContain("برای مطالعه شرایط، مدارک و مراحل اقدام روی هر عنوان بزنید");
  const guides=immigrationGuideGroups.flatMap(group=>group.guides);
  expect(guides).toHaveLength(19);
  expect(new Set(guides.map(g=>g.id)).size).toBe(19);
  for(const g of guides){expect(page).toContain(g.title);expect(page).toContain('href="'+g.articlePath+'"');expect(getImmigrationGuide(g.id)).toEqual(g);}
 });
 it("keeps other pages and filtered news separate",()=>{
  for(const path of ["/","/?topic=news","/?topic=events","/?topic=immigration&page=2","/?topic=immigration&q=مهاجرت","/?topic=immigration&date=2026-12-15","/?topic=immigration&city=bc"])
    expect(html(path)).not.toContain('id="immigration-guides"');
 });
 it("keeps guide navigation accessible even without immigration news",()=>{
  expect(navigationAvailability([]).topics).toContain("immigration");
  expect(html("/?topic=immigration",[])).toContain(immigrationGuideTitle);
 });
});

const shell='<!DOCTYPE html><html lang="fa" dir="rtl"><head><title>old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
describe("Persian evergreen guide routes",()=>{
 it("has a complete standalone Persian guide and English primary source for each index entry",async()=>{
  expect(Object.keys(immigrationGuideContent).sort()).toEqual(allImmigrationGuides.map(g=>g.id).sort());
  for(const guide of allImmigrationGuides){
   const content=immigrationGuideContent[guide.id];
   expect(content.sections.length).toBeGreaterThanOrEqual(4);
   expect(content.sections.flatMap(s=>s.items).join(" ").length).toBeGreaterThan(700);
   expect(content.sources.length).toBeGreaterThanOrEqual(3);
   const response=await seoResponse(new Request("https://parsivancouver.com"+guide.articlePath),env);
   expect(response?.status).toBe(200);
   const $=loadHtml(await response!.text());
   expect($(".immigration-guide-reader h1").text()).toBe(guide.title);
   expect($(".immigration-guide-reader .guide-article-section h2").length).toBeGreaterThanOrEqual(6);
   expect($(".guide-official-sources ul").attr("lang")).toBe("en");
   const hrefs=$(".guide-official-sources a").map((_,a)=>$(a).attr("href")).get();
   for(const url of [guide.source,...content.sources.map(s=>s.url),officialFeeSource.url,officialTimeSource.url])expect(hrefs).toContain(url);
   expect($('link[rel=canonical]').attr("href")).toBe("https://parsivancouver.com"+guide.articlePath);
   expect(JSON.parse($('script[type="application/ld+json"]').text())["@type"]).toBe("Article");
   expect($(".immigration-guide-reader time").attr("datetime")).toBe(guidesReviewedOn);
   expect($(".immigration-guide-reader .back").first().attr("href")).toBe("/?topic=immigration#immigration-guides");
  }
 });
 it("returns 404 for unknown guide routes and includes all published articles in the sitemap",async()=>{
  const bad=await seoResponse(new Request("https://parsivancouver.com/guides/immigration/nonexistent"),env);
  expect(bad?.status).toBe(404);
  const sm=await seoResponse(new Request("https://parsivancouver.com/sitemap-pages.xml"),env);
  const xml=await sm!.text();
  for(const g of allImmigrationGuides)expect(xml).toContain("https://parsivancouver.com"+g.articlePath);
 });
});
