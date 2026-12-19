import {statisticsPath,statisticsTitle,statisticsBody,parksPath,parksTitle,parksBody} from "./public-data";
import {liveInfoPath,liveInfoTitle,liveInfoBody} from "./live-info";
import {homeSeoTitle,homeSeoDescription,guideLandingSeo,cityHubSeo,cityTopicSeo} from "./priority-seo";
import {regionalBusinessDirectories,regionalBusinessesReviewedOn} from "../shared/regional-businesses";
import {localDirectoryPath,localDirectoryTitle,localDirectoryIntro,localCityPath,localCityTitle,localTopicPath,localTopicTitle,localCityTopicPath,localTopics,isLocalTopic,cityServiceIds} from "../shared/local-directory-navigation";
import {localDirectoryBody,localCityBody,localTopicIndexBody,localCityTopicBody,localTopicIntro} from "./local-directory-html";
import {directoryReviewedOn} from "../shared/local-directory-data";
import {regionLabel} from "../shared/regions";
import {cityServicesPath,cityServicesTitle,cityServicesIntro,isServiceCity,serviceCityPath,serviceCityTitle} from "../shared/city-services-navigation";
import {cityServiceCollections,allCityServiceGuides,cityServiceScope,cityServicesReviewedOn} from "../shared/city-services-guides";
import {cityServicesDirectoryBody,cityServicesIndexBody,cityServiceArticleBody} from "./seo-html";
import {expandedCollections,allExpandedGuides,expandedReviewedOn} from "../shared/expanded-city-guides";
import {edmontonGuidePath,edmontonGuideTitle,edmontonGuideIntro,edmontonGuideReviewedOn,allEdmontonGuides,getEdmontonGuide} from "../shared/edmonton-guides";
import {calgaryGuidePath,calgaryGuideTitle,calgaryGuideIntro,calgaryGuideReviewedOn,allCalgaryGuides,getCalgaryGuide} from "../shared/calgary-guides";
import {ottawaGuidePath,ottawaGuideTitle,ottawaGuideIntro,ottawaGuideReviewedOn,allOttawaGuides,getOttawaGuide} from "../shared/ottawa-guides";
import {montrealGuidePath,montrealGuideTitle,montrealGuideIntro,montrealGuideReviewedOn,allMontrealGuides,getMontrealGuide} from "../shared/montreal-guides";
import {torontoGuidePath,torontoGuideTitle,torontoGuideIntro,torontoGuideReviewedOn,allTorontoGuides,getTorontoGuide} from "../shared/toronto-guides";
import {vancouverGuidePath,vancouverGuideTitle,vancouverGuideIntro,vancouverGuideReviewedOn,allVancouverGuides,getVancouverGuide} from "../shared/vancouver-guides";
import {provincialGuides,provincialReviewedOn} from "../shared/provincial-guides";
import {db,type Env} from "./db";
import {attachStoryImages} from "./story-images";
import {editionSchema} from "../shared/schema";
import {catalogItem,type CatalogItem} from "../shared/city-events";
import {allEventCards,allEventsPath,isRegionalEventCity,regionalEventCities,regionalEventsPath,regionalEventsTitle,metroEventPath} from "../shared/metro-event-news";
import {validRegion} from "../shared/regions";
import {browseState,browseResults,browsePath} from "../shared/browse";
import {editorialHome,isEditorialHome,navigationAvailability} from "../shared/newsroom-home";
import {validTopic} from "../shared/topics";
import {localDay,validDay,shiftDay} from "../shared/date";
import {SITE_ORIGIN,SITE_DESCRIPTION,articlePath,validArticleId} from "../shared/site-pages";
import {renderDocument,articleBody,immigrationGuideArticleBody,lifeGuideArticleBody,economyGuideArticleBody,provincialGuideArticleBody,guideIndexBody,vancouverGuideIndexBody,vancouverGuideArticleBody,torontoGuideIndexBody,torontoGuideArticleBody,montrealGuideIndexBody,montrealGuideArticleBody,ottawaGuideIndexBody,ottawaGuideArticleBody,calgaryGuideIndexBody,calgaryGuideArticleBody,edmontonGuideIndexBody,edmontonGuideArticleBody,expandedIndexBody,expandedArticleBody,homeBody,eventBody,regionalEventBody,catalogEventBody,infoBody,archiveBody,sitemapXml,sitemapIndex,robotsTxt,type MetaData} from "./seo-html";
import {allImmigrationGuides,getImmigrationGuide} from "../shared/immigration-guides";
import {immigrationGuideContent,guidesReviewedOn} from "../shared/immigration-guide-content";
import {allLifeGuides,getLifeGuide,lifeGuideReviewedOn} from "../shared/life-guides";
import {lifeGuideContent} from "../shared/life-guide-content";
import {guideNavigation,type GuideTopic} from "../shared/guide-navigation";
import {allEconomyGuides,getEconomyGuide,economyGuideReviewedOn} from "../shared/economy-guides";
import {economyGuideContent} from "../shared/economy-guide-content";
const xml=(s:string)=>new Response(s,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=300","X-Content-Type-Options":"nosniff"}});
const htmlHeaders={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"};
const asDay=(v:string|null)=>v&&validDay(v)?v:"";
const readEditions=async(env:Env,day:string)=>{const rows=await db<{day:string;payload:unknown}[]>(env,"editions?"+(day?"day=eq."+day:"day=lte."+localDay()+"&order=day.desc&limit=10")+"&select=day,payload",{},false);return (await attachStoryImages(env,rows.map(r=>r.payload))).map(v=>editionSchema.parse(v));};
async function readBrowseEditions(env:Env,day:string){const out=[];let before="";for(;;){const rows=await db<{day:string;payload:unknown}[]>(env,"editions?select=day,payload&day="+(day?"eq."+day:"lte."+localDay())+(before?"&day=lt."+before:"")+"&order=day.desc&limit=50",{},false);for(const row of rows){const e=editionSchema.safeParse(row.payload);if(e.success)out.push(e.data);}if(day||rows.length<50)break;before=rows[rows.length-1].day;}return out;}
async function readArchiveDates(env:Env){const out:string[]=[];let before="";for(;;){const rows=await db<{day:string}[]>(env,"editions?select=day&day=lte."+localDay()+(before?"&day=lt."+before:"")+"&order=day.desc&limit=500",{},false);out.push(...rows.map(r=>r.day));if(rows.length<500)break;before=rows[rows.length-1].day;}return out;}
async function readCatalog(env:Env):Promise<CatalogItem[]>{const rows=await db<{payload:unknown}[]>(env,"city_event_catalog?status=eq.verified&last_day=gte."+localDay()+"&select=payload&order=last_day.asc&limit=200",{},false);return rows.flatMap(r=>{const v=catalogItem.safeParse(r.payload);return v.success?[v.data]:[]});}
async function page(env:Env,body:string,metadata:MetaData,opts:Parameters<typeof renderDocument>[3]={},status=200){
 const asset=await env.ASSETS.fetch(new Request("https://assets.local/",{headers:{Accept:"text/html"}}));
 if(!asset.ok)throw Error("SSR_SHELL_MISSING");
 const navigation=opts.legacyEvents?undefined:opts.navigation||navigationAvailability(await readBrowseEditions(env,"").catch(()=>[]),await readCatalog(env).catch(()=>[]));
 return new Response(renderDocument(await asset.text(),body,metadata,{...opts,navigation}),{status,headers:htmlHeaders});
}
const notFound=(env:Env)=>page(env,'<div class="empty"><h1>این صفحه پیدا نشد</h1><a href="/">بازگشت به صفحه اصلی</a></div>',{title:"صفحه پیدا نشد",description:"این مطلب در دسترس نیست.",path:"/",noindex:true},{},404);
export async function seoResponse(request:Request,env:Env):Promise<Response|null>{
 const url=new URL(request.url),path=url.pathname;
 if(request.method!=="GET"&&request.method!=="HEAD")return null;
 if(path===statisticsPath)return page(env,await statisticsBody(),{title:statisticsTitle,description:"آخرین نرخ بیکاری، اشتغال و شاخص‌های اقتصادی منتشرشده توسط اداره آمار کانادا، به فارسی.",path:statisticsPath,collection:true});
 if(path===parksPath)return page(env,await parksBody(url.searchParams),{title:parksTitle,description:"فهرست رسمی پارک‌های شهر ونکوور با امکان جست‌وجو بر اساس محله، نام، نشانی و سرویس بهداشتی.",path:parksPath,collection:true,...(url.searchParams.size?{noindex:true}:{})},{searchState:browseState(new URL("/?city=vancouver",SITE_ORIGIN))});
 if(path===liveInfoPath)return page(env,await liveInfoBody(),{title:liveInfoTitle,description:"آب‌وهوای ۱۰ شهر مهم کانادا و آخرین نرخ‌های رسمی ارز بانک مرکزی کانادا، به فارسی.",path:liveInfoPath,collection:true});
 if(path==="/robots.txt")return new Response(robotsTxt,{headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"public, max-age=300"}});
 if(path==="/sitemap.xml"){
  // An index uses month shards so old articles never disappear when the homepage archive rolls forward.
  const months=new Set<string>();
  for(let offset=0;;offset+=500){
   const rows=await db<{day:string}[]>(env,"editions?day=lte."+localDay()+"&select=day&order=day.desc&limit=500&offset="+offset,{},false);
   for(const r of rows)if(validDay(r.day))months.add(r.day.slice(0,7));
   if(rows.length<500)break;
  }
  return xml(sitemapIndex(["/sitemap-pages.xml",...[...months].map(m=>"/sitemap-"+m+".xml")]));
 }
 if(path==="/sitemap-pages.xml")return xml(sitemapXml([{path:"/"},{path:"/about"},{path:"/contact"},{path:liveInfoPath},{path:statisticsPath},{path:parksPath},{path:allEventsPath},...regionalEventCities.map(city=>({path:regionalEventsPath(city)})),...Object.values(guideNavigation).map(g=>({path:g.path})),...allImmigrationGuides.map(g=>({path:g.articlePath,lastmod:guidesReviewedOn})),...allLifeGuides.map(g=>({path:g.articlePath,lastmod:lifeGuideReviewedOn})),...allEconomyGuides.map(g=>({path:g.articlePath,lastmod:economyGuideReviewedOn})),...provincialGuides.map(g=>({path:g.articlePath,lastmod:provincialReviewedOn})),{path:vancouverGuidePath,lastmod:vancouverGuideReviewedOn},...allVancouverGuides.map(g=>({path:g.articlePath,lastmod:vancouverGuideReviewedOn})), {path:torontoGuidePath,lastmod:torontoGuideReviewedOn},...allTorontoGuides.map(g=>({path:g.articlePath,lastmod:torontoGuideReviewedOn})),{path:montrealGuidePath,lastmod:montrealGuideReviewedOn},...allMontrealGuides.map(g=>({path:g.articlePath,lastmod:montrealGuideReviewedOn})),{path:ottawaGuidePath,lastmod:ottawaGuideReviewedOn},...allOttawaGuides.map(g=>({path:g.articlePath,lastmod:ottawaGuideReviewedOn})),{path:calgaryGuidePath,lastmod:calgaryGuideReviewedOn},...allCalgaryGuides.map(g=>({path:g.articlePath,lastmod:calgaryGuideReviewedOn})),{path:edmontonGuidePath,lastmod:edmontonGuideReviewedOn},...allEdmontonGuides.map(g=>({path:g.articlePath,lastmod:edmontonGuideReviewedOn})),...expandedCollections.map(c=>({path:c.path,lastmod:expandedReviewedOn})),...allExpandedGuides.map(g=>({path:g.articlePath,lastmod:expandedReviewedOn})),{path:cityServicesPath,lastmod:cityServicesReviewedOn},...cityServiceCollections.map(c=>({path:c.path,lastmod:cityServicesReviewedOn})),...allCityServiceGuides.map(g=>({path:g.articlePath,lastmod:cityServicesReviewedOn})),{path:localDirectoryPath,lastmod:directoryReviewedOn},...localTopics.map(([t])=>({path:localTopicPath(t),lastmod:directoryReviewedOn})),...cityServiceIds.map(c=>({path:localCityPath(c),lastmod:directoryReviewedOn})),...cityServiceIds.flatMap(c=>localTopics.map(([t])=>({path:localCityTopicPath(c,t),lastmod:t==="businesses"&&regionalBusinessDirectories[c]?regionalBusinessesReviewedOn:directoryReviewedOn})))]));
 const month=/^\/sitemap-(\d{4}-\d{2})\.xml$/.exec(path)?.[1];
 if(month){
  const first=month+"-01";
  if(!validDay(first))return new Response("Not found",{status:404});
  const next=new Date(first+"T12:00:00Z");next.setUTCMonth(next.getUTCMonth()+1);
  const last=shiftDay(next.toISOString().slice(0,10),-1);
  const entries:{path:string;lastmod?:string}[]=[];
  for(let offset=0;;offset+=500){
   const rows=await db<{id:string;edition_day:string}[]>(env,"articles?edition_day=gte."+first+"&edition_day=lte."+last+"&edition_day=lte."+localDay()+"&select=id,edition_day&order=id.asc&limit=500&offset="+offset,{},false);
   for(const r of rows)if(validArticleId(r.id)&&validDay(r.edition_day))entries.push({path:articlePath(r.id)});
   if(rows.length<500)break;
  }
  return xml(sitemapXml(entries));
 }
 if(path===allEventsPath||path.startsWith(allEventsPath+"/")){
  const city=path===allEventsPath?undefined:path.slice(allEventsPath.length+1);
  if(city!==undefined&&!isRegionalEventCity(city))return notFound(env);
  const items=await readCatalog(env);
  return page(env,regionalEventBody(items,city),{title:city?regionalEventsTitle(city):"رویدادها و کنسرت‌های شهرهای کانادا",description:city?"کنسرت‌ها، کریسمس، جشن‌ها و برنامه‌های شبانه "+regionLabel(city)+" به فارسی؛ زمان محلی و منبع رسمی.":"رویدادهای پیش روی شهرهای بزرگ کانادا به تفکیک شهر.",path,collection:true});
 }
 if(path==="/about"||path==="/contact"){
  const about=path==="/about";
  return page(env,infoBody(about?"about":"contact",env.CONTACT_EMAIL),{title:about?"درباره ما":"تماس با ما",description:about?"معرفی رسانه پارسی ونکوور، جامعه ایرانی و منابع خبری کانادا.":"ارتباط با پارسی ونکوور، پیشنهاد خبر و رویداد، اصلاح مطالب و همکاری.",path});
 }
 for(const topic of ["immigration","life","economy"] as GuideTopic[]){
  const guide=guideNavigation[topic];
  if(path===guide.path+"/")return Response.redirect(SITE_ORIGIN+guide.path,301);
  if(path===guide.path)return page(env,guideIndexBody(topic),{...guideLandingSeo[guide.path],path:guide.path,collection:true},{activeGuide:topic,searchState:browseState(new URL("/?topic="+topic,SITE_ORIGIN))});
 }
 if(path===vancouverGuidePath+"/")return Response.redirect(SITE_ORIGIN+vancouverGuidePath,301);
 if(path===vancouverGuidePath)return page(env,vancouverGuideIndexBody(),{...guideLandingSeo[vancouverGuidePath],path:vancouverGuidePath,collection:true},{searchState:browseState(new URL("/?city=vancouver",SITE_ORIGIN))});
 if(path.startsWith(vancouverGuidePath+"/")){
  const guide=getVancouverGuide(path);
  if(!guide)return notFound(env);
  return page(env,vancouverGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:vancouverGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=vancouver",SITE_ORIGIN))});
 }
 if(path===torontoGuidePath+"/")return Response.redirect(SITE_ORIGIN+torontoGuidePath,301);
 if(path===torontoGuidePath)return page(env,torontoGuideIndexBody(),{...guideLandingSeo[torontoGuidePath],path:torontoGuidePath,collection:true},{searchState:browseState(new URL("/?city=toronto",SITE_ORIGIN))});
 if(path.startsWith(torontoGuidePath+"/")){
  const guide=getTorontoGuide(path);
  if(!guide)return notFound(env);
  return page(env,torontoGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:torontoGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=toronto",SITE_ORIGIN))});
 }
 if(path===montrealGuidePath+"/")return Response.redirect(SITE_ORIGIN+montrealGuidePath,301);
 if(path===montrealGuidePath)return page(env,montrealGuideIndexBody(),{...guideLandingSeo[montrealGuidePath],path:montrealGuidePath,collection:true},{searchState:browseState(new URL("/?city=montreal",SITE_ORIGIN))});
 if(path.startsWith(montrealGuidePath+"/")){
  const guide=getMontrealGuide(path);
  if(!guide)return notFound(env);
  return page(env,montrealGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:montrealGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=montreal",SITE_ORIGIN))});
 }
 if(path===ottawaGuidePath+"/")return Response.redirect(SITE_ORIGIN+ottawaGuidePath,301);
 if(path===ottawaGuidePath)return page(env,ottawaGuideIndexBody(),{...guideLandingSeo[ottawaGuidePath],path:ottawaGuidePath,collection:true},{searchState:browseState(new URL("/?city=ottawa",SITE_ORIGIN))});
 if(path.startsWith(ottawaGuidePath+"/")){
  const guide=getOttawaGuide(path);
  if(!guide)return notFound(env);
  return page(env,ottawaGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:ottawaGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=ottawa",SITE_ORIGIN))});
 }
 if(path===calgaryGuidePath+"/")return Response.redirect(SITE_ORIGIN+calgaryGuidePath,301);
 if(path===calgaryGuidePath)return page(env,calgaryGuideIndexBody(),{...guideLandingSeo[calgaryGuidePath],path:calgaryGuidePath,collection:true},{searchState:browseState(new URL("/?city=calgary",SITE_ORIGIN))});
 if(path.startsWith(calgaryGuidePath+"/")){
  const guide=getCalgaryGuide(path);
  if(!guide)return notFound(env);
  return page(env,calgaryGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:calgaryGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=calgary",SITE_ORIGIN))});
 }
 if(path===edmontonGuidePath+"/")return Response.redirect(SITE_ORIGIN+edmontonGuidePath,301);
 if(path===edmontonGuidePath)return page(env,edmontonGuideIndexBody(),{...guideLandingSeo[edmontonGuidePath],path:edmontonGuidePath,collection:true},{searchState:browseState(new URL("/?city=edmonton",SITE_ORIGIN))});
 if(path.startsWith(edmontonGuidePath+"/")){
  const guide=getEdmontonGuide(path);
  if(!guide)return notFound(env);
  return page(env,edmontonGuideArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:edmontonGuideReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?city=edmonton",SITE_ORIGIN))});
 }
 if(path===localDirectoryPath+"/")return Response.redirect(SITE_ORIGIN+localDirectoryPath,301);
 if(path===localDirectoryPath)return page(env,localDirectoryBody(true),{...guideLandingSeo[localDirectoryPath],path,collection:true},{searchState:browseState(new URL("/?topic=life",SITE_ORIGIN))});
 if(path.startsWith(localDirectoryPath+"/")){
  const parts=path.slice(localDirectoryPath.length+1).split("/");
  if(parts.at(-1)===""){const cleanPath=path.slice(0,-1);return Response.redirect(SITE_ORIGIN+cleanPath,301);}
  if(parts.length===2&&parts[0]==="city"&&isServiceCity(parts[1])){
   const city=parts[1];return page(env,localCityBody(city,true),{...cityHubSeo(city),path,collection:true},{searchState:browseState(new URL("/?city="+city+"&topic=life",SITE_ORIGIN))});
  }
  const topic=parts[0];
  if(!isLocalTopic(topic))return notFound(env);
  const tab=topic==="jobs"||topic==="cost-of-living"?"economy":"life";
  if(parts.length===1)return page(env,localTopicIndexBody(topic),{...guideLandingSeo[path],path,collection:true},{searchState:browseState(new URL("/?topic="+tab,SITE_ORIGIN))});
  if(parts.length===2&&isServiceCity(parts[1])){
   const city=parts[1];return page(env,localCityTopicBody(city,topic),{...cityTopicSeo(city,topic),path,collection:true},{searchState:browseState(new URL("/?city="+city+"&topic="+tab,SITE_ORIGIN))});
  }
  return notFound(env);
 }
 if(path===cityServicesPath+"/")return Response.redirect(SITE_ORIGIN+cityServicesPath,301);
 if(path===cityServicesPath)return page(env,cityServicesDirectoryBody(true),{title:cityServicesTitle,description:cityServicesIntro,path},{searchState:browseState(new URL("/?topic=life",SITE_ORIGIN))});
 if(path.startsWith(cityServicesPath+"/")){
  const city=path.slice(cityServicesPath.length+1).split("/")[0];
  if(!isServiceCity(city))return notFound(env);
  const cityPath=serviceCityPath(city),searchState=browseState(new URL("/?city="+city+"&topic=life",SITE_ORIGIN));
  if(path===cityPath+"/")return Response.redirect(SITE_ORIGIN+cityPath,301);
  if(path===cityPath)return page(env,cityServicesIndexBody(city),{title:serviceCityTitle(city),description:cityServiceScope(city),path},{searchState});
  const guide=allCityServiceGuides.find(g=>g.articlePath===path);
  if(!guide)return notFound(env);
  return page(env,cityServiceArticleBody(guide),{title:guide.title,description:guide.content.intro,path,guide:{reviewedOn:cityServicesReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState});
 }
 const expanded=expandedCollections.find(c=>path===c.path||path.startsWith(c.path+"/"));
 if(expanded){
  if(path===expanded.path+"/")return Response.redirect(SITE_ORIGIN+expanded.path,301);
  const searchState=browseState(new URL("/?city="+expanded.city,SITE_ORIGIN));
  if(path===expanded.path)return page(env,expandedIndexBody(expanded),{title:expanded.title,description:expanded.intro,path:expanded.path},{searchState});
  const guide=expanded.guides.find(g=>g.articlePath===path);
  if(!guide)return notFound(env);
  return page(env,expandedArticleBody(guide),{title:guide.title,description:guide.content.intro,path:guide.articlePath,guide:{reviewedOn:expandedReviewedOn,sources:guide.content.sources.map(s=>s.url)}},{searchState});
 }
 const provincial=provincialGuides.find(g=>g.articlePath===path);
 if(provincial)return page(env,provincialGuideArticleBody(provincial),{title:provincial.title,description:provincial.content.intro,path:provincial.articlePath,guide:{reviewedOn:provincialReviewedOn,sources:provincial.content.sources.map(s=>s.url)}},{activeGuide:provincial.topic,searchState:browseState(new URL("/?topic="+provincial.topic,SITE_ORIGIN))});
 if(path.startsWith("/guides/immigration/")){
  const id=path.slice("/guides/immigration/".length);
  const guide=getImmigrationGuide(id),content=guide&&immigrationGuideContent[id];
  if(!guide||!content)return notFound(env);
  return page(env,immigrationGuideArticleBody(guide,content),{title:guide.title,description:content.intro,path:guide.articlePath,guide:{reviewedOn:guidesReviewedOn,sources:[...new Set([guide.source,...content.sources.map(s=>s.url)])]}},{searchState:browseState(new URL("/?topic=immigration",SITE_ORIGIN))});
 }
 if(path.startsWith("/guides/life/")){
  const id=path.slice("/guides/life/".length);
  const guide=getLifeGuide(id),content=guide&&lifeGuideContent[id];
  if(!guide||!content)return notFound(env);
  return page(env,lifeGuideArticleBody(guide,content),{title:guide.title,description:content.intro,path:guide.articlePath,guide:{reviewedOn:lifeGuideReviewedOn,sources:content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?topic=life",SITE_ORIGIN))});
 }
 if(path.startsWith("/guides/economy/")){
  const id=path.slice("/guides/economy/".length);
  const guide=getEconomyGuide(id),content=guide&&economyGuideContent[id];
  if(!guide||!content)return notFound(env);
  return page(env,economyGuideArticleBody(guide,content),{title:guide.title,description:content.intro,path:guide.articlePath,guide:{reviewedOn:economyGuideReviewedOn,sources:content.sources.map(s=>s.url)}},{searchState:browseState(new URL("/?topic=economy",SITE_ORIGIN))});
 }
 if(path.startsWith("/news/")||(path==="/"&&url.searchParams.has("article"))){
  const id=path.startsWith("/news/")?path.slice(6):url.searchParams.get("article")||"";
  if(!validArticleId(id))return notFound(env);
  const rows=await db<{edition_day:string}[]>(env,"articles?id=eq."+encodeURIComponent(id)+"&edition_day=lte."+localDay()+"&select=edition_day&limit=1",{},false);
  if(!rows[0]||!validDay(rows[0].edition_day))return notFound(env);
  if(path==="/")return Response.redirect(SITE_ORIGIN+articlePath(id),301);
  const edition=(await readEditions(env,rows[0].edition_day))[0],a=edition?.articles.find(a=>a.id===id);
  if(!a)return notFound(env);
  return page(env,articleBody(a,edition),{title:a.headline,description:a.intro,path:articlePath(id),article:a,publishedAt:a.sitePublishedAt||edition.publishedAt});
 }
 if(path==="/"||path==="/index.html"){
  if(path==="/index.html")return Response.redirect(SITE_ORIGIN+"/"+url.search,301);
  if(url.searchParams.get("archive")==="1")return page(env,archiveBody(await readArchiveDates(env)),{title:"آرشیو تاریخی",description:"همه نسخه‌های منتشرشده پارسی ونکوور",path:"/?archive=1"});
  // Preserve the legacy event reader; the independent city guide has server HTML.
  if(url.searchParams.has("event"))return null;
  if(url.searchParams.get("topic")==="events"){
   const items=await readCatalog(env);
   const eventId=url.searchParams.get("catalogEvent");
   if(eventId!==null){
    const e=allEventCards(items).find(e=>e.id===eventId);
    if(!e)return notFound(env);
    return page(env,catalogEventBody(e),{title:e.title,description:e.description,path:metroEventPath(e.id)},{legacyEvents:true});
   }
   const requestedCity=url.searchParams.get("city");
   if(requestedCity&&isRegionalEventCity(requestedCity))return Response.redirect(SITE_ORIGIN+regionalEventsPath(requestedCity),302);
   return page(env,eventBody(items,url),{title:"رویدادهای ایرانی و کنسرت‌های ونکوور",description:"رویدادهای ایرانی و فارسی‌زبان مترو ونکوور، کنسرت‌ها، جشنواره‌ها و تفریحات شهری؛ زمان، مکان و اطلاعات برنامه‌ها از منابع برگزارکنندگان.",path:"/?topic=events",collection:true},{client:true,legacyEvents:true});
  }
  const state=browseState(url),day=state.day;
  const [allEditions,allCatalog]=await Promise.all([readBrowseEditions(env,""),readCatalog(env).catch(()=>[])]);
  const editions=day?allEditions.filter(e=>e.date===day):allEditions,catalog=allCatalog;
  const navigation=navigationAvailability(allEditions,allCatalog);
  const results=browseResults(editions,state),ids=new Set(isEditorialHome(url)?editorialHome(editions,catalog).ids:results.news.map(a=>a.id));
  const visible=editions.flatMap(e=>{const articles=e.articles.filter(a=>ids.has(a.id));return articles.length?[{...e,articles}]:[];});
  const enriched=(await attachStoryImages(env,visible)).flatMap(v=>{const e=editionSchema.safeParse(v);return e.success?e.data.articles:[]});
  const images=new Map(enriched.map(a=>[a.id,a.image]));
  const layout=state.layout||"magazine";
  const canonical=isEditorialHome(url)?"/":browsePath({...state,layout:"",q:""});
  return page(env,homeBody(editions,[],url,catalog,new Date(),images,navigation),{title:state.q?"جست‌وجوی اخبار":isEditorialHome(url)?homeSeoTitle:state.city==="vancouver"?"اخبار مترو ونکوور و بریتیش کلمبیا":"اخبار کانادا به فارسی",description:isEditorialHome(url)?homeSeoDescription:SITE_DESCRIPTION,path:canonical,noindex:!!state.layout||!!state.q},{layout,searchState:state,navigation});
 }
 return null;
}

