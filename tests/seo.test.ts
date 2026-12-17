import {load} from "cheerio";
import {cityServiceIds,localTopics,localCityTopicPath} from "../shared/local-directory-navigation";
import {cityTopicSeo,homeSeoTitle,homeSeoDescription} from "../worker/priority-seo";
import {describe,it,expect} from "vitest";
import {renderDocument,articleBody,homeBody,infoBody,sitemapXml,sitemapIndex,robotsTxt,safeJson} from "../worker/seo-html";
import {articlePath,validArticleId} from "../shared/site-pages";
import {fallbackNewsImage} from "../shared/news-image";
import type {Article,Edition} from "../shared/schema";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const shell='<!doctype html><html lang="fa" dir="rtl"><head><title>old</title><meta name="description" content="old"><link rel="stylesheet" href="/assets/style.css"><script type="module" src="/assets/app.js"></script></head><body><div id="root"></div></body></html>';
const a:Article={id:"2026-12-10-test",section:"vancouver",headline:"خبر آزمایشی <script>alert(1)</script>",category:"خبر",intro:"این خلاصه خبر آزمایشی است که برای تست آماده شده",paragraphs:["متن کامل خبر بدون اجرای جاوااسکریپت دیده می‌شود."],publishedAt:"2026-12-10T15:00:00Z",sourceName:"منبع رسمی",sourceUrl:"https://example.com/news",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-10",publishedAt:"2026-12-10T18:00:00Z",note:"",articles:[a],events:[]};
describe("server HTML and SEO",()=>{
 it("includes full text, source, dates, metadata, canonical and structured data without JS module",()=>{const html=renderDocument(shell,articleBody(a,edition),{title:a.headline,description:a.intro,path:articlePath(a.id),article:a,publishedAt:edition.publishedAt});expect(html).toContain(a.paragraphs[0]);expect(html).toContain(a.sourceUrl);expect(html).toContain('property="og:type" content="article"');expect(html).toContain('https://parsivancouver.com/news/2026-12-10-test');expect(html).toContain("NewsArticle");expect(html).toContain(edition.publishedAt);expect(html).not.toContain('type="module"');expect(html).not.toContain('<script>alert(1)</script>');expect(html).toContain('dir="rtl"');expect(html).toContain('/assets/style.css')});
 it("renders home cards and safe client bootstrap",()=>{const html=renderDocument(shell,homeBody([edition],[edition.date],new URL("https://parsivancouver.com/")),{title:"اخبار",description:"توضیحات",path:"/"},{client:true,bootstrap:{editions:[edition]}});expect(html).toContain(a.intro);expect(html).toContain('href="/news/2026-12-10-test"');expect(html).toContain('type="module"');expect(html).toContain("initial-news");expect(safeJson("</script>")).not.toContain("<")});
 it("includes one meaningful headline H1 on the news homepage even without any news, plus website and publisher schema",()=>{
  for(const data of [[edition],[]]){
   const $=load(renderDocument(shell,homeBody(data,[],new URL("https://parsivancouver.com/")),{title:homeSeoTitle,description:homeSeoDescription,path:"/"}));
   expect($("h1")).toHaveLength(1);
   expect($("h1").text()).toBe(homeSeoTitle);
   const graph=JSON.parse($('script[type="application/ld+json"]').text())["@graph"];
   expect(graph.find((n:{[key:string]:unknown})=>n["@type"]==="WebSite")).toMatchObject({name:"پارسی ونکوور",url:"https://parsivancouver.com/"});
   expect(graph.find((n:{[key:string]:unknown})=>n["@type"]==="Organization")).toMatchObject({name:"پارسی ونکوور"});
   for(const city of ["vancouver","toronto","montreal","calgary","edmonton"])expect($('a[href="/guides/local/businesses/'+city+'"]').length).toBeGreaterThan(0);
  }
 });
 it("uses city-specific titles and descriptions on all local topic pages and keeps canonical URLs",async()=>{
  const titles=new Set<string>(),descriptions=new Set<string>();
  for(const city of cityServiceIds)for(const [topic] of localTopics){
   const m=cityTopicSeo(city,topic);titles.add(m.title);descriptions.add(m.description);
  }
  expect(titles.size).toBe(cityServiceIds.length*localTopics.length);
  expect(descriptions.size).toBe(cityServiceIds.length*localTopics.length);
  const env={ASSETS:{fetch:async()=>new Response(shell)}} as unknown as Env;
  for(const city of ["vancouver","toronto","calgary","montreal"] as const){
   const path=localCityTopicPath(city,"businesses");
   const response=await seoResponse(new Request("https://parsivancouver.com"+path),env);
   expect(response?.status).toBe(200);
   const $=load(await response!.text());
   expect($("title").text()).toBe(cityTopicSeo(city,"businesses").title+" | پارسی ونکوور");
   expect($('meta[name="description"]').attr("content")).toBe(cityTopicSeo(city,"businesses").description);
   expect($('link[rel="canonical"]').attr("href")).toBe("https://parsivancouver.com"+path);
   expect(JSON.parse($('script[type="application/ld+json"]').text())["@type"]).toBe("CollectionPage");
   expect($('a[href="/guides/local/cost-of-living/'+city+'"]').length).toBeGreaterThan(0);
   expect($("[data-business-card]").length).toBeGreaterThan(0);
  }
 });
 it("labels an actual organizational news byline without treating a logo as the article image or inventing dates",()=>{
  const $=load(renderDocument(shell,articleBody(a,edition),{title:a.headline,description:a.intro,path:articlePath(a.id),article:a,publishedAt:edition.publishedAt}));
  const schema=JSON.parse($('script[type="application/ld+json"]').text());
  expect(schema["@type"]).toBe("NewsArticle");
  expect(schema.author.name).toBe("پارسی ونکوور");
  expect(schema.datePublished).toBe(edition.publishedAt);
  expect(schema.image).toBeUndefined();
  expect($(".article-source").text()).toContain("تهیه و انتشار: پارسی ونکوور");
  const guide=load(renderDocument(shell,"<h1>راهنما</h1>",{title:"راهنما",description:"راهنمای فارسی",path:"/guides/example",guide:{reviewedOn:"2026-12-17",sources:[]}}));
  const guideSchema=JSON.parse(guide('script[type="application/ld+json"]').text());
  expect(guideSchema.dateModified).toBe("2026-12-17");
  expect(guideSchema.datePublished).toBeUndefined();
 });
 it("renders contact only with verified configured domain address",()=>{expect(infoBody("contact",undefined)).toContain("هنوز فعال نشده");expect(infoBody("contact","personal@gmail.com")).not.toContain("personal@gmail.com");expect(infoBody("contact","contact@parsivancouver.com")).toContain("mailto:contact@parsivancouver.com");expect(infoBody("about",null)).toContain("منابع خبری");expect(infoBody("about",null)).not.toContain("به‌روزرسانی و انتخاب خبر");expect(infoBody("about",null)).not.toContain("نقش هوش مصنوعی و کنترل کیفیت")});
 it("makes discoverable XML and robots and rejects traversal",()=>{expect(sitemapXml([{path:articlePath(a.id)}])).toContain("/news/2026-12-10-test");expect(sitemapIndex(["/sitemap-2026-12.xml"])).toContain("sitemapindex");expect(robotsTxt).toContain("Sitemap: https://parsivancouver.com/sitemap.xml");expect(validArticleId("../x")).toBe(false)});
 it("excludes only homepage query variants from the pages sitemap while retaining all guide listings",async()=>{
  const origin="https://parsivancouver.com";
  const response=await seoResponse(new Request(origin+"/sitemap-pages.xml"),{} as Env);
  expect(response?.status).toBe(200);
  const xml=await response!.text();
  const locations=[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
  for(const path of ["/?city=all","/?topic=news","/?topic=events","/?archive=1"])expect(locations).not.toContain(origin+path);
  for(const path of ["/","/about","/contact","/guides/immigration","/guides/economy","/guides/life","/guides/local/businesses/toronto","/guides/local/businesses/vancouver"])expect(locations).toContain(origin+path);
  expect(locations.filter(url=>url.startsWith(origin+"/guides/")).length).toBeGreaterThanOrEqual(715);
  expect(locations.filter(url=>!url.startsWith(origin+"/guides/"))).toEqual([origin+"/",origin+"/about",origin+"/contact"]);
 });
});
