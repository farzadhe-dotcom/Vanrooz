import {regionalBusinessDirectories,regionalBusinessesReviewedOn} from "../shared/regional-businesses";
import {torontoBusinesses,torontoBusinessCategories,torontoBusinessCities} from "../shared/toronto-businesses";
import {vancouverBusinesses,vancouverBusinessCategories,vancouverBusinessCities} from "../shared/vancouver-businesses";
import {cityJobSearch,jobLocationId,jobCategories,municipalJobs,provincialJobs} from "../shared/city-jobs";
import {cityFlyer,storesForCity,dealCategories,flippHelp} from "../shared/store-deals";
import {basketByCity,basketMonthly,rentDifferenceFromVancouver,latestRentRelease,basketFamilySource,q3PublishedRents} from "../shared/city-living-comparison";
import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {cityServiceIds,localDirectoryPath,localDirectoryTitle,localTopicPath,localTopicTitle,localTopics,localCityPath,localCityTopicPath,localCityTitle} from "../shared/local-directory-navigation";
import {localCityData,sortedCityRent,rentSource,directoryStats} from "../shared/local-directory-data";
import {homeBody} from "../worker/seo-html";
import {seoResponse} from "../worker/seo";
import type {Env} from "../worker/db";
const origin="https://parsivancouver.com";
const env={ASSETS:{fetch:async()=>new Response('<html lang="fa" dir="rtl"><head><title>Old</title></head><body><div id="root"></div></body></html>')}} as unknown as Env;
const get=async(path:string)=>{const res=await seoResponse(new Request(origin+path),env);expect(res?.status).toBe(200);const $=load(await res!.text());expect($("link[rel=canonical]").attr("href")).toBe(origin+path);return $};
describe("local directory",()=>{
 it("includes six topic directories and 21 city hubs, with 126 detail pages in the sitemap",async()=>{
  expect(cityServiceIds).toHaveLength(21);expect(localTopics).toHaveLength(6);
  const $=await get(localDirectoryPath);
  expect($("h1").text()).toBe(localDirectoryTitle);
  expect($(".local-topic-list .guide-title-link")).toHaveLength(6);
  for(const city of cityServiceIds){expect($("a[href='"+localCityPath(city)+"'].guide-title-link")).toHaveLength(1);}
  const paths=[localDirectoryPath,...localTopics.map(([t])=>localTopicPath(t)),...cityServiceIds.map(c=>localCityPath(c)),...cityServiceIds.flatMap(c=>localTopics.map(([t])=>localCityTopicPath(c,t)))];
  expect(new Set(paths).size).toBe(154);
  const sitemap=await (await seoResponse(new Request(origin+"/sitemap-pages.xml"),env))!.text();
  for(const path of paths)expect(sitemap).toContain("<loc>"+origin+path+"</loc>");
 });
 it("keeps each city in its province and the new guides in independent pages and current navigation",async()=>{
  const $=await get(localDirectoryPath);
  expect($(".guide-nav-panel a[href='"+localDirectoryPath+"']")).toHaveLength(1);
  expect($(".guide-nav-panel a[href='"+localTopicPath("jobs")+"']")).toHaveLength(1);
  for(const city of cityServiceIds){
   expect($(".menu-panel a[href='"+localCityPath(city)+"']").hasClass("region-grandchild")).toBe(true);
   expect(load(homeBody([],[],new URL("/?city="+city,origin)))(".city-local-directory .guide-title-link")).toHaveLength(6);
   const $city=await get(localCityPath(city));expect($city("h1").text()).toBe(localCityTitle(city));expect($city(".local-topic-list .guide-title-link")).toHaveLength(6);for(const [topic] of localTopics)expect($city(".local-topic-list a[href='"+localCityTopicPath(city,topic)+"']")).toHaveLength(1);
  }
  expect(load(homeBody([],[],new URL("/",origin)))("#local-directory")).toHaveLength(1);
 });
 it("compares official rent and basic-needs measures for all 21 cities without treating MBM as actual expenditure",async()=>{
  const $=await get(localTopicPath("cost-of-living"));
  expect($(".living-comparison-table tbody tr")).toHaveLength(21);
  expect($(".living-comparison-table tbody tr").first().text()).toContain("5,363");
  expect($(".living-latest .living-stat")).toHaveLength(4);
  expect($('a[href="'+latestRentRelease+'"]').length).toBeGreaterThan(0);
  expect($('a[href="'+basketFamilySource+'"]').length).toBeGreaterThan(0);
  expect(Object.values(basketByCity).filter(b=>b.grouped)).toHaveLength(6);
  expect(basketMonthly("vancouver")).toBe(5363);
  expect(rentDifferenceFromVancouver("quebec-city")).toBe(1570);
  expect(Object.keys(q3PublishedRents)).toHaveLength(4);
  for(const city of cityServiceIds){
   const $c=await get(localCityTopicPath(city,"cost-of-living"));
   expect($c(".living-stat")).toHaveLength(3);
   expect($c(".living-stat").eq(1).text()).toContain("۲۰۲۵");
   expect($c('a[href="'+localCityTopicPath(city,"neighbourhoods")+'"]').length).toBeGreaterThan(0);
   expect($c('a[href="'+localCityTopicPath(city,"jobs")+'"]').length).toBeGreaterThan(0);
   expect($c(".local-listing")).toHaveLength(localCityData[city].areas.length);
  }
 });
 it("publishes local shopping guides with category links, region-aware sources and a trustworthy flyer fallback",async()=>{
  const path=localTopicPath("deals"),$=await get(path);
  expect($("h1").text()).toBe("تخفیف‌ها و حراج‌های فروشگاه‌ها");
  expect($(".guide-groups .guide-title-link")).toHaveLength(21);
  expect($(".guide-nav-panel a[href='"+path+"']")).toHaveLength(1);
  expect($(".menu-panel a[href='"+path+"']")).toHaveLength(1);
  expect(cityServiceIds.filter(c=>cityFlyer(c).dedicated)).toHaveLength(13);
  for(const city of cityServiceIds){
   const $c=await get(localCityTopicPath(city,"deals"));
   const items=storesForCity(city);
   expect($c(".deals-store")).toHaveLength(items.length);
   expect($c(".deals-category")).toHaveLength(dealCategories.length);
   expect($c(".deals-start a").attr("href")).toBe(cityFlyer(city).url);
   for(const st of items)expect($c(".deals-store a[href='"+st.url+"']")).toHaveLength(1);
   for(const [category] of dealCategories){
    expect($c(".deals-category-nav a[href='#deals-"+category+"']")).toHaveLength(1);
    expect($c("#deals-"+category)).toHaveLength(1);
   }
   expect($c("a[href='"+flippHelp+"']")).toHaveLength(1);
   expect($c("a[href='"+localCityTopicPath(city,"cost-of-living")+"']")).toHaveLength(1);
   expect($c(".deals-source-note").text()).toContain("تاریخ اعتبار");
  }
  expect(storesForCity("montreal").map(s=>s.name)).toContain("Maxi");
  expect(storesForCity("montreal").map(s=>s.name)).not.toContain("No Frills");
  expect(storesForCity("calgary").map(s=>s.name)).toContain("Calgary Co-op");
  expect(storesForCity("victoria").map(s=>s.name)).toContain("Thrifty Foods");
  expect(storesForCity("halifax").map(s=>s.name)).toContain("Atlantic Superstore");
 });
 it("expands Metro Vancouver businesses with searchable bilingual names and source-linked cards",async()=>{
  const $=await get(localCityTopicPath("vancouver","businesses"));
  expect(vancouverBusinesses.length).toBeGreaterThanOrEqual(100);
  expect(new Set(vancouverBusinesses.map(b=>b.name)).size).toBe(vancouverBusinesses.length);
  expect(new Set(vancouverBusinesses.map(b=>b.url)).size).toBe(vancouverBusinesses.length);
  expect($("[data-business-card]")).toHaveLength(vancouverBusinesses.length);
  expect($("[data-business-group]")).toHaveLength(vancouverBusinessCategories.length);
  expect($("[data-business-city] option")).toHaveLength(vancouverBusinessCities.length+1);
  expect($("[data-business-category] option")).toHaveLength(vancouverBusinessCategories.length+1);
  expect($("[data-business-search]")).toHaveLength(1);
  expect($('script[src="/business-directory.js"]')).toHaveLength(1);
  expect($("[data-business-filter-controls]").attr("hidden")).toBeDefined();
  expect($("[data-business-count]").text()).toBe(vancouverBusinesses.length.toLocaleString("fa-IR"));
  const cities=new Set(vancouverBusinessCities.map(([c])=>String(c)));
  for(const b of vancouverBusinesses){
   expect(b.cities.every(c=>cities.has(c))).toBe(true);
   expect(b.persianName).toMatch(/[آ-ی]/);
   expect(b.url.startsWith("https://")).toBe(true);
   expect($("[data-business-card] a[href='"+b.url+"']").length).toBe(1);
  }
  for(const name of ["Persia Foods","Vicinity Mart","Roshana School","PanBeh Bookstore"])expect(vancouverBusinesses.some(b=>b.name===name)).toBe(true);
 });
 it("expands GTA businesses with bilingual search, categories and city filters without changing Vancouver",async()=>{
  const $=await get(localCityTopicPath("toronto","businesses"));
  expect(torontoBusinesses.length).toBeGreaterThanOrEqual(150);
  expect(localCityData.toronto.businesses).toBe(torontoBusinesses);
  expect(new Set(torontoBusinesses.map(b=>b.name)).size).toBe(torontoBusinesses.length);
  expect(new Set(torontoBusinesses.map(b=>b.url)).size).toBe(torontoBusinesses.length);
  expect($("[data-business-card]")).toHaveLength(torontoBusinesses.length);
  expect($("[data-business-group]")).toHaveLength(torontoBusinessCategories.length);
  expect($("[data-business-city] option")).toHaveLength(torontoBusinessCities.length+1);
  expect($("[data-business-category] option")).toHaveLength(torontoBusinessCategories.length+1);
  expect($("[data-business-search]")).toHaveLength(1);
  expect($('script[src="/business-directory.js"]')).toHaveLength(1);
  expect($("[data-business-count]").text()).toBe(torontoBusinesses.length.toLocaleString("fa-IR"));
  expect($("time").attr("datetime")).toBe("2026-12-17");
  const cities=new Set<string>(torontoBusinessCities.map(([c])=>c));
  for(const b of torontoBusinesses){
   expect(b.cities.every(c=>cities.has(c))).toBe(true);
   expect(b.persianName).toMatch(/[آ-ی]/);
   expect(b.url.startsWith("https://")).toBe(true);
   expect($("[data-business-card] a").filter((_,a)=>$(a).attr("href")===b.url)).toHaveLength(1);
  }
  for(const name of ["Tochal Restaurant","Heeva Fine Foods","Hana Hair Studio","Shamshiri","Arzon Market"])expect(torontoBusinesses.some(b=>b.name===name)).toBe(true);
  for(const [id] of torontoBusinessCategories)expect(torontoBusinesses.some(b=>b.category===id)).toBe(true);
 });
 it("expands additional cities with bilingual, independently sourced, filterable directories",async()=>{
  const entries=Object.entries(regionalBusinessDirectories);
  expect(entries).toHaveLength(15);
  let total=0;
  for(const city of cityServiceIds){
   const directory=regionalBusinessDirectories[city];
   if(!directory)continue;
   const {businesses,cities,categories}=directory;
   total+=businesses.length;
   expect(businesses.length).toBeGreaterThanOrEqual(4);
   expect(localCityData[city].businesses).toBe(businesses);
   expect(new Set(businesses.map(b=>b.name)).size).toBe(businesses.length);
   expect(new Set(businesses.map(b=>b.url)).size).toBe(businesses.length);
   const $=await get(localCityTopicPath(city,"businesses"));
   expect($("[data-business-card]")).toHaveLength(businesses.length);
   expect($("[data-business-group]")).toHaveLength(categories.length);
   expect($("[data-business-city] option")).toHaveLength(cities.length+1);
   expect($("[data-business-category] option")).toHaveLength(categories.length+1);
   expect($("[data-business-count]").text()).toBe(businesses.length.toLocaleString("fa-IR"));
   expect($("time").attr("datetime")).toBe(regionalBusinessesReviewedOn);
   expect($('script[src="/business-directory.js"]')).toHaveLength(1);
   for(const b of businesses){
    expect(b.persianName).toMatch(/[آ-ی]/);
    expect(b.url.startsWith("https://")).toBe(true);
    expect(b.cities.every(c=>cities.some(([id])=>id===c))).toBe(true);
    expect($("[data-business-card] a").filter((_,a)=>$(a).attr("href")===b.url)).toHaveLength(1);
   }
   for(const [id] of categories)expect(businesses.some(b=>b.category===id)).toBe(true);
  }
  expect(total).toBeGreaterThanOrEqual(200);
 });
 it("serves each local topic and location with original sources and truthful empty states",async()=>{
  expect(directoryStats.businesses).toBeGreaterThan(20);
  for(const [topic] of localTopics){
   const $=await get(localTopicPath(topic));expect($("h1").text()).toBe(localTopicTitle(topic));
   if(topic==="cost-of-living"){expect($("tbody tr")).toHaveLength(21);expect($("tbody tr").first().find("a").attr("href")).toBe(localCityTopicPath(sortedCityRent[0],topic));expect($("a[href='"+rentSource+"']").length).toBeGreaterThan(0);}
   else expect($(".guide-title-link")).toHaveLength(21);
   for(const city of cityServiceIds){
    const d=localCityData[city],$c=await get(localCityTopicPath(city,topic));expect($c("h1").text()).toContain(localTopicTitle(topic));expect($c(".local-directory-reader")).toHaveLength(1);
    if(topic==="businesses"){expect($c(".local-listing")).toHaveLength(d.businesses.length);if(!d.businesses.length)expect($c(".local-empty")).toHaveLength(1);for(const b of d.businesses)expect($c("a").filter((_,a)=>$c(a).attr("href")===b.url).length).toBeGreaterThan(0);}
    if(topic==="jobs"){
     expect($c(".jobs-actions a").first().attr("href")).toBe(cityJobSearch(city));
     expect($c(".job-role-grid").first().find(".job-role-card")).toHaveLength(jobCategories.length);
     expect($c(".job-role-grid").first().find("li")).toHaveLength(jobCategories.flatMap(c=>c.roles).length);
     for(const [_,url] of [...municipalJobs[city],provincialJobs(city)])expect($c("a[href='"+url.replace(/'/g,"\\'")+"']").length).toBeGreaterThan(0);
     if(jobLocationId(city)){
      const role=jobCategories[0].roles[0][1],u=new URL(cityJobSearch(city,role));
      expect(u.searchParams.get("locationparam")).toBe(jobLocationId(city));
      expect(u.searchParams.get("locationstring")).toBe(d.location);
      expect(u.searchParams.get("searchstring")).toBe(role);
      expect($c(".job-role-link").first().attr("href")).toBe(u.toString());
      expect(new URL(cityJobSearch(city,"",true)).searchParams.get("fage")).toBe("2");
     }
    }
    if(topic==="community")expect($c(".local-listing")).toHaveLength(d.community.length);
    if(topic==="neighbourhoods")expect($c(".local-listing")).toHaveLength(d.areas.length);
   }
  }
 },30000);
});
