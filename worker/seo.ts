import {db,type Env} from "./db";
import {attachStoryImages} from "./story-images";
import {editionSchema} from "../shared/schema";
import {catalogItem,type CatalogItem} from "../shared/city-events";
import {metroEventCards,metroEventPath,showsMetroEvents} from "../shared/metro-event-news";
import {validRegion} from "../shared/regions";
import {validTopic} from "../shared/topics";
import {localDay,validDay,shiftDay} from "../shared/date";
import {SITE_ORIGIN,SITE_DESCRIPTION,articlePath,validArticleId} from "../shared/site-pages";
import {renderDocument,articleBody,homeBody,eventBody,catalogEventBody,infoBody,sitemapXml,sitemapIndex,robotsTxt,type MetaData} from "./seo-html";
const xml=(s:string)=>new Response(s,{headers:{"Content-Type":"application/xml; charset=utf-8","Cache-Control":"public, max-age=300","X-Content-Type-Options":"nosniff"}});
const htmlHeaders={"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff","Referrer-Policy":"strict-origin-when-cross-origin"};
const asDay=(v:string|null)=>v&&validDay(v)?v:"";
const readEditions=async(env:Env,day:string)=>{const rows=await db<{day:string;payload:unknown}[]>(env,"editions?"+(day?"day=eq."+day:"day=lte."+localDay()+"&order=day.desc&limit=10")+"&select=day,payload",{},false);return (await attachStoryImages(env,rows.map(r=>r.payload))).map(v=>editionSchema.parse(v));};
async function readCatalog(env:Env):Promise<CatalogItem[]>{const rows=await db<{payload:unknown}[]>(env,"city_event_catalog?status=eq.verified&last_day=gte."+localDay()+"&select=payload&order=last_day.asc&limit=200",{},false);return rows.flatMap(r=>{const v=catalogItem.safeParse(r.payload);return v.success?[v.data]:[]});}
async function page(env:Env,body:string,metadata:MetaData,opts:Parameters<typeof renderDocument>[3]={},status=200){
 const asset=await env.ASSETS.fetch(new Request("https://assets.local/",{headers:{Accept:"text/html"}}));
 if(!asset.ok)throw Error("SSR_SHELL_MISSING");
 return new Response(renderDocument(await asset.text(),body,metadata,opts),{status,headers:htmlHeaders});
}
const notFound=(env:Env)=>page(env,'<div class="empty"><h1>این صفحه پیدا نشد</h1><a href="/">بازگشت به صفحه اصلی</a></div>',{title:"صفحه پیدا نشد",description:"این مطلب در دسترس نیست.",path:"/",noindex:true},{},404);
export async function seoResponse(request:Request,env:Env):Promise<Response|null>{
 const url=new URL(request.url),path=url.pathname;
 if(request.method!=="GET"&&request.method!=="HEAD")return null;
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
 if(path==="/sitemap-pages.xml")return xml(sitemapXml([{path:"/"},{path:"/about"},{path:"/contact"},{path:"/?topic=events"}]));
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
 if(path==="/about"||path==="/contact"){
  const about=path==="/about";
  return page(env,infoBody(about?"about":"contact",env.CONTACT_EMAIL),{title:about?"درباره ما":"تماس با ما",description:about?"معرفی رسانه پارسی ونکوور، جامعه ایرانی و منابع خبری کانادا.":"ارتباط با پارسی ونکوور، پیشنهاد خبر و رویداد، اصلاح مطالب و همکاری.",path});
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
  // Preserve the legacy event reader; the independent city guide has server HTML.
  if(url.searchParams.has("event"))return null;
  if(url.searchParams.get("topic")==="events"){
   const items=await readCatalog(env);
   const eventId=url.searchParams.get("catalogEvent");
   if(eventId!==null){
    const e=metroEventCards(items,"vancouver","all","").find(e=>e.id===eventId);
    if(!e)return notFound(env);
    return page(env,catalogEventBody(e),{title:e.title,description:e.description,path:metroEventPath(e.id)});
   }
   return page(env,eventBody(items,url),{title:"رویدادهای مترو ونکوور",description:"رویدادهای ایرانی، کنسرت و برنامه‌های شهری مترو ونکوور.",path:"/?topic=events"},{client:true});
  }
  const day=asDay(url.searchParams.get("date"));
  const [editions,calendar,catalog]=await Promise.all([readEditions(env,day),db<{day:string}[]>(env,"editions?day=lte."+localDay()+"&select=day&order=day.desc&limit=10",{},false),showsMetroEvents(validRegion(url.searchParams.get("city")),validTopic(url.searchParams.get("topic")),day)?readCatalog(env).catch(()=>[]):Promise.resolve([])]);
  const dates=calendar.map(r=>r.day);
  const layout=["magazine","editorial","briefing"].includes(url.searchParams.get("layout")||"")?url.searchParams.get("layout")!:"magazine";
  return page(env,homeBody(editions,dates,url,catalog),{title:"اخبار کانادا به فارسی",description:SITE_DESCRIPTION,path:day?"/?date="+day:"/",noindex:!!url.searchParams.get("layout")},{client:true,layout,bootstrap:{day,editions,dates,catalog,latest:dates[0]||null,status:editions.length?"published":"missing"}});
 }
 return null;
}
