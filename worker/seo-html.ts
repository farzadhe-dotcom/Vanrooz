import {SITE_ORIGIN,SITE_NAME,SITE_DESCRIPTION,articlePath,aboutSections,contactSections,INSTAGRAM_URL,INSTAGRAM_HANDLE} from "../shared/site-pages";
import {dateLabels,localDay,TZ,validDay} from "../shared/date";
import {regions,regionLabel,validRegion,matchesRegion,articlePlace} from "../shared/regions";
import {topics,validTopic,matchesTopic} from "../shared/topics";
import {mergeNews} from "../shared/feed";
import {isFallbackImage,isAllowedNewsImage} from "../shared/news-image";
import {isAIImage} from "../shared/story-image";
import {publicContactEmail} from "../shared/contact";
import {eventCities,eventCategories,timeFilters,filterCatalog,cityLabel,type CatalogItem,type TimeFilter} from "../shared/city-events";
import type {Article,Edition,ImageAsset} from "../shared/schema";
export const esc=(v:unknown)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
export function safeJson(v:unknown){return JSON.stringify(v).replace(/[<>&\u2028\u2029]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));}
const external=(url:string,label:string)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const link=(path:string,label:string,cls="")=>'<a'+(cls?' class="'+esc(cls)+'"':'')+' href="'+esc(path)+'">'+esc(label)+'</a>';
const infoLinks=(cls:string)=>'<div class="'+cls+'" role="navigation" aria-label="درباره رسانه">'+link("/","صفحه اصلی")+link("/about","درباره ما")+link("/contact","تماس با ما")+'</div>';
const header=()=>'<header><div class="masthead"><a class="brand" href="/" aria-label="پارسی ونکوور، صفحه اصلی"><img class="brand-logo" src="/parsi-logo.webp" alt="Parsi" width="188" height="98"><span class="brand-wordmark"><span class="brand-persian" dir="rtl">پارسی <span class="brand-accent">ونکوور</span></span><small lang="en" dir="ltr"><span class="brand-accent">P</span>arsivancouver.com</small></span></a><span class="tagline">رسانه فارسی‌زبانان ونکوور</span><span class="city">کانادا<small>اخبار و زندگی شهری</small></span></div>'+infoLinks("header-info-links")+'</header>';
const footer=()=>'<footer class="site-footer"><div class="brand footer-brand"><span class="brand-wordmark">پارسی ونکوور<small dir="ltr">parsivancouver.com</small></span></div>'+infoLinks("footer-info-links")+'<a class="footer-instagram" href="'+esc(INSTAGRAM_URL)+'" target="_blank" rel="noopener noreferrer" aria-label="صفحه اینستاگرام پارسی ونکوور (در زبانه جدید)"><img src="/instagram-icon.svg" width="32" height="32" alt=""><span><strong>پارسی ونکوور در اینستاگرام</strong><small dir="ltr">'+esc(INSTAGRAM_HANDLE)+'</small></span></a><p>گزارش‌های فارسی بر پایه منابع خبری، با کمک هوش مصنوعی. تصاویر مفهومی یا آرشیوی عکس مستند خبر نیستند.</p><p>تاریخ و ساعت رویدادها به وقت ونکوور است.</p></footer>';
const wrap=(body:string)=>'<a class="skip" href="#content">رفتن به محتوا</a>'+header()+'<main id="content">'+body+'</main>'+footer();
const date=(s:string)=>dateLabels(localDay(new Date(s))).fa;
const time=(s:string)=>'<time datetime="'+esc(s)+'">'+esc(date(s))+'</time>';
const meta=(a:Article)=>'<div class="meta"><span>'+esc(a.category)+' · '+esc(articlePlace(a))+'</span>'+time(a.publishedAt)+'</div>';
const source=(a:Article)=>a.sourceUrl?external(a.sourceUrl,a.sourceName+" — متن اصلی"):esc(a.sourceName);
const photo=(im:ImageAsset,credits=false,hero=false)=>{
 const fallback=isFallbackImage(im)||!isAllowedNewsImage(im.url);
 const label=fallback?"طرح گرافیکی؛ تصویر واقعی خبر نیست":isAIImage(im)?"تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست.":(im.related?"عکس مرتبط؛ تصویر مستند خبر نیست · ":"");
 const cap=credits?'<figcaption>'+esc(label)+(!fallback&&!isAIImage(im)?'عکس: '+esc(im.creator)+' · '+external(im.sourceUrl,"منبع عکس")+' · '+external(im.licenceUrl,im.licence)+(im.changes?' · '+esc(im.changes):""):"")+'</figcaption>':"";
 if(fallback)return '<figure class="photo news-illustration'+(hero?' hero-photo':'')+'"><div class="news-illustration-art" role="img" aria-label="'+esc(label)+'"><img class="illustration-logo" src="/parsi-logo.webp" alt=""><strong>پارسی ونکوور</strong><small dir="ltr">parsivancouver.com</small></div>'+cap+'</figure>';
 return '<figure class="photo'+(hero?' hero-photo':'')+'"><img src="'+esc(im.url)+'" alt="'+esc(im.alt)+'" loading="'+(hero?"eager":"lazy")+'">'+cap+'</figure>';
};
export type MetaData={title:string;description:string;path:string;article?:Article;publishedAt?:string;noindex?:boolean};
export function renderDocument(shell:string,body:string,m:MetaData,opts:{client?:boolean;bootstrap?:unknown;layout?:string}={}){
 const canonical=SITE_ORIGIN+m.path;
 const image=m.article&&!isFallbackImage(m.article.image)&&isAllowedNewsImage(m.article.image.url)?m.article.image.url:SITE_ORIGIN+"/parsi-logo.webp";
 const imageAlt=m.article&&!isFallbackImage(m.article.image)&&isAllowedNewsImage(m.article.image.url)?m.article.image.alt:SITE_NAME;
 const title=m.title+" | "+SITE_NAME;
 const description=m.description.replace(/\s+/g," ").trim().slice(0,240);
 const tags='<meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(canonical)+'"><meta name="robots" content="'+(m.noindex?"noindex, follow":"index, follow")+'">'+
 Object.entries({"og:title":title,"og:description":description,"og:url":canonical,"og:type":m.article?"article":"website","og:site_name":SITE_NAME,"og:locale":"fa_IR","og:image":image,"og:image:alt":imageAlt,...(m.article?{"article:published_time":m.publishedAt||m.article.publishedAt,"article:section":m.article.category}:{})}).map(([k,v])=>'<meta property="'+k+'" content="'+esc(v)+'">').join("")+
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'"><meta name="twitter:image" content="'+esc(image)+'">';
 const structured=m.article?'<script type="application/ld+json">'+safeJson({"@context":"https://schema.org","@type":"NewsArticle",headline:m.article.headline,description,datePublished:m.publishedAt||m.article.publishedAt,inLanguage:"fa",mainEntityOfPage:canonical,image:[image],author:{"@type":"Organization",name:SITE_NAME,url:SITE_ORIGIN+"/about"},publisher:{"@type":"Organization",name:SITE_NAME,logo:{"@type":"ImageObject",url:SITE_ORIGIN+"/parsi-logo.webp"}},...(m.article.sourceUrl?{citation:m.article.sourceUrl}:{})})+'</script>':"";
 let html=shell.replace(/<title>[\s\S]*?<\/title>/i,()=>'<title>'+esc(title)+'</title>').replace(/<meta\s+name=["']description["'][^>]*>/i,"").replace(/<\/head>/i,()=>tags+structured+'</head>').replace(/<body\b[^>]*>/i,()=>'<body data-layout="'+esc(opts.layout||"magazine")+'">');
 if(!opts.client)html=html.replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/gi,"");
 if(!/<div id="root"><\/div>/.test(html))throw Error("SSR_SHELL_INVALID");
 return html.replace('<div id="root"></div>',()=>'<div id="root">'+wrap(body)+'</div>'+(opts.bootstrap?'<script id="initial-news" type="application/json">'+safeJson(opts.bootstrap)+'</script>':""));
}
export function articleBody(a:Article,edition:Edition){
 return '<article class="reader">'+link("/?date="+edition.date,"بازگشت به خبرها ←","back")+meta(a)+'<h1>'+esc(a.headline)+'</h1><p class="intro">'+esc(a.intro)+'</p>'+photo(a.image,true,true)+'<div class="article-body">'+a.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join("")+'</div>'+(a.olderReason?'<p class="notice">'+esc(a.olderReason)+'</p>':"")+'<footer class="article-source">منبع: '+source(a)+'<br>انتشار منبع: '+time(a.publishedAt)+'<br>انتشار در پارسی ونکوور: '+time(edition.publishedAt)+'<br>گزارش فارسی بر پایه اطلاعات منبع، با کمک هوش مصنوعی. '+link("/about","روش تهیه خبرها")+'</footer></article>';
}
const story=(a:Article,lead=false,compact=false)=>'<article class="story'+(lead?' lead':'')+(compact?' compact':'')+'">'+photo(a.image,false,lead)+'<div class="story-copy">'+meta(a)+'<h2>'+link(articlePath(a.id),a.headline)+'</h2>'+(!compact?'<p>'+esc(a.intro)+'</p>':"")+'<span class="source">'+esc(a.sourceName)+'</span></div></article>';
const query=(day:string,t:string,c:string)=>"/?"+new URLSearchParams({...(day?{date:day}:{}),...(t!=="all"?{topic:t}:{}),...(c!=="all"?{city:c}:{})}).toString();
export function homeBody(editions:Edition[],dates:string[],url:URL){
 const day=url.searchParams.get("date")||"",tab=validTopic(url.searchParams.get("topic")),city=validRegion(url.searchParams.get("city"));
 const news=mergeNews(editions).filter(a=>matchesRegion(a,city)&&matchesTopic(a,tab));
 const nav='<div class="archive-bar"><span>آرشیو اخبار</span><form method="get" action="/" class="ssr-archive"><select aria-label="تاریخ آرشیو" name="date"><option value="">آخرین مطالب</option>'+dates.filter(validDay).map(d=>'<option value="'+esc(d)+'"'+(d===day?" selected":"")+'>'+esc(dateLabels(d).fa)+'</option>').join("")+'</select><button type="submit">نمایش</button></form></div><nav aria-label="بخش‌های خبری"><div role="tablist" class="ssr-topics">'+topics.map(([id,label])=>'<a href="'+esc(query(day,id,id==="events"?"all":city))+'" aria-current="'+(tab===id?"page":"false")+'">'+esc(label)+'</a>').join("")+'</div></nav><div class="city-filter"><span>انتخاب منطقه</span><div class="city-options">'+regions.map(([id,label])=>'<a href="'+esc(query(day,tab,id))+'" aria-current="'+(city===id?"page":"false")+'">'+esc(label)+'</a>').join("")+'</div></div>';
 return nav+'<div class="section-head"><div><span class="eyebrow">'+esc(city==="all"?"مجله پارسی ونکوور":regionLabel(city))+'</span><h1>'+esc(topics.find(([id])=>id===tab)?.[1]||"آخرین مطالب")+'</h1></div></div>'+((tab==="all"&&["all","bc","vancouver"].includes(city))?link("/?topic=events","امشب کجا بریم؟ رویدادهای مترو ونکوور","events-home-link"):"")+(news.length?'<section class="top-stories">'+story(news[0],true)+'<div class="supporting">'+news.slice(1,4).map(a=>story(a,false,true)).join("")+'</div></section><section class="news-grid">'+news.slice(4).map(a=>story(a)).join("")+'</section>':'<div class="empty"><h2>هنوز خبری در این بخش منتشر نشده است</h2>'+link("/","آخرین مطالب")+'</div>');
}
export function eventBody(items:CatalogItem[],url:URL){
 const city=eventCities.some(([id])=>id===url.searchParams.get("eventCity"))?url.searchParams.get("eventCity")!:"all",category=eventCategories.some(([id])=>id===url.searchParams.get("category"))?url.searchParams.get("category")!:"all",period=(timeFilters.find(([id])=>id===url.searchParams.get("period"))?.[0]||"tonight") as TimeFilter;
 const options=(list:readonly(readonly[string,string])[],v:string)=>list.map(([id,label])=>'<option value="'+esc(id)+'"'+(id===v?" selected":"")+'>'+esc(label)+'</option>').join("");
 const results=filterCatalog(items,city,category,period,new Date());
 const fmt=(v:string)=>new Intl.DateTimeFormat("fa-IR",{timeZone:TZ,dateStyle:"medium",timeStyle:"short"}).format(new Date(v));
 return '<section class="city-events-page"><div class="events-hero"><h1>امشب کجا بریم؟</h1><p>رویدادهای ایرانی، کنسرت‌ها و تفریحات مترو ونکوور</p><form action="/" method="get" class="event-controls"><input type="hidden" name="topic" value="events"><label>شهر<select name="eventCity">'+options(eventCities,city)+'</select></label><label>نوع برنامه<select name="category">'+options(eventCategories,category)+'</select></label><label>زمان<select name="period">'+options(timeFilters,period)+'</select></label><button class="action" type="submit">نمایش</button></form></div>'+link("/?topic=events&category=persian&period=all","رویدادهای ایرانی و فارسی‌زبان","persian-event-feature")+'<h2>'+esc(cityLabel(city))+'</h2><div class="catalog-grid">'+results.map(e=>'<article class="catalog-event"><h3>'+esc(e.title)+'</h3><p>'+esc(fmt(e.slots[0].start))+'</p><p>'+esc(e.venue)+' · '+esc(cityLabel(e.city))+'</p><p>'+esc(e.description)+'</p><p>'+esc(e.price)+'</p>'+external(e.sourceUrl,"اطلاعات و بلیت در منبع اصلی")+'</article>').join("")+'</div>'+(!results.length?'<p>هنوز برنامه تأییدشده‌ای برای این انتخاب نداریم.</p>':"")+'<p class="event-disclaimer">زمان و ظرفیت را از برگزارکننده بررسی کنید.</p></section>';
}
export function infoBody(page:"about"|"contact",configured:unknown){
 const about=page==="about",email=publicContactEmail(configured),title=about?"درباره ما":"تماس با ما";
 return '<article class="info-page"><div class="info-hero"><span dir="ltr">PARSI VANCOUVER</span><h1>'+title+'</h1><p>'+(about?"کانادا، به زبان فارسی":"با پارسی ونکوور در ارتباط باشید")+'</p></div><div class="info-body">'+(about?aboutSections.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join("")+link("/contact","تماس با ما"): '<div class="info-contact-topics">'+contactSections.map(([h,p])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></section>').join("")+'</div><div class="info-contact-box"><h2>راه‌های ارتباطی</h2>'+(email?'<p>ایمیل رسمی رسانه</p><a class="info-email" href="mailto:'+esc(email)+'" dir="ltr">'+esc(email)+'</a>':'<p>ایمیل اختصاصی رسانه هنوز فعال نشده است.</p>')+'<p>اینستاگرام پارسی ونکوور</p>'+external(INSTAGRAM_URL,INSTAGRAM_HANDLE)+'</div>')+'</div>'+link("/","بازگشت به صفحه اصلی ←","info-back")+'</article>';
}
export function sitemapXml(paths:{path:string;lastmod?:string}[]){return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(x=>'<url><loc>'+esc(SITE_ORIGIN+x.path)+'</loc>'+(x.lastmod?'<lastmod>'+esc(x.lastmod)+'</lastmod>':"")+'</url>').join("")+'</urlset>';}
export function sitemapIndex(paths:string[]){return '<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<sitemap><loc>'+esc(SITE_ORIGIN+path)+'</loc></sitemap>').join("")+'</sitemapindex>';}
export const robotsTxt="User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: "+SITE_ORIGIN+"/sitemap.xml\n";
