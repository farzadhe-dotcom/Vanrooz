import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {cityServiceIds,serviceTopics,serviceCityPath,cityServicesPath,cityServicesTitle} from "../shared/city-services-navigation";
import {allCityServiceGuides,cityServiceCollections} from "../shared/city-services-guides";
import {homeBody} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const env={ASSETS:{fetch:async()=>new Response('<html lang="fa" dir="rtl"><head><title>Old</title></head><body><div id="root"></div></body></html>')}} as unknown as Env;
const get=async(path:string)=>{const res=await seoResponse(new Request(origin+path),env);expect(res?.status).toBe(200);return load(await res!.text());};
describe("city services directory",()=>{
 it("offers 21 city collections and 147 unique articles with local references",()=>{
  expect(cityServiceIds).toHaveLength(21);
  expect(allCityServiceGuides).toHaveLength(147);
  expect(new Set(allCityServiceGuides.map(g=>g.articlePath)).size).toBe(147);
  for(const c of cityServiceCollections){
   expect(c.guides).toHaveLength(serviceTopics.length);
   for(const g of c.guides){expect(g.content.sections).toHaveLength(3);expect(g.content.sources.length).toBeGreaterThan(0);expect(g.content.sources.every(s=>s.url.startsWith("https://"))).toBe(true);}
  }
 });
 it("adds the directory to the life dropdown and every city menu and listing",async()=>{
  const $=await get(cityServicesPath);
  expect($("h1").text()).toBe(cityServicesTitle);
  expect($(".city-services-directory .guide-title-link")).toHaveLength(21);
  expect($(".guide-nav-panel a[href='"+cityServicesPath+"']")).toHaveLength(1);
  for(const city of cityServiceIds){
   expect($('.menu-panel a[href="'+serviceCityPath(city)+'"]').hasClass("region-grandchild")).toBe(true);
   expect($('.city-services-directory a[href="'+serviceCityPath(city)+'"]')).toHaveLength(1);
   const $city=load(homeBody([],[],new URL("/?city="+city,origin)));
   expect($city(".city-services-collection .guide-title-link")).toHaveLength(7);
   expect($city(".city-services-collection .guide-index-heading").attr("href")).toBe(serviceCityPath(city));
  }
  const $life=load(homeBody([],[],new URL("/?topic=life",origin)));
  expect($life(".city-services-directory .guide-title-link")).toHaveLength(21);
 });
 it("serves all index and article routes with canonical links and source lists",async()=>{
  for(const c of cityServiceCollections){
   const $=await get(c.path);
   expect($("h1").text()).toBe(c.title);
   expect($(".city-services-collection .guide-title-link")).toHaveLength(7);
   expect($(".story")).toHaveLength(0);
   expect($("link[rel=canonical]").attr("href")).toBe(origin+c.path);
   for(const g of c.guides){
    const $a=await get(g.articlePath);
    expect($a("h1").text()).toBe(g.title);
    expect($a("link[rel=canonical]").attr("href")).toBe(origin+g.articlePath);
    expect($a(".guide-article-section")).toHaveLength(3);
    expect($a(".guide-official-sources a").map((_,a)=>$a(a).attr("href")).get()).toEqual(g.content.sources.map(s=>s.url));
   }
  }
  const res=await seoResponse(new Request(origin+"/sitemap-pages.xml"),env);
  const sitemap=await res!.text();
  for(const path of [cityServicesPath,...cityServiceCollections.map(c=>c.path),...allCityServiceGuides.map(g=>g.articlePath)])expect(sitemap).toContain("<loc>"+origin+path+"</loc>");
 },30000);
});
