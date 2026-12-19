import {homeSeoTitle} from "./priority-seo";
import {siteMenuGroups,type MenuItem,type MenuGroup} from "../shared/site-menu";
import {localDirectoryPath,localDirectoryTitle,localCityPath,localCityTopicPath,localCityForState,localTopicPath,localTopicTitle} from "../shared/local-directory-navigation";
import {localDirectoryBody,localCityBody} from "./local-directory-html";
import {cityServicesPath,cityServicesTitle,cityServicesIntro,isServiceCity,serviceCityPath,serviceCityTitle,serviceCityForState,showCityServicesDirectory,serviceGroups,type ServiceCity} from "../shared/city-services-navigation";
import {cityServiceCollections,cityServiceScope,cityServicesReviewedOn,type CityServiceGuide} from "../shared/city-services-guides";
import {isAddedRegion,isAddedCity,addedGuidePath,addedGuideTitle,addedCityName} from "../shared/expanded-regions";
import {expandedGuideForState,expandedReviewedOn,type ExpandedCollection,type ExpandedGuide} from "../shared/expanded-city-guides";
import {edmontonGuidePath,edmontonGuideTitle,edmontonGuideIntro,edmontonGuideReviewedOn,edmontonGuideGroups,showEdmontonGuides,type EdmontonGuide} from "../shared/edmonton-guides";
import {calgaryGuidePath,calgaryGuideTitle,calgaryGuideIntro,calgaryGuideReviewedOn,calgaryGuideGroups,showCalgaryGuides,type CalgaryGuide} from "../shared/calgary-guides";
import {ottawaGuidePath,ottawaGuideTitle,ottawaGuideIntro,ottawaGuideReviewedOn,ottawaGuideGroups,showOttawaGuides,type OttawaGuide} from "../shared/ottawa-guides";
import {showQuebecGuideLinks,quebecGuideLinks} from "../shared/quebec-navigation";
import {montrealGuidePath,montrealGuideTitle,montrealGuideIntro,montrealGuideReviewedOn,montrealGuideGroups,showMontrealGuides,type MontrealGuide} from "../shared/montreal-guides";
import {torontoGuidePath,torontoGuideTitle,torontoGuideIntro,torontoGuideReviewedOn,torontoGuideGroups,showTorontoGuides,type TorontoGuide} from "../shared/toronto-guides";
import {vancouverGuidePath,vancouverGuideTitle,vancouverGuideIntro,vancouverGuideReviewedOn,vancouverGuideGroups,showVancouverGuides,type VancouverGuide} from "../shared/vancouver-guides";
import {organizedGuideGroups,scopeLabel,provinceNames,type ProvincialGuide,provincialReviewedOn} from "../shared/provincial-guides";
import {SITE_ORIGIN,SITE_NAME,SITE_DESCRIPTION,articlePath,aboutSections,contactSections,INSTAGRAM_URL,INSTAGRAM_HANDLE} from "../shared/site-pages";
import {datePairHtml,dateTimeHtml} from "./date-html";
import {dateLabels,localDay,TZ,validDay} from "../shared/date";
import {regions,regionLabel,regionParent,validRegion,matchesRegion,articlePlace,articleRegions} from "../shared/regions";
import {topics,validTopic,matchesTopic} from "../shared/topics";
import {mergeNews} from "../shared/feed";
import {isFallbackImage,isAllowedNewsImage} from "../shared/news-image";
import {isAIImage} from "../shared/story-image";
import {publicContactEmail} from "../shared/contact";
import {eventCities,eventCategories,timeFilters,filterCatalog,cityLabel,type CatalogItem,type TimeFilter} from "../shared/city-events";
import type {Article,Edition,ImageAsset} from "../shared/schema";
import {eventImage} from "../shared/event-image";
import {browseState,browsePath,browseResults,regionMenuLabel,normalizeSearch,type BrowseState} from "../shared/browse";
import {metroEventCards,metroEventPath,eventDatePair,eventRangePair,eventPlace,eventType,allEventCards,allEventsPath,regionalEventCities,isRegionalEventCity,isMetroCatalogCity,regionalEventsPath,regionalEventsTitle,eventRegionTitle,type RegionalEventCity,type MetroEventCard} from "../shared/metro-event-news";
import {editorialHome,isEditorialHome,navigationAvailability,topTopics,extraTopics,menuRegions,topicPath,topicLabel,type NavAvailability} from "../shared/newsroom-home";
import {articleTopics} from "../shared/topics";
import {immigrationGuideGroups,immigrationGuideIntro,showImmigrationGuides,type ImmigrationGuide} from "../shared/immigration-guides";
import {type GuideContent,guidesReviewedOn,officialFeeSource,officialTimeSource,officialVacSource} from "../shared/immigration-guide-content";
import {lifeGuideGroups,lifeGuideTitle,lifeGuideIntro,showLifeGuides,lifeGuideReviewedOn,type LifeGuide} from "../shared/life-guides";
import type {LifeGuideContent} from "../shared/life-guide-content";
import {guideNavigation,isGuideTopic,type GuideTopic} from "../shared/guide-navigation";
import {economyGuideTitle,economyGuideIntro,economyGuideGroups,economyGuideReviewedOn,showEconomyGuides,type EconomyGuide} from "../shared/economy-guides";
export const esc=(v:unknown)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
export function safeJson(v:unknown){return JSON.stringify(v).replace(/[<>&\u2028\u2029]/g,c=>"\\u"+c.charCodeAt(0).toString(16).padStart(4,"0"));}
const external=(url:string,label:string)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
const link=(path:string,label:string,cls="")=>'<a'+(cls?' class="'+esc(cls)+'"':'')+' href="'+esc(path)+'">'+esc(label)+'</a>';
const menuItem=(item:MenuItem):string=>item.children?'<details class="drawer-branch"'+(item.region?' data-region="'+esc(item.region)+'"':'')+'><summary><span>'+esc(item.label)+'</span><span class="drawer-chevron" aria-hidden="true"></span></summary><div class="drawer-children">'+item.children.map(menuItem).join("")+'</div></details>':link(item.path!,item.label,item.className);
const drawer=(groups:MenuGroup[])=>'<details class="site-menu"><summary aria-label="منوی سایت">☰</summary><button type="button" class="drawer-backdrop" data-menu-close aria-label="بستن منو" tabindex="-1"></button><div class="menu-panel" role="dialog" aria-modal="true" aria-label="منوی سایت"><div class="drawer-heading"><strong>منوی پارسی ونکوور</strong><button type="button" data-menu-close class="drawer-close" aria-label="بستن منو">×</button></div><nav aria-label="ناوبری سایت">'+groups.map(group=>'<div class="drawer-group">'+(group.title?'<div class="menu-group-label">'+esc(group.title)+'</div>':'')+group.items.map(menuItem).join("")+'</div>').join("")+'</nav></div></details>';
const menuLinks=(s:BrowseState,available:NavAvailability)=>drawer(siteMenuGroups(available));
const infoLinks=(cls:string)=>'<div class="'+cls+'" role="navigation" aria-label="درباره رسانه">'+link("/","صفحه اصلی")+link("/about","درباره ما")+link("/contact","تماس با ما")+link("/?archive=1","آرشیو تاریخی")+'</div>';
function searchMenu(s:BrowseState){
 const form='<form class="news-search" method="get" action="/" role="search">'+hidden("city",s.city)+hidden("topic",s.topic==="all"||s.topic==="events"?"":s.topic)+hidden("date",s.day)+hidden("layout",s.layout)+'<label class="visually-hidden" for="news-search">جست‌وجوی اخبار</label><input id="news-search" name="q" type="search" maxlength="160" placeholder="جست‌وجوی اخبار…" value="'+esc(s.q)+'"><button type="submit">جست‌وجو</button>'+(s.q?link(browsePath({...s,topic:s.topic==="events"?"all":s.topic,q:"",page:1}),"پاک کردن","search-clear"):"")+'</form>';
 return '<details class="site-search"><summary aria-label="جست‌وجوی اخبار"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg></summary><div class="header-search-panel">'+form+'</div></details>';
}
const header=(s:BrowseState,available:NavAvailability)=>'<header><div class="masthead"><a class="brand" href="/" aria-label="پارسی ونکوور، صفحه اصلی"><img class="brand-logo" src="/parsi-logo.webp" alt="Parsi" width="188" height="98"><span class="brand-wordmark"><span class="brand-persian" dir="rtl">پارسی <span class="brand-accent">ونکوور</span></span><small lang="en" dir="ltr"><span class="brand-accent">P</span>arsivancouver.com</small></span></a><span class="tagline">رسانه فارسی‌زبانان ونکوور</span><span class="city">کانادا<small>اخبار و زندگی شهری</small></span></div>'+ '<div class="header-actions">'+menuLinks(s,available)+searchMenu(s)+'</div></header>';
const footer=()=>'<footer class="site-footer"><div class="brand footer-brand"><span class="brand-wordmark">پارسی ونکوور<small dir="ltr">parsivancouver.com</small></span></div>'+infoLinks("footer-info-links")+'<a class="footer-instagram" href="'+esc(INSTAGRAM_URL)+'" target="_blank" rel="noopener noreferrer" aria-label="صفحه اینستاگرام پارسی ونکوور (در زبانه جدید)"><svg class="footer-instagram-icon" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 48 48" fill="none" stroke="#404244" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="5" width="38" height="38" rx="10"/><circle cx="24" cy="24" r="9"/><circle cx="35" cy="13" r="2.3" fill="#404244" stroke="none"/></svg><span><strong>پارسی ونکوور در اینستاگرام</strong><small dir="ltr">'+esc(INSTAGRAM_HANDLE)+'</small></span></a><p>گزارش‌های فارسی بر پایه منابع خبری، با کمک هوش مصنوعی. تصاویر مفهومی یا آرشیوی عکس مستند خبر نیستند.</p><p>تاریخ و ساعت رویدادها به وقت محلی شهر برگزاری است.</p></footer>';
const legacyEventMenu=()=>drawer(siteMenuGroups({topics:[],regions:[]},true));
const legacyEventHeader=(s:BrowseState)=>'<header><div class="masthead"><a class="brand" href="/" aria-label="پارسی ونکوور، صفحه اصلی"><img class="brand-logo" src="/parsi-logo.webp" alt="Parsi" width="188" height="98"><span class="brand-wordmark"><span class="brand-persian" dir="rtl">پارسی <span class="brand-accent">ونکوور</span></span><small lang="en" dir="ltr"><span class="brand-accent">P</span>arsivancouver.com</small></span></a><span class="tagline">رسانه فارسی‌زبانان ونکوور</span><span class="city">کانادا<small>اخبار و زندگی شهری</small></span></div>'+ '<div class="header-actions">'+legacyEventMenu()+searchMenu(s)+'</div></header>';
const legacyEventWrap=(body:string,s:BrowseState)=>'<a class="skip" href="#content">رفتن به محتوا</a>'+legacyEventHeader(s)+'<main id="content">'+body+'</main>'+footer();
const wrap=(body:string,s:BrowseState,available:NavAvailability,activeGuide?:GuideTopic)=>'<a class="skip" href="#content">رفتن به محتوا</a>'+header(s,available)+'<main id="content">'+(body.includes('class="newsroom-nav"')?"":newsroomNav(s,available,false,activeGuide))+body+'</main>'+footer();
const time=(s:string)=>dateTimeHtml(s,dateLabels(localDay(new Date(s))));
const meta=(a:Article)=>'<div class="meta"><span>'+esc(a.category)+' · '+esc(articlePlace(a))+'</span>'+time(a.publishedAt)+'</div>';
const source=(a:Article)=>a.sourceUrl?external(a.sourceUrl,a.sourceName+" — متن اصلی"):esc(a.sourceName);
const photo=(im:ImageAsset,credits=false,hero=false)=>{
 const fallback=isFallbackImage(im)||!isAllowedNewsImage(im.url);
 const label=fallback?"طرح گرافیکی؛ تصویر واقعی خبر نیست":isAIImage(im)?"تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست.":(im.related?"عکس مرتبط؛ تصویر مستند خبر نیست · ":"");
 const cap=credits?'<figcaption>'+esc(label)+(!fallback&&!isAIImage(im)?'عکس: '+esc(im.creator)+' · '+external(im.sourceUrl,"منبع عکس")+' · '+external(im.licenceUrl,im.licence)+(im.changes?' · '+esc(im.changes):""):"")+'</figcaption>':"";
 if(fallback)return '<figure class="photo news-illustration'+(hero?' hero-photo':'')+'"><div class="news-illustration-art" role="img" aria-label="'+esc(label)+'"><img class="illustration-logo" src="/parsi-logo.webp" alt=""><strong>پارسی ونکوور</strong><small dir="ltr">parsivancouver.com</small></div>'+cap+'</figure>';
 return '<figure class="photo'+(hero?' hero-photo':'')+'"><img src="'+esc(im.url)+'" alt="'+esc(im.alt)+'" loading="'+(hero?"eager":"lazy")+'">'+cap+'</figure>';
};
export type MetaData={title:string;description:string;path:string;article?:Article;publishedAt?:string;noindex?:boolean;collection?:boolean;guide?:{reviewedOn:string;sources:string[]}};
export function renderDocument(shell:string,body:string,m:MetaData,opts:{client?:boolean;bootstrap?:unknown;layout?:string;searchState?:BrowseState;navigation?:NavAvailability;legacyEvents?:boolean;activeGuide?:GuideTopic}={}){
 const canonical=SITE_ORIGIN+m.path;
 const image=m.article&&!isFallbackImage(m.article.image)&&isAllowedNewsImage(m.article.image.url)?m.article.image.url:SITE_ORIGIN+"/parsi-logo.webp";
 const imageAlt=m.article&&!isFallbackImage(m.article.image)&&isAllowedNewsImage(m.article.image.url)?m.article.image.alt:SITE_NAME;
 const title=m.title+" | "+SITE_NAME;
 const description=m.description.replace(/\s+/g," ").trim().slice(0,240);
 const tags='<meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+esc(canonical)+'"><meta name="robots" content="'+(m.noindex?"noindex, follow":"index, follow")+'">'+
 Object.entries({"og:title":title,"og:description":description,"og:url":canonical,"og:type":m.article||m.guide?"article":"website","og:site_name":SITE_NAME,"og:locale":"fa_IR","og:image":image,"og:image:alt":imageAlt,...(m.article?{"article:published_time":m.publishedAt||m.article.publishedAt,"article:section":m.article.category}:{})}).map(([k,v])=>'<meta property="'+k+'" content="'+esc(v)+'">').join("")+
 '<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'"><meta name="twitter:image" content="'+esc(image)+'">';
 const organization={"@type":"Organization","@id":SITE_ORIGIN+"/#organization",name:SITE_NAME,alternateName:"Parsi Vancouver",url:SITE_ORIGIN+"/",logo:{"@type":"ImageObject",url:SITE_ORIGIN+"/parsi-logo.webp"},sameAs:[INSTAGRAM_URL]};
 const website={"@type":"WebSite","@id":SITE_ORIGIN+"/#website",url:SITE_ORIGIN+"/",name:SITE_NAME,alternateName:"Parsi Vancouver",inLanguage:"fa",publisher:{"@id":organization["@id"]}};
 const author={"@type":"Organization","@id":organization["@id"],name:SITE_NAME,url:SITE_ORIGIN+"/about"};
 const schema=m.article?{"@type":"NewsArticle",headline:m.article.headline,description,datePublished:m.publishedAt||m.article.publishedAt,inLanguage:"fa",mainEntityOfPage:{"@type":"WebPage","@id":canonical},...(image!==SITE_ORIGIN+"/parsi-logo.webp"?{image:[image]}:{}),author,publisher:organization,...(m.article.sourceUrl?{citation:m.article.sourceUrl}:{})}:m.guide?{"@type":"Article",headline:m.title,description,inLanguage:"fa",dateModified:m.guide.reviewedOn,mainEntityOfPage:{"@type":"WebPage","@id":canonical},author,publisher:organization,citation:m.guide.sources}:m.path==="/"&&!m.noindex?{"@graph":[website,organization]}:m.collection&&!m.noindex?{"@type":"CollectionPage","@id":canonical,url:canonical,name:m.title,description,inLanguage:"fa",isPartOf:{"@id":website["@id"]}}:null;
 const structured=schema?'<script type="application/ld+json">'+safeJson({"@context":"https://schema.org",...schema})+'</script>':"";
 let html=shell.replace(/<title>[\s\S]*?<\/title>/i,()=>'<title>'+esc(title)+'</title>').replace(/<meta\s+name=["']description["'][^>]*>/i,"").replace(/<\/head>/i,()=>tags+structured+'</head>').replace(/<body\b[^>]*>/i,()=>'<body data-layout="'+esc(opts.layout||"magazine")+'">');
 if(!opts.client)html=html.replace(/<script\b[^>]*type=["']module["'][^>]*>[\s\S]*?<\/script>/gi,"");
 if(!/<div id="root"><\/div>/.test(html))throw Error("SSR_SHELL_INVALID");
 return html.replace('<div id="root"></div>',()=>'<div id="root">'+(opts.legacyEvents?legacyEventWrap(body,opts.searchState||browseState(new URL("/?city=vancouver",SITE_ORIGIN))):wrap(body,opts.searchState||browseState(new URL("/",SITE_ORIGIN)),opts.navigation||{topics:["all","news"],regions:[]},opts.activeGuide))+'</div>'+(opts.bootstrap?'<script id="initial-news" type="application/json">'+safeJson(opts.bootstrap)+'</script>':""));
}
export function articleBody(a:Article,edition:Edition){
 return '<article class="reader">'+link(topicPath("news"),"بازگشت به خبرها ←","back")+meta(a)+'<div class="article-tags">'+articleTopics(a).filter(t=>t!=="news").map(t=>link(topicPath(t),topicLabel(t))).join("")+[...articleRegions(a)].map(r=>link(browsePath({city:r}),regionLabel(r))).join("")+'</div>'+'<h1>'+esc(a.headline)+'</h1><p class="intro">'+esc(a.intro)+'</p>'+photo(a.image,true,true)+'<div class="article-body">'+a.paragraphs.map(p=>'<p>'+esc(p)+'</p>').join("")+'</div>'+(a.olderReason?'<p class="notice">'+esc(a.olderReason)+'</p>':"")+'<footer class="article-source">منبع: '+source(a)+(a.sourceAuthor?'<br>نویسنده منبع: '+esc(a.sourceAuthor):"")+(a.primarySourceUrl&&a.primarySourceName?'<br>منبع اصلی تأیید: '+external(a.primarySourceUrl,a.primarySourceName):"")+'<br>انتشار منبع: '+time(a.publishedAt)+'<br>انتشار در پارسی ونکوور: '+time(a.sitePublishedAt||edition.publishedAt)+'<br>تهیه و انتشار: '+link("/about",SITE_NAME)+'<br>گزارش فارسی بر پایه اطلاعات منبع، با کمک هوش مصنوعی. '+link("/about","روش تهیه خبرها")+'</footer></article>';
}
const story=(a:Article,lead=false,compact=false)=>'<article class="story'+(lead?' lead':'')+(compact?' compact':'')+'">'+photo(a.image,false,lead)+'<div class="story-copy">'+meta(a)+'<h2>'+link(articlePath(a.id),a.headline)+'</h2>'+(!compact?'<p>'+esc(a.intro)+'</p>':"")+'<span class="source">'+esc(a.sourceName)+'</span></div></article>';
const query=(day:string,t:string,c:string)=>"/?"+new URLSearchParams({...(day?{date:day}:{}),...(t!=="all"?{topic:t}:{}),...(c!=="all"?{city:c}:{})}).toString();
const metroStory=(e:MetroEventCard)=>'<article class="story metro-event-story">'+photo(eventImage(e),true)+'<div class="story-copy"><div class="meta"><span>رویداد · '+esc(eventType(e))+'</span><time datetime="'+esc(e.slots[0].start)+'">'+datePairHtml(eventDatePair(e.slots[0].start,e.city))+'</time></div><h2>'+link(metroEventPath(e.id),e.title)+'</h2><p>'+esc(e.description)+'</p><span class="source">'+esc(eventPlace(e)+(e.price?" · "+e.price:""))+'</span></div></article>';
function hidden(name:string,value:string){return value?'<input type="hidden" name="'+esc(name)+'" value="'+esc(value)+'">':"";}
export function newsroomNav(s:BrowseState,available:NavAvailability,home:boolean,activeGuide?:GuideTopic){
 const items=topTopics.filter(id=>available.topics.includes(id)).map(id=>{
  const current=id==="all"?home:!home&&s.topic===id&&!activeGuide;
  const parent='<a href="'+esc(id==="events"&&isRegionalEventCity(s.city)?regionalEventsPath(s.city):topicPath(id))+'"'+(current?' aria-current="page"':'')+'>'+esc(topicLabel(id))+'</a>';
  if(!isGuideTopic(id))return parent;
  const guide=guideNavigation[id];
  return '<div class="guide-nav-group"'+(activeGuide===id?' data-guide-active="true"':'')+'>'+parent+'<details class="guide-nav-dropdown" name="guide-navigation"><summary aria-label="زیرمنوی '+esc(topicLabel(id))+'"><span aria-hidden="true">▾</span></summary><div class="guide-nav-panel"><a href="'+esc(guide.path)+'"'+(activeGuide===id?' aria-current="page"':'')+'>'+esc(guide.label)+'</a>'+(id==='life'?link(cityServicesPath,cityServicesTitle)+link(localDirectoryPath,localDirectoryTitle)+link(localTopicPath('cost-of-living'),localTopicTitle('cost-of-living')):id==='economy'?link(localTopicPath('jobs'),localTopicTitle('jobs'))+link(localTopicPath('cost-of-living'),localTopicTitle('cost-of-living'))+link(localTopicPath('deals'),localTopicTitle('deals')):'')+'</div></details></div>';
 }).join("");
 return '<nav class="newsroom-nav" aria-label="بخش‌های خبری"><div class="ssr-topics">'+items+'</div></nav>';
}
function guideHeading(topic:GuideTopic,standalone:boolean){
 const guide=guideNavigation[topic],id=topic+"-guide-title";
 return '<div class="section-title">'+(standalone?'<h1 id="'+id+'">'+esc(guide.title)+'</h1>':'<h2 id="'+id+'">'+link(guide.path,guide.title,"guide-index-heading")+'</h2>'+link(guide.path,"مشاهده همه ←","section-more"))+'</div>';
}
export function archiveBody(dates:string[]){return '<section class="archive-page"><h1>آرشیو تاریخی</h1><p>یک روز را برای دیدن همه مطالب منتشرشده در آن نسخه انتخاب کنید.</p><div class="archive-dates">'+dates.filter(validDay).map(d=>'<a href="'+esc(browsePath({day:d,city:"all"}))+'">'+datePairHtml(dateLabels(d))+'</a>').join("")+'</div>'+link("/","بازگشت به صفحه اصلی")+'</section>';}
export function immigrationGuidesBody(standalone=false){
 return '<section id="immigration-guides" class="newsroom-section immigration-guides" aria-labelledby="immigration-guide-title">'+guideHeading("immigration",standalone)+'<p class="guide-intro">'+esc(immigrationGuideIntro)+'</p><div class="guide-groups">'+organizedGuideGroups("immigration",immigrationGuideGroups).map(group=>'<section class="guide-group"'+(group.title==="کبک"?' id="quebec"':"")+'><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+(guide.note?'<small>'+esc(guide.note)+'</small>':'')+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function lifeGuidesBody(standalone=false){
 return '<section id="life-guides" class="newsroom-section immigration-guides" aria-labelledby="life-guide-title">'+guideHeading("life",standalone)+'<p class="guide-intro">'+esc(lifeGuideIntro)+'</p><div class="guide-groups">'+organizedGuideGroups("life",lifeGuideGroups).map(group=>'<section class="guide-group"'+(group.title==="کبک"?' id="quebec"':"")+'><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+(guide.note?'<small>'+esc(guide.note)+'</small>':'')+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function economyGuidesBody(standalone=false){
 return '<section id="economy-guides" class="newsroom-section immigration-guides" aria-labelledby="economy-guide-title">'+guideHeading("economy",standalone)+'<p class="guide-intro">'+esc(economyGuideIntro)+'</p>'+link("/guides/live/economy","آخرین آمار اقتصاد و بازار کار کانادا ←","events-home-link live-home-link")+(economyGuideGroups.length?'<div class="guide-groups">'+organizedGuideGroups("economy",economyGuideGroups).map(group=>'<section class="guide-group"'+(group.title==="کبک"?' id="quebec"':"")+'><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+(guide.note?'<small>'+esc(guide.note)+'</small>':"")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div>':'<p class="guide-intro">مقالات راهنما به‌زودی به این بخش اضافه می‌شوند.</p>')+'</section>';
}
export function guideIndexBody(topic:GuideTopic){
 return '<div class="guide-index-page">'+link(topicPath(topic),topic==="immigration"?"بازگشت به اخبار مهاجرت ←":topic==="economy"?"بازگشت به اقتصاد و کار ←":"بازگشت به زندگی در کانادا ←","back")+(topic==="immigration"?immigrationGuidesBody(true):topic==="economy"?economyGuidesBody(true):lifeGuidesBody(true))+'</div>';
}
export function lifeGuideArticleBody(guide:LifeGuide,content:LifeGuideContent){
 const back="/?topic=life#life-guides";
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader life-guide-reader">'+link(back,"بازگشت به راهنمای زندگی در کانادا ←","back")+'<div class="meta"><span>'+esc(lifeGuideTitle)+'</span><span>'+esc(scopeLabel("life",guide.id))+'</span><span>آخرین بررسی منابع: <time datetime="'+lifeGuideReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1>'+(guide.note?'<p class="notice">'+esc(guide.note)+'</p>':"")+'<p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>این راهنمای فارسی، توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی است، نه ترجمه کلمه‌به‌کلمه یا مشاوره شخصی حقوقی، پزشکی یا مالی. شرایط و مقررات ممکن است تغییر کنند؛ پیش از اقدام، منبع رسمی مرتبط را بررسی کنید.</p></footer>'+link(guideNavigation.life.path,"مشاهده همه راهنماهای زندگی در کانادا ←","back")+'</article>';
}
export function economyGuideArticleBody(guide:EconomyGuide,content:LifeGuideContent){
 const back="/?topic=economy#economy-guides";
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader economy-guide-reader">'+link(back,"بازگشت به اقتصاد و کار ←","back")+'<div class="meta"><span>'+esc(economyGuideTitle)+'</span><span>'+esc(scopeLabel("economy",guide.id))+'</span><span>آخرین بررسی منابع: <time datetime="'+economyGuideReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1>'+(guide.note?'<p class="notice">'+esc(guide.note)+'</p>':"")+'<p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>این راهنمای فارسی، توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی است، نه ترجمه کلمه‌به‌کلمه یا مشاوره شخصی حقوقی، مالی یا سرمایه‌گذاری. شرایط و مقررات ممکن است تغییر کنند؛ پیش از اقدام، منبع رسمی مرتبط را بررسی کنید.</p></footer>'+link(guideNavigation.economy.path,"مشاهده همه راهنماهای کار و امور مالی ←","back")+'</article>';
}
export function immigrationGuideArticleBody(guide:ImmigrationGuide,content:GuideContent){
 const sources=[...content.sources];
 if(!sources.some(s=>s.url===guide.source))sources.push({label:"Official program overview (English)",url:guide.source});
 for(const s of [officialFeeSource,officialTimeSource,officialVacSource])if(!sources.some(x=>x.url===s.url))sources.push(s);
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader">'+link("/?topic=immigration#immigration-guides","بازگشت به راهنماهای مهاجرت ←","back")+'<div class="meta"><span>راهنمای مهاجرت</span><span>'+esc(scopeLabel("immigration",guide.id))+'</span><span>آخرین بررسی منابع: <time datetime="'+guidesReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'<section class="guide-article-section"><h2>هزینه و مدت بررسی</h2><p>'+esc(content.fee)+'</p><p>زمان بررسی پرونده ثابت نیست. مدت تقریبی را با انتخاب نوع درخواست و کشور محل ارائه در صفحه رسمی زمان بررسی ببینید.</p></section><section class="guide-article-section"><h2>نکته درباره مدارک فارسی</h2><p>برای اسناد فارسی، الزامات ترجمه به انگلیسی یا فرانسوی، اصل یا رونوشت و تأیید مترجم را طبق چک‌لیست همان درخواست رعایت کنید. فهرست این مقاله عمومی است و جای چک‌لیست شخصی را نمی‌گیرد. اگر برای انگشت‌نگاری یا ارائه گذرنامه به مرکز درخواست ویزا (VAC) نیاز دارید، محل و روش مراجعه را از فهرست رسمی در انتهای مقاله بررسی کنید؛ اگر مرکز در کشور محل اقامت نیست، طبق دستور IRCC می‌توانید از مرکز مجاز دیگری استفاده کنید.</p></section></div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>این راهنمای فارسی، توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی است، نه ترجمه کلمه‌به‌کلمه یا مشاوره حقوقی. مقررات و هزینه‌ها ممکن است تغییر کنند؛ پیش از درخواست، منبع رسمی را بررسی کنید.</p></footer>'+link(guideNavigation.immigration.path,"مشاهده همه راهنماهای مهاجرت ←","back")+'</article>';
}
export function provincialGuideArticleBody(guide:ProvincialGuide){
 const content=guide.content,nav=guideNavigation[guide.topic];
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader '+guide.topic+'-guide-reader">'+link(nav.path,"بازگشت به "+nav.label+" ←","back")+'<div class="meta"><span>'+esc(nav.label)+'</span><span>'+esc(provinceNames[guide.province])+'</span><span>آخرین بررسی منابع: <time datetime="'+provincialReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>'+(guide.province==="qc"?"منابع رسمی انگلیسی و فرانسوی":"منابع رسمی انگلیسی (English sources)")+'</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>این راهنمای فارسی، توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی است، نه ترجمه کلمه‌به‌کلمه یا مشاوره فردی. شرایط و مقررات ممکن است تغییر کنند؛ پیش از اقدام منبع رسمی همان استان را بررسی کنید.</p></footer>'+link(nav.path,"مشاهده همه "+nav.label+" ←","back")+'</article>';
}
function vancouverHomeLink(){
 return '<div class="vancouver-guide-entry">'+link(vancouverGuidePath,"ونکوورگردی؛ راهنمای جاهای دیدنی و تفریحات ←","section-more")+link("/guides/vancouver/parks-directory","فهرست پارک‌های شهر ونکوور ←","section-more")+'</div>';
}
export function vancouverGuidesBody(standalone=false){
 const title=standalone?'<h1 id="vancouver-guide-title">'+esc(vancouverGuideTitle)+'</h1>':'<h2 id="vancouver-guide-title">'+link(vancouverGuidePath,vancouverGuideTitle,"guide-index-heading")+'</h2>'+link(vancouverGuidePath,"مشاهده همه ←","section-more");
 return '<section id="vancouver-guides" class="newsroom-section immigration-guides" aria-labelledby="vancouver-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(vancouverGuideIntro)+'</p><div class="guide-groups">'+vancouverGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
const cityGuideRelated=(city:ServiceCity)=>'<nav class="local-more" aria-label="راهنماهای مرتبط شهر">'+link(localCityTopicPath(city,"businesses"),"کسب‌وکارهای ایرانی در "+regionLabel(city),"back")+link(localCityTopicPath(city,"cost-of-living"),"هزینه زندگی در "+regionLabel(city),"back")+link(localCityTopicPath(city,"jobs"),"فرصت‌های شغلی "+regionLabel(city),"back")+'</nav>';
export function vancouverGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=vancouver","بازگشت به مترو ونکوور ←","back")+link("/guides/vancouver/parks-directory","فهرست پارک‌ها و فضاهای سبز شهر ونکوور ←","events-home-link live-home-link")+vancouverGuidesBody(true)+cityGuideRelated("vancouver")+'</div>';
}
export function vancouverGuideArticleBody(guide:VancouverGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader vancouver-guide-reader">'+link(vancouverGuidePath,"بازگشت به ونکوورگردی ←","back")+'<div class="meta"><span>ونکوورگردی · مترو ونکوور</span><span>آخرین بررسی منابع: <time datetime="'+vancouverGuideReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(vancouverGuidePath,"مشاهده همه مقالات ونکوورگردی ←","back")+'</article>';
}
export function torontoGuidesBody(standalone=false){
 const title=standalone?'<h1 id="toronto-guide-title">'+esc(torontoGuideTitle)+'</h1>':'<h2 id="toronto-guide-title">'+link(torontoGuidePath,torontoGuideTitle,"guide-index-heading")+'</h2>'+link(torontoGuidePath,"مشاهده همه ←","section-more");
 return '<section id="toronto-guides" class="newsroom-section immigration-guides" aria-labelledby="toronto-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(torontoGuideIntro)+'</p><div class="guide-groups">'+torontoGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function torontoGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=toronto","بازگشت به تورنتو بزرگ ←","back")+torontoGuidesBody(true)+cityGuideRelated("toronto")+'</div>';
}
export function torontoGuideArticleBody(guide:TorontoGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader toronto-guide-reader">'+link(torontoGuidePath,"بازگشت به تورنتوگردی ←","back")+'<div class="meta"><span>تورنتوگردی · تورنتو بزرگ</span><span>آخرین بررسی منابع: <time datetime="'+torontoGuideReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(torontoGuidePath,"مشاهده همه مقالات تورنتوگردی ←","back")+'</article>';
}
export function montrealGuidesBody(standalone=false){
 const title=standalone?'<h1 id="montreal-guide-title">'+esc(montrealGuideTitle)+'</h1>':'<h2 id="montreal-guide-title">'+link(montrealGuidePath,montrealGuideTitle,"guide-index-heading")+'</h2>'+link(montrealGuidePath,"مشاهده همه ←","section-more");
 return '<section id="montreal-guides" class="newsroom-section immigration-guides" aria-labelledby="montreal-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(montrealGuideIntro)+'</p><div class="guide-groups">'+montrealGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function montrealGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=montreal","بازگشت به مونترال بزرگ ←","back")+montrealGuidesBody(true)+cityGuideRelated("montreal")+'</div>';
}
export function montrealGuideArticleBody(guide:MontrealGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader montreal-guide-reader">'+link(montrealGuidePath,"بازگشت به مونترال‌گردی ←","back")+'<div class="meta"><span>مونترال‌گردی · مونترال بزرگ</span><span>آخرین بررسی منابع: <time datetime="'+montrealGuideReviewedOn+'">۱۵ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی و فرانسوی</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(montrealGuidePath,"مشاهده همه مقالات مونترال‌گردی ←","back")+'</article>';
}
export function ottawaGuidesBody(standalone=false){
 const title=standalone?'<h1 id="ottawa-guide-title">'+esc(ottawaGuideTitle)+'</h1>':'<h2 id="ottawa-guide-title">'+link(ottawaGuidePath,ottawaGuideTitle,"guide-index-heading")+'</h2>'+link(ottawaGuidePath,"مشاهده همه ←","section-more");
 return '<section id="ottawa-guides" class="newsroom-section immigration-guides" aria-labelledby="ottawa-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(ottawaGuideIntro)+'</p><div class="guide-groups">'+ottawaGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function ottawaGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=ottawa","بازگشت به اتاوا ←","back")+ottawaGuidesBody(true)+cityGuideRelated("ottawa")+'</div>';
}
export function ottawaGuideArticleBody(guide:OttawaGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader ottawa-guide-reader">'+link(ottawaGuidePath,"بازگشت به اتاواگردی ←","back")+'<div class="meta"><span>اتاواگردی · اتاوا</span><span>آخرین بررسی منابع: <time datetime="'+ottawaGuideReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(ottawaGuidePath,"مشاهده همه مقالات اتاواگردی ←","back")+'</article>';
}
export function calgaryGuidesBody(standalone=false){
 const title=standalone?'<h1 id="calgary-guide-title">'+esc(calgaryGuideTitle)+'</h1>':'<h2 id="calgary-guide-title">'+link(calgaryGuidePath,calgaryGuideTitle,"guide-index-heading")+'</h2>'+link(calgaryGuidePath,"مشاهده همه ←","section-more");
 return '<section id="calgary-guides" class="newsroom-section immigration-guides" aria-labelledby="calgary-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(calgaryGuideIntro)+'</p><div class="guide-groups">'+calgaryGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function calgaryGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=calgary","بازگشت به کلگری ←","back")+calgaryGuidesBody(true)+cityGuideRelated("calgary")+'</div>';
}
export function calgaryGuideArticleBody(guide:CalgaryGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader calgary-guide-reader">'+link(calgaryGuidePath,"بازگشت به کلگری‌گردی ←","back")+'<div class="meta"><span>کلگری‌گردی · کلگری</span><span>آخرین بررسی منابع: <time datetime="'+calgaryGuideReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(calgaryGuidePath,"مشاهده همه مقالات کلگری‌گردی ←","back")+'</article>';
}
export function edmontonGuidesBody(standalone=false){
 const title=standalone?'<h1 id="edmonton-guide-title">'+esc(edmontonGuideTitle)+'</h1>':'<h2 id="edmonton-guide-title">'+link(edmontonGuidePath,edmontonGuideTitle,"guide-index-heading")+'</h2>'+link(edmontonGuidePath,"مشاهده همه ←","section-more");
 return '<section id="edmonton-guides" class="newsroom-section immigration-guides" aria-labelledby="edmonton-guide-title"><div class="section-title">'+title+'</div><p class="guide-intro">'+esc(edmontonGuideIntro)+'</p><div class="guide-groups">'+edmontonGuideGroups.map(group=>'<section class="guide-group"><h3>'+esc(group.title)+'</h3><ul>'+group.guides.map(guide=>'<li><div>'+link(guide.articlePath,guide.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section>').join("")+'</div></section>';
}
export function edmontonGuideIndexBody(){
 return '<div class="guide-index-page">'+link("/?city=edmonton","بازگشت به ادمونتون ←","back")+edmontonGuidesBody(true)+cityGuideRelated("edmonton")+'</div>';
}
export function edmontonGuideArticleBody(guide:EdmontonGuide){
 const content=guide.content;
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader edmonton-guide-reader">'+link(edmontonGuidePath,"بازگشت به ادمونتون‌گردی ←","back")+'<div class="meta"><span>ادمونتون‌گردی · ادمونتون</span><span>آخرین بررسی منابع: <time datetime="'+edmontonGuideReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>توضیح تحریریه پارسی ونکوور بر پایه منابع رسمی؛ قیمت و ساعت، شرایط مسیر و محدودیت‌های فصلی را قبل از رفتن از منبع رسمی بررسی کنید.</p></footer>'+link(edmontonGuidePath,"مشاهده همه مقالات ادمونتون‌گردی ←","back")+'</article>';
}

export function expandedCollectionBody(collection:ExpandedCollection,standalone=false){
 const {city,path,title,intro,guides}=collection,id=city+"-guide-title";
 const heading=standalone?'<h1 id="'+id+'">'+esc(title)+'</h1>':'<h2 id="'+id+'">'+link(path,title,"guide-index-heading")+'</h2>'+link(path,"مشاهده همه ←","section-more");
 return '<section id="'+city+'-guides" class="newsroom-section immigration-guides" aria-labelledby="'+id+'"><div class="section-title">'+heading+'</div><p class="guide-intro">'+esc(intro)+'</p><div class="guide-groups"><section class="guide-group"><ul>'+guides.map(g=>'<li><div>'+link(g.articlePath,g.title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section></div></section>';
}
export function expandedIndexBody(collection:ExpandedCollection){
 return '<div class="guide-index-page">'+link(browsePath({city:collection.city}),"بازگشت به "+addedCityName(collection.city)+" ←","back")+expandedCollectionBody(collection,true)+'</div>';
}
export function expandedArticleBody(guide:ExpandedGuide){
 const {city,content}=guide,title=addedGuideTitle(city),path=addedGuidePath(city);
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader expanded-guide-reader">'+link(path,"بازگشت به "+title+" ←","back")+'<div class="meta"><span>'+esc(title)+' · '+esc(addedCityName(city))+'</span><span>آخرین بررسی منابع: <time datetime="'+expandedReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی انگلیسی (English sources)</h2><ul lang="en" dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>راهنمای فارسی تحریریه پارسی ونکوور بر پایه منابع رسمی؛ ساعت، هزینه، رزرو و شرایط مسیر را پیش از رفتن بررسی کنید.</p></footer>'+link(path,"مشاهده همه مقالات "+title+" ←","back")+'</article>';
}

const serviceListItem=(path:string,title:string)=>'<li><div>'+link(path,title,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>';
export function cityServicesDirectoryBody(standalone=false){
 const id="city-services-directory-title";
 const heading=standalone?'<h1 id="'+id+'">'+esc(cityServicesTitle)+'</h1>':'<h2 id="'+id+'">'+link(cityServicesPath,cityServicesTitle,"guide-index-heading")+'</h2>'+link(cityServicesPath,"مشاهده همه ←","section-more");
 return '<section id="city-services-directory" class="newsroom-section immigration-guides city-services-directory" aria-labelledby="'+id+'"><div class="section-title">'+heading+'</div><p class="guide-intro">'+esc(cityServicesIntro)+'</p><div class="guide-groups">'+serviceGroups(menuRegions).map(g=>'<section class="guide-group"><h3>'+esc(regionLabel(g.province))+'</h3><ul>'+g.cities.map(c=>serviceListItem(serviceCityPath(c),regionLabel(c))).join("")+'</ul></section>').join("")+'</div></section>';
}
export function cityServicesCollectionBody(city:ServiceCity,standalone=false){
 const {title,path,intro,guides}=cityServiceCollections.find(c=>c.city===city)!;
 const id="city-services-"+city+"-title";
 const heading=standalone?'<h1 id="'+id+'">'+esc(title)+'</h1>':'<h2 id="'+id+'">'+link(path,title,"guide-index-heading")+'</h2>'+link(path,"مشاهده همه ←","section-more");
 return '<section id="city-services-'+city+'" class="newsroom-section immigration-guides city-services-collection" aria-labelledby="'+id+'"><div class="section-title">'+heading+'</div><p class="guide-intro">'+esc(intro)+'</p><div class="guide-groups"><section class="guide-group"><ul>'+guides.map(g=>serviceListItem(g.articlePath,g.title)).join("")+'</ul></section></div></section>';
}
export function cityServicesIndexBody(city:ServiceCity){
 return '<div class="guide-index-page">'+link(browsePath({city}),"بازگشت به "+regionLabel(city)+" ←","back")+link(cityServicesPath,"راهنمای همه شهرها","back city-services-all")+cityServicesCollectionBody(city,true)+'</div>';
}
export function cityServiceArticleBody(guide:CityServiceGuide){
 const {city,content}=guide,path=serviceCityPath(city);
 const body=content.sections.map((sec,i)=>'<section class="guide-article-section" aria-labelledby="guide-section-'+i+'"><h2 id="guide-section-'+i+'">'+esc(sec.heading)+'</h2><ul>'+sec.items.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul></section>').join("");
 return '<article class="reader immigration-guide-reader city-services-reader">'+link(path,"بازگشت به راهنمای خدمات و امکانات شهری "+regionLabel(city)+" ←","back")+'<div class="meta"><span>'+esc(regionLabel(city))+' · '+esc(cityServicesTitle)+'</span><span>تاریخ به‌روزرسانی: <time datetime="'+cityServicesReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(guide.title)+'</h1><p class="intro">'+esc(content.intro)+'</p><div class="article-body">'+body+'</div><footer class="guide-official-sources article-source"><h2>منابع رسمی (English / Français)</h2><ul dir="ltr">'+content.sources.map(s=>'<li>'+external(s.url,s.label)+'</li>').join("")+'</ul><p>راهنمای فارسی بر پایه اطلاعات منابع اصلی؛ شرایط، ساعت و هزینه خدمات را در وب‌سایت ارائه‌دهنده بررسی کنید.</p></footer>'+link(path,"مشاهده همه راهنماهای "+regionLabel(city)+" ←","back")+'</article>';
}

function quebecGuideLinksBody(){
 return '<section class="newsroom-section immigration-guides" aria-labelledby="quebec-guide-links-title"><div class="section-title"><h2 id="quebec-guide-links-title">راهنماهای کبک</h2></div><div class="guide-groups"><section class="guide-group"><ul>'+quebecGuideLinks.map(g=>'<li><div>'+link(g.path,g.label,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>').join("")+'</ul></section></div></section>';
}
export function homeBody(editions:Edition[],dates:string[],url:URL,catalog:CatalogItem[]=[],now=new Date(),imageOverrides?:Map<string,ImageAsset>,available=navigationAvailability(editions,catalog,now)){
 const s=browseState(url),{day,topic:tab,city,q,page}=s;
 const expandedCollection=expandedGuideForState(s);
 const serviceCity=serviceCityForState(s);
 const localCity=localCityForState(s);
 const result=browseResults(editions,s),news=result.news.map(a=>imageOverrides?.has(a.id)?{...a,image:imageOverrides.get(a.id)!}:a);
 const metroEvents=metroEventCards(catalog,city,tab,day,now).filter(e=>!q||normalizeSearch([e.title,e.description,e.venue,e.address].join(" ")).includes(normalizeSearch(q)));
 const nav=newsroomNav(s,available,isEditorialHome(url));
 const withImage=(a:Article)=>imageOverrides?.has(a.id)?{...a,image:imageOverrides.get(a.id)!}:a;
 if(isEditorialHome(url)){
  const home=editorialHome(editions,catalog,now);
  return nav+link("/guides/live","اطلاعات روزانه کانادا | آب‌وهوا، نرخ ارز و آمار اقتصادی ←","events-home-link live-home-link")+(!home.sections.length?'<div class="section-title"><h1 class="home-main-title">'+esc(homeSeoTitle)+'</h1></div>':"")+(home.events.length?link("/?topic=events","امشب کجا بریم؟ رویدادهای مترو ونکوور","events-home-link"):"")+home.sections.map(section=>{const cards=section.articles.map(withImage);return '<section class="newsroom-section newsroom-'+section.kind+'"><div class="section-title">'+(section.kind==="headlines"?'<h1 class="home-main-title">'+esc(homeSeoTitle)+'</h1>':'<h2>'+esc(section.title)+'</h2>')+link(section.path,section.kind==="headlines"?"همه اخبار ←":"بیشتر ←","section-more")+'</div>'+(section.kind==="headlines"?'<div class="top-stories">'+story(cards[0],true)+'<div class="supporting">'+cards.slice(1).map(a=>story(a,false,true)).join("")+'</div></div>':'<div class="newsroom-cards">'+cards.map(a=>story(a,false,true)).join("")+'</div>')+(section.kind==="local"?vancouverHomeLink():"")+'</section>';}).join("")+(home.events.length?'<section><div class="section-title"><h2>رویدادهای پیش روی مترو ونکوور</h2></div><div class="news-grid">'+home.events.map(metroStory).join("")+'</div></section>':"")+link(allEventsPath,"رویدادها و کنسرت‌های شهرهای کانادا ←","events-home-link")+localDirectoryBody();
 }
 const reset=day?'<div class="archive-current">آرشیو '+datePairHtml(dateLabels(day))+' · '+link(browsePath({...s,day:"",page:1}),"حذف فیلتر تاریخ")+'</div>':"";
 const region=city==="vancouver"?"مترو ونکوور و بریتیش کلمبیا":regionMenuLabel(city);
 const paging='<div class="browse-pagination">'+(page>1?link(browsePath({...s,page:page-1}),"مطالب جدیدتر","more-news"):"")+(result.hasMore?link(browsePath({...s,page:page+1}),"مطالب بیشتر","more-news"):"")+'</div>';
 return nav+(city==="vancouver"&&page===1&&!q&&!day?link("/guides/live","آب‌وهوا، نرخ ارز و آمار اقتصادی کانادا ←","events-home-link live-home-link"):"")+reset+'<div class="section-head"><div><span class="eyebrow">'+esc(region)+'</span><h1>'+esc(q?"نتایج جست‌وجو":tab==="news"||tab==="all"?"آخرین اخبار":tab==="immigration"?"اخبار مهاجرت":topicLabel(tab))+'</h1></div></div>'+(news.length?'<section class="newsroom-list">'+news.map(a=>story(a,false,true)).join("")+'</section>':"")+(!news.length&&!metroEvents.length?'<div class="empty"><h2>هنوز خبری در این بخش منتشر نشده است</h2>'+(day?link(browsePath({...s,day:"",page:1}),"مشاهده همه تاریخ‌ها"):"")+(city!=="all"?link(browsePath({...s,city:"all",page:1}),"جست‌وجو در همه کانادا"):"")+'</div>':"")+paging+(showImmigrationGuides(s)?immigrationGuidesBody():"")+(showLifeGuides(s)?lifeGuidesBody():"")+(showEconomyGuides(s)?economyGuidesBody():"")+(showVancouverGuides(s)?vancouverGuidesBody():"")+(showTorontoGuides(s)?torontoGuidesBody():"")+(showQuebecGuideLinks(s)?quebecGuideLinksBody():"")+(showMontrealGuides(s)?montrealGuidesBody():"")+(showOttawaGuides(s)?ottawaGuidesBody():"")+(showCalgaryGuides(s)?calgaryGuidesBody():"")+(showEdmontonGuides(s)?edmontonGuidesBody():"")+(expandedCollection?expandedCollectionBody(expandedCollection):"")+(serviceCity?cityServicesCollectionBody(serviceCity):"")+(showCityServicesDirectory(s)?cityServicesDirectoryBody()+localDirectoryBody():"")+(localCity?localCityBody(localCity):"")+(metroEvents.length&&page===1?'<section><div class="section-title"><h2>رویدادهای پیش روی '+esc(eventRegionTitle(city))+'</h2>'+(isRegionalEventCity(city)?link(regionalEventsPath(city),"همه رویدادها ←","section-more"):link(allEventsPath,"شهرهای دیگر ←","section-more"))+'</div><div class="news-grid">'+metroEvents.map(metroStory).join("")+'</div></section>':"");
}
export function regionalEventBody(items:CatalogItem[],city?:RegionalEventCity,now=new Date()){
 const cards=allEventCards(items,now);
 const cityLinks='<div class="guide-groups"><section class="guide-group"><ul>'+serviceListItem("/?topic=events&period=all","مترو ونکوور")+regionalEventCities.map(c=>serviceListItem(regionalEventsPath(c),regionLabel(c))).join("")+'</ul></section></div>';
 if(!city)return '<section class="guide-index-page"><h1>رویدادها و کنسرت‌های شهرهای کانادا</h1><p>کنسرت، جشن کریسمس، کلاب و برنامه‌های پیش روی هر شهر؛ همراه با زمان محلی و لینک برگزارکننده.</p>'+cityLinks+'</section>';
 const results=cards.filter(e=>e.city===city);
 const groups=[["music","کنسرت و موسیقی"],["nightlife","کلاب، دی‌جی و جشن‌های شبانه"],["holiday","کریسمس، نورپردازی و سایر رویدادها"]] as const;
 return '<section class="guide-index-page">'+link(allEventsPath,"همه شهرها ←","back")+'<h1>'+esc(regionalEventsTitle(city))+'</h1><p>زمان‌ها به وقت محلی '+esc(regionLabel(city))+' هستند. قیمت، ظرفیت و تغییرات را در منبع اصلی بررسی کنید.</p>'+groups.map(([id,label])=>{
  const list=results.filter(e=>id==="holiday"?e.category!=="music"&&e.category!=="nightlife":e.category===id);
  return list.length?'<section class="newsroom-section"><div class="section-title"><h2>'+esc(label)+'</h2></div><div class="news-grid">'+list.map(metroStory).join("")+'</div></section>':"";
 }).join("")+(!results.length?'<p>هنوز برنامه تأییدشده‌ای برای این شهر در فهرست نیست.</p>':"")+'</section>';
}
export function catalogEventBody(e:MetroEventCard){
 return '<article class="reader">'+link(isRegionalEventCity(e.city)?regionalEventsPath(e.city):"/?city=vancouver","بازگشت به "+eventRegionTitle(isRegionalEventCity(e.city)?e.city:"vancouver")+" ←","back")+'<div class="meta"><span>رویداد · '+esc(eventType(e))+'</span><time datetime="'+esc(e.slots[0].start)+'">'+datePairHtml(eventDatePair(e.slots[0].start,e.city))+'</time></div><h1>'+esc(e.title)+'</h1><p class="intro">'+esc(e.description)+'</p>'+photo(eventImage(e),true,true)+'<div class="article-body"><p>'+esc(eventPlace(e))+'</p><p dir="ltr">'+esc(e.address)+'</p><p>هزینه: '+esc(e.price||"از برگزارکننده بررسی کنید")+'</p>'+(e.age?'<p>'+esc(e.age)+'</p>':"")+'<h2>زمان برگزاری</h2><ul class="occurrences">'+e.slots.map(s=>'<li>'+datePairHtml(eventRangePair(s.start,s.end,e.city))+'</li>').join("")+'</ul>'+external(e.sourceUrl,"جزئیات و بلیت در منبع اصلی")+'<p>زمان، ظرفیت و قیمت را پیش از مراجعه در منبع اصلی بررسی کنید.</p></div>'+link(isRegionalEventCity(e.city)?regionalEventsPath(e.city):"/?topic=events&period=all","همه رویدادهای پیش رو ←")+'</article>';
}
export function eventBody(items:CatalogItem[],url:URL){
 const city=eventCities.some(([id])=>id===url.searchParams.get("eventCity"))?url.searchParams.get("eventCity")!:"all",category=eventCategories.some(([id])=>id===url.searchParams.get("category"))?url.searchParams.get("category")!:"all",period=(timeFilters.find(([id])=>id===url.searchParams.get("period"))?.[0]||"all") as TimeFilter;
 const options=(list:readonly(readonly[string,string])[],v:string)=>list.map(([id,label])=>'<option value="'+esc(id)+'"'+(id===v?" selected":"")+'>'+esc(label)+'</option>').join("");
 const results=filterCatalog(items.filter(e=>isMetroCatalogCity(e.city)),city,category,period,new Date());
 const fmt=(v:string,city:string)=>eventDatePair(v,city);
 return '<section class="city-events-page"><div class="events-hero"><h1>امشب کجا بریم؟</h1><p>رویدادهای ایرانی، کنسرت‌ها و تفریحات مترو ونکوور</p><form action="/" method="get" class="event-controls"><input type="hidden" name="topic" value="events"><label>شهر<select name="eventCity">'+options(eventCities,city)+'</select></label><label>نوع برنامه<select name="category">'+options(eventCategories,category)+'</select></label><label>زمان<select name="period">'+options(timeFilters,period)+'</select></label><button class="action" type="submit">نمایش</button></form></div>'+link(allEventsPath,"رویدادهای شهرهای دیگر کانادا ←","section-more")+link("/?topic=events&category=persian&period=all","رویدادهای ایرانی و فارسی‌زبان","persian-event-feature")+'<h2>'+esc(cityLabel(city))+'</h2><div class="catalog-grid">'+results.map(e=>'<article class="catalog-event">'+photo(eventImage(e),true)+'<h3>'+esc(e.title)+'</h3><p>'+datePairHtml(fmt(e.slots[0].start,e.city))+'</p><p>'+esc(e.venue)+' · '+esc(cityLabel(e.city))+'</p><p>'+esc(e.description)+'</p><p>'+esc(e.price)+'</p>'+external(e.sourceUrl,"اطلاعات و بلیت در منبع اصلی")+'</article>').join("")+'</div>'+(!results.length?'<p>هنوز برنامه تأییدشده‌ای برای این انتخاب نداریم.</p>':"")+'<p class="event-disclaimer">زمان و ظرفیت را از برگزارکننده بررسی کنید.</p></section>';
}
export function infoBody(page:"about"|"contact",configured:unknown){
 const about=page==="about",email=publicContactEmail(configured),title=about?"درباره ما":"تماس با ما";
 return '<article class="info-page"><div class="info-hero"><span dir="ltr">PARSI VANCOUVER</span><h1>'+title+'</h1><p>'+(about?"کانادا، به زبان فارسی":"با پارسی ونکوور در ارتباط باشید")+'</p></div><div class="info-body">'+(about?aboutSections.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join("")+link("/contact","تماس با ما"): '<div class="info-contact-topics">'+contactSections.map(([h,p])=>'<section><h2>'+esc(h)+'</h2><p>'+esc(p)+'</p></section>').join("")+'</div><div class="info-contact-box"><h2>راه‌های ارتباطی</h2>'+(email?'<p>ایمیل رسمی رسانه</p><a class="info-email" href="mailto:'+esc(email)+'" dir="ltr">'+esc(email)+'</a>':'<p>ایمیل اختصاصی رسانه هنوز فعال نشده است.</p>')+'<p>اینستاگرام پارسی ونکوور</p>'+external(INSTAGRAM_URL,INSTAGRAM_HANDLE)+'</div>')+'</div>'+link("/","بازگشت به صفحه اصلی ←","info-back")+'</article>';
}
export function sitemapXml(paths:{path:string;lastmod?:string}[]){return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(x=>'<url><loc>'+esc(SITE_ORIGIN+x.path)+'</loc>'+(x.lastmod?'<lastmod>'+esc(x.lastmod)+'</lastmod>':"")+'</url>').join("")+'</urlset>';}
export function sitemapIndex(paths:string[]){return '<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<sitemap><loc>'+esc(SITE_ORIGIN+path)+'</loc></sitemap>').join("")+'</sitemapindex>';}
export const robotsTxt=["*","bingbot","OAI-SearchBot","PerplexityBot"].map(agent=>"User-agent: "+agent+"\nAllow: /\nDisallow: /api/\n").join("\n")+"\nSitemap: "+SITE_ORIGIN+"/sitemap.xml\n";

