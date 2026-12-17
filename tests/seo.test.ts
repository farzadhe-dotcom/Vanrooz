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
