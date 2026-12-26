import {siteMenuGroups,type MenuItem} from "../shared/site-menu";
import {localDirectoryPath,localDirectoryTitle,localDirectoryIntro,localTopics,localCityPath,localCityTitle,localCityTopicPath,localTopicPath,localTopicTitle,localCityForState} from "../shared/local-directory-navigation";
import {cityServicesPath,cityServicesTitle,cityServicesIntro,isServiceCity,serviceCityPath,serviceCityTitle,serviceCityForState,showCityServicesDirectory,serviceTopics,serviceGroups,serviceArticlePath,serviceArticleTitle} from "../shared/city-services-navigation";
import {isAddedRegion,isAddedCity,addedGuidePath,addedGuideTitle} from "../shared/expanded-regions";
import {expandedIndexForState} from "../shared/expanded-city-index";
import {menuRegions,topTopics} from "../shared/newsroom-home";
import {edmontonGuidePath,edmontonGuideTitle,edmontonGuideIntro,edmontonGuideGroups,showEdmontonGuides} from "../shared/edmonton-guides";
import {calgaryGuidePath,calgaryGuideTitle,calgaryGuideIntro,calgaryGuideGroups,showCalgaryGuides} from "../shared/calgary-guides";
import {ottawaGuidePath,ottawaGuideTitle,ottawaGuideIntro,ottawaGuideGroups,showOttawaGuides} from "../shared/ottawa-guides";
import {showQuebecGuideLinks,quebecGuideLinks} from "../shared/quebec-navigation";
import {montrealGuidePath,montrealGuideTitle,montrealGuideIntro,montrealGuideGroups,showMontrealGuides} from "../shared/montreal-guides";
import {torontoGuidePath,torontoGuideTitle,torontoGuideIntro,torontoGuideGroups,showTorontoGuides} from "../shared/toronto-guides";
import {vancouverGuidePath,vancouverGuideTitle,vancouverGuideIntro,vancouverGuideGroups,showVancouverGuides} from "../shared/vancouver-guides";
import {organizedGuideGroups} from "../shared/provincial-guides";
import {economyGuideGroups,economyGuideTitle,economyGuideIntro,showEconomyGuides} from "../shared/economy-guides";
import {guideNavigation,isGuideTopic} from "../shared/guide-navigation";
import {lifeGuideGroups,lifeGuideTitle,lifeGuideIntro,showLifeGuides} from "../shared/life-guides";
import {immigrationGuideGroups,immigrationGuideTitle,immigrationGuideIntro,showImmigrationGuides} from "../shared/immigration-guides";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/vazirmatn";
import "./style.css";
import CityEvents from "./CityEvents";
import DatePair from "./DatePair";
import {browseRegion,browsePath,provinceOptions,browseMatches,browseState,type BrowseState} from "../shared/browse";
import {catalogItem,type CatalogItem} from "../shared/city-events";
import {showsMetroEvents,metroEventCards,metroEventPath,eventDatePair,eventPlace,eventType,eventRegionTitle,isRegionalEventCity,regionalEventsPath,type MetroEventCard} from "../shared/metro-event-news";
import {eventImage} from "../shared/event-image";
import {articlePath,INSTAGRAM_URL,INSTAGRAM_HANDLE} from "../shared/site-pages";
import { InfoPage, InfoLinks, infoPagePath } from "./InfoPage";
import {
  dateLabels,
  calendarRangePair,
  localDay,
  occurrenceStatus,
  TZ,
  validDay,
} from "../shared/date";
import {
  editionSchema,
  type Article,
  type Edition,
  type EventItem,
  type ImageAsset,
} from "../shared/schema";
import { regions as cities, validRegion as validCity, matchesRegion, articlePlace, regionLabel, regionParent } from "../shared/regions";
import { isFallbackImage } from "../shared/news-image";
import { isAIImage } from "../shared/story-image";
import { mergeNews } from "../shared/feed";
import { topics as tabs, validTopic, matchesTopic, type Topic } from "../shared/topics";

const faNum = (n: number) => n.toLocaleString("fa-IR");
const layouts = [["editorial", "روزنامه مدرن"], ["magazine", "مجله شهری"], ["briefing", "نبض خبر"]] as const;
const getLayout = () => {
  const value = new URLSearchParams(location.search).get("layout");
  return layouts.find(([id]) => id === value)?.[0] || "";
};
const pageQuery = (values: Record<string, string>) => {
  const q = new URLSearchParams(values);
  const layout = getLayout();
  if (layout) q.set("layout", layout);
  return "?" + q.toString();
};
document.body.dataset.layout = getLayout() || "magazine";
function Photo({ image, hero = false, showCredits = false }: { image: ImageAsset; hero?: boolean; showCredits?: boolean }) {
  const [broken, setBroken] = useState(false);
  useEffect(() => setBroken(false), [image.url]);
  if (isFallbackImage(image) || broken) return (
    <figure className={hero ? "photo hero-photo news-illustration" : "photo news-illustration"}>
      <div className="news-illustration-art" role="img" aria-label="طرح گرافیکی پارسی ونکوور؛ تصویر واقعی خبر نیست">
        <img className="illustration-logo" src="/parsi-logo.webp" alt="" /><strong>پارسی ونکوور</strong><small dir="ltr">parsivancouver.com</small>
      </div>
      {showCredits && <figcaption>طرح گرافیکی؛ تصویر واقعی خبر نیست</figcaption>}
    </figure>
  );
  return (
    <figure className={hero ? "photo hero-photo" : "photo"}>
      <img src={image.url} alt={image.alt} loading={hero ? "eager" : "lazy"} onError={() => setBroken(true)} />
      {showCredits && (isAIImage(image) ? <figcaption>تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست.</figcaption> : <figcaption>
        {image.related && <>عکس مرتبط؛ تصویر مستند خبر نیست · </>}
        عکس: {image.creator} ·{" "}
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
          منبع عکس
        </a>{" "}
        ·{" "}
        <a href={image.licenceUrl} target="_blank" rel="noopener noreferrer">
          {image.licence}
        </a>
        {image.changes && ` · ${image.changes}`}
      </figcaption>)}
    </figure>
  );
}
function Meta({ a }: { a: Article }) {
  return (
    <div className="meta">
      <span>{a.category} · {articlePlace(a)}</span>
      <time dateTime={a.publishedAt}>
        <DatePair value={dateLabels(localDay(new Date(a.publishedAt)))}/>
      </time>
    </div>
  );
}
function Story({
  a,
  lead = false,
  compact = false,
  onOpen,
}: {
  a: Article;
  lead?: boolean;
  compact?: boolean;
  onOpen: () => void;
}) {
  return (
    <article
      className={`story ${lead ? "lead" : ""} ${compact ? "compact" : ""}`}
    >
      <Photo image={a.image} hero={lead} />
      <div className="story-copy">
        {lead && <span className="pill">در کانون توجه</span>}
        <Meta a={a} />
        <h2>
          <a
            href={articlePath(a.id)}
          >
            {a.headline}
          </a>
        </h2>
        {!compact && <p>{a.intro}</p>}
        <span className="source">{a.sourceName}</span>
        {a.olderReason && <small className="older">{a.olderReason}</small>}
      </div>
    </article>
  );
}
function MetroEventStory({e}:{e:MetroEventCard}) {return <article className="story metro-event-story"><Photo image={eventImage(e)} showCredits/><div className="story-copy"><div className="meta"><span>رویداد · {eventType(e)}</span><time dateTime={e.slots[0].start}><DatePair gregorianOnly value={eventDatePair(e.slots[0].start,e.city)}/></time></div><h2><a href={metroEventPath(e.id)}>{e.title}</a></h2><p>{e.description}</p><span className="source">{eventPlace(e)}{e.price?" · "+e.price:""}</span></div></article>;}
function EventCard({ e, onOpen }: { e: EventItem; onOpen: () => void }) {
  const status = occurrenceStatus(e.occurrences);
  return (
    <article className="event-card">
      <Photo image={e.image} />
      <div className="event-copy">
        <span className={`badge ${status}`}>
          {
            {
              upcoming: "پیش رو",
              ongoing: "در حال برگزاری",
              finished: "پایان‌یافته",
            }[status]
          }
        </span>
        <h3>
          <a
            href={pageQuery({ event: e.id, date: e.id.slice(0, 10) })}
            onClick={(x) => {
              x.preventDefault();
              onOpen();
            }}
          >
            {e.title}
          </a>
        </h3>
        <p><DatePair gregorianOnly value={calendarRangePair(e.occurrences[0].start,e.occurrences[0].end,{timeZone:TZ,day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"})}/>{e.occurrences.length>1?" · "+(e.occurrences.length-1).toLocaleString("fa-IR")+" نوبت دیگر":""}</p>
        <p>{e.venue}</p>
        <small>{e.priceLabel}</small>
      </div>
    </article>
  );
}
function DrawerItem({item}:{item:MenuItem}){
 return item.children?<details className="drawer-branch" data-region={item.region}><summary><span>{item.label}</span><span className="drawer-chevron" aria-hidden="true"/></summary><div className="drawer-children">{item.children.map(child=><DrawerItem key={child.path||child.label} item={child}/>)}</div></details>:<a className={item.className} href={item.path}>{item.label}</a>;
}
function SiteMenu({legacy=false}:{legacy?:boolean}){
 return <details className="site-menu"><summary aria-label="منوی سایت">☰</summary><button type="button" className="drawer-backdrop" data-menu-close="" aria-label="بستن منو" tabIndex={-1}/><div className="menu-panel" role="dialog" aria-modal="true" aria-label="منوی سایت"><div className="drawer-heading"><strong>منوی پارسی ونکوور</strong><button type="button" data-menu-close="" className="drawer-close" aria-label="بستن منو">×</button></div><nav aria-label="ناوبری سایت">{siteMenuGroups({topics:topTopics,regions:[]},legacy).map((group,i)=><div className="drawer-group" key={group.title||i}>{group.title&&<div className="menu-group-label">{group.title}</div>}{group.items.map(item=><DrawerItem item={item} key={item.path||item.label}/>)}</div>)}</nav></div></details>;
}
function SiteHeader({searchState=browseState(new URL(location.href))}:{searchState?:BrowseState}={}) { const s={...searchState,topic:searchState.topic==="events"?"all" as const:searchState.topic}; return (      <header>
        <div className="masthead">
          <a href={getLayout() ? pageQuery({}) : "/"} className="brand" aria-label="پارسی ونکوور، صفحهٔ اصلی">
            <img className="brand-logo" src="/parsi-logo.webp" alt="Parsi" width="188" height="98" />
            <span className="brand-wordmark"><span className="brand-persian" dir="rtl">پارسی <span className="brand-accent">ونکوور</span></span><small lang="en" dir="ltr"><span className="brand-accent">P</span>arsivancouver.com</small></span>
          </a>
          <span className="tagline">رسانه فارسی‌زبانان ونکوور</span>
          <span className="city">
            کانادا<small>اخبار و زندگی شهری</small>
          </span>
        </div>
        <div className="header-actions"><SiteMenu legacy={searchState.topic==="events"}/><details className="site-search"><summary aria-label="جست‌وجوی اخبار"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/></svg></summary><div className="header-search-panel"><form className="news-search" method="get" action="/" role="search"><input type="hidden" name="city" value={s.city}/>{s.topic!=="all"&&<input type="hidden" name="topic" value={s.topic}/>}{s.day&&<input type="hidden" name="date" value={s.day}/>}{s.layout&&<input type="hidden" name="layout" value={s.layout}/>}<label className="visually-hidden" htmlFor="news-search">جست‌وجوی اخبار</label><input id="news-search" name="q" type="search" maxLength={160} placeholder="جست‌وجوی اخبار…" defaultValue={s.q}/><button type="submit">جست‌وجو</button>{s.q&&<a className="search-clear" href={browsePath({...s,q:"",page:1})}>پاک کردن</a>}</form></div></details></div>
      </header>); }
function SiteFooter() { return (      <footer className="site-footer">
        <div className="brand footer-brand"><span className="brand-wordmark">پارسی ونکوور<small dir="ltr">parsivancouver.com</small></span></div>
        <InfoLinks className="footer-info-links" />
        <a className="footer-instagram" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="صفحه اینستاگرام پارسی ونکوور (در زبانه جدید)"><svg className="footer-instagram-icon" aria-hidden="true" focusable="false" width="26" height="26" viewBox="0 0 48 48" fill="none" stroke="#404244" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="5" width="38" height="38" rx="10"/><circle cx="24" cy="24" r="9"/><circle cx="35" cy="13" r="2.3" fill="#404244" stroke="none"/></svg><span><strong>پارسی ونکوور در اینستاگرام</strong><small dir="ltr">{INSTAGRAM_HANDLE}</small></span></a>
        <p>گزارش‌های فارسی بر پایهٔ منابع خبری، با کمک هوش مصنوعی.</p>
        <p>
          «عکس مرتبط» تصویر مستند خبر یا رویداد نیست. تاریخ و ساعت رویدادها به وقت محلی شهر برگزاری است.
        </p>
      </footer>); }
function SiteInfo() { return <><a className="skip" href="#content">رفتن به محتوا</a><SiteHeader/><main><InfoPage page={infoPagePath()!}/></main><SiteFooter/></>; }
const initialNews=(()=>{try{const node=document.getElementById("initial-news");if(!node?.textContent)return null;const data=JSON.parse(node.textContent);return {...data,editions:editionSchema.array().parse(data.editions),catalog:catalogItem.array().parse(data.catalog||[])} as {day:string;editions:Edition[];dates:string[];latest:string|null;status:string;catalog:CatalogItem[]};}catch{return null;}})();
function VancouverGuides(){
 return <section id="vancouver-guides" className="newsroom-section immigration-guides" aria-labelledby="vancouver-guide-title"><div className="section-title"><h2 id="vancouver-guide-title"><a className="guide-index-heading" href={vancouverGuidePath}>{vancouverGuideTitle}</a></h2><a className="section-more" href={vancouverGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{vancouverGuideIntro}</p><div className="guide-groups">{vancouverGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function TorontoGuides(){
 return <section id="toronto-guides" className="newsroom-section immigration-guides" aria-labelledby="toronto-guide-title"><div className="section-title"><h2 id="toronto-guide-title"><a className="guide-index-heading" href={torontoGuidePath}>{torontoGuideTitle}</a></h2><a className="section-more" href={torontoGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{torontoGuideIntro}</p><div className="guide-groups">{torontoGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function MontrealGuides(){
 return <section id="montreal-guides" className="newsroom-section immigration-guides" aria-labelledby="montreal-guide-title"><div className="section-title"><h2 id="montreal-guide-title"><a className="guide-index-heading" href={montrealGuidePath}>{montrealGuideTitle}</a></h2><a className="section-more" href={montrealGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{montrealGuideIntro}</p><div className="guide-groups">{montrealGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function OttawaGuides(){
 return <section id="ottawa-guides" className="newsroom-section immigration-guides" aria-labelledby="ottawa-guide-title"><div className="section-title"><h2 id="ottawa-guide-title"><a className="guide-index-heading" href={ottawaGuidePath}>{ottawaGuideTitle}</a></h2><a className="section-more" href={ottawaGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{ottawaGuideIntro}</p><div className="guide-groups">{ottawaGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function CalgaryGuides(){
 return <section id="calgary-guides" className="newsroom-section immigration-guides" aria-labelledby="calgary-guide-title"><div className="section-title"><h2 id="calgary-guide-title"><a className="guide-index-heading" href={calgaryGuidePath}>{calgaryGuideTitle}</a></h2><a className="section-more" href={calgaryGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{calgaryGuideIntro}</p><div className="guide-groups">{calgaryGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function EdmontonGuides(){
 return <section id="edmonton-guides" className="newsroom-section immigration-guides" aria-labelledby="edmonton-guide-title"><div className="section-title"><h2 id="edmonton-guide-title"><a className="guide-index-heading" href={edmontonGuidePath}>{edmontonGuideTitle}</a></h2><a className="section-more" href={edmontonGuidePath}>مشاهده همه ←</a></div><p className="guide-intro">{edmontonGuideIntro}</p><div className="guide-groups">{edmontonGuideGroups.map(group=><section key={group.title} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function ExpandedCityGuides({state}:{state:BrowseState}){
 const c=expandedIndexForState(state);
 if(!c)return null;
 return <section id={c.city+"-guides"} className="newsroom-section immigration-guides" aria-labelledby={c.city+"-guide-title"}><div className="section-title"><h2 id={c.city+"-guide-title"}><a className="guide-index-heading" href={c.path}>{c.title}</a></h2><a className="section-more" href={c.path}>مشاهده همه ←</a></div><p className="guide-intro">{c.intro}</p><div className="guide-groups"><section className="guide-group"><ul>{c.guides.map(g=><li key={g.id}><div><a className="guide-title-link" href={g.articlePath}>{g.title}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section></div></section>;
}
function LocalDirectorySections({state}:{state:BrowseState}){
 const city=localCityForState(state);
 if(!city&&!(state.topic==="life"&&state.city==="all"&&!state.day&&!state.q&&state.page===1))return null;
 const path=city?localCityPath(city):localDirectoryPath,title=city?localCityTitle(city):localDirectoryTitle;
 return <section className="newsroom-section immigration-guides local-directory"><div className="section-title"><h2><a className="guide-index-heading" href={path}>{title}</a></h2><a className="section-more" href={path}>مشاهده همه ←</a></div>{!city&&<p className="guide-intro">{localDirectoryIntro}</p>}<div className="guide-groups"><section className="guide-group local-topic-list"><ul>{localTopics.map(([topic,label])=><li key={topic}><div><a className="guide-title-link" href={city?localCityTopicPath(city,topic):localTopicPath(topic)}>{label}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section></div></section>;
}
function CityServicesSections({state}:{state:BrowseState}){
 const city=serviceCityForState(state);
 if(city)return <section id={"city-services-"+city} className="newsroom-section immigration-guides city-services-collection"><div className="section-title"><h2><a className="guide-index-heading" href={serviceCityPath(city)}>{serviceCityTitle(city)}</a></h2><a className="section-more" href={serviceCityPath(city)}>مشاهده همه ←</a></div><div className="guide-groups"><section className="guide-group"><ul>{serviceTopics.map(([topic])=><li key={topic}><div><a className="guide-title-link" href={serviceArticlePath(city,topic)}>{serviceArticleTitle(city,topic)}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section></div></section>;
 if(!showCityServicesDirectory(state))return null;
 return <section id="city-services-directory" className="newsroom-section immigration-guides city-services-directory"><div className="section-title"><h2><a className="guide-index-heading" href={cityServicesPath}>{cityServicesTitle}</a></h2><a className="section-more" href={cityServicesPath}>مشاهده همه ←</a></div><p className="guide-intro">{cityServicesIntro}</p><div className="guide-groups">{serviceGroups(menuRegions).map(g=><section key={g.province} className="guide-group"><h3>{regionLabel(g.province)}</h3><ul>{g.cities.map(c=><li key={c}><div><a className="guide-title-link" href={serviceCityPath(c)}>{regionLabel(c)}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function QuebecGuideLinks(){
 return <section className="newsroom-section immigration-guides" aria-labelledby="quebec-guide-links-title"><div className="section-title"><h2 id="quebec-guide-links-title">راهنماهای کبک</h2></div><div className="guide-groups"><section className="guide-group"><ul>{quebecGuideLinks.map(g=><li key={g.path}><div><a className="guide-title-link" href={g.path}>{g.label}</a></div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section></div></section>;
}
function ImmigrationGuides() {
  return <section id="immigration-guides" className="newsroom-section immigration-guides" aria-labelledby="immigration-guide-title"><div className="section-title"><h2 id="immigration-guide-title"><a className="guide-index-heading" href={guideNavigation.immigration.path}>{immigrationGuideTitle}</a></h2><a className="section-more" href={guideNavigation.immigration.path}>مشاهده همه ←</a></div><p className="guide-intro">{immigrationGuideIntro}</p><div className="guide-groups">{organizedGuideGroups("immigration",immigrationGuideGroups).map(group=><section key={group.title} id={group.title==="کبک"?"quebec":undefined} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a>{guide.note&&<small>{guide.note}</small>}</div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function LifeGuides() {
  return <section id="life-guides" className="newsroom-section immigration-guides" aria-labelledby="life-guide-title"><div className="section-title"><h2 id="life-guide-title"><a className="guide-index-heading" href={guideNavigation.life.path}>{lifeGuideTitle}</a></h2><a className="section-more" href={guideNavigation.life.path}>مشاهده همه ←</a></div><p className="guide-intro">{lifeGuideIntro}</p><div className="guide-groups">{organizedGuideGroups("life",lifeGuideGroups).map(group=><section key={group.title} id={group.title==="کبک"?"quebec":undefined} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a>{guide.note&&<small>{guide.note}</small>}</div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div></section>;
}
function EconomyGuides() {
  return <section id="economy-guides" className="newsroom-section immigration-guides" aria-labelledby="economy-guide-title"><div className="section-title"><h2 id="economy-guide-title"><a className="guide-index-heading" href={guideNavigation.economy.path}>{economyGuideTitle}</a></h2><a className="section-more" href={guideNavigation.economy.path}>مشاهده همه ←</a></div><p className="guide-intro">{economyGuideIntro}</p>{economyGuideGroups.length?<div className="guide-groups">{organizedGuideGroups("economy",economyGuideGroups).map(group=><section key={group.title} id={group.title==="کبک"?"quebec":undefined} className="guide-group"><h3>{group.title}</h3><ul>{group.guides.map(guide=><li key={guide.id}><div><a className="guide-title-link" href={guide.articlePath}>{guide.title}</a>{guide.note&&<small>{guide.note}</small>}</div><span className="guide-arrow" aria-hidden="true">←</span></li>)}</ul></section>)}</div>:<p className="guide-intro">مقالات راهنما به‌زودی به این بخش اضافه می‌شوند.</p>}</section>;
}
function App() {
  const [day, setDay] = useState(() => {
      const q = new URLSearchParams(location.search).get("date");
      return q && validDay(q) ? q : "";
    }),
    [tab, setTab] = useState<Topic>(() => validTopic(new URLSearchParams(location.search).get("topic"))),
    [city, setCity] = useState(() => {const q=new URLSearchParams(location.search);return browseRegion(q.get("city")||(q.get("topic")==="events"||q.has("event")?"vancouver":null),q.get("date")||"");}),
    [edition, setEdition] = useState<Edition | null>(initialNews?.editions[0]||null),
    [feed, setFeed] = useState<Edition[]>(initialNews?.editions||[]),
    [dates, setDates] = useState<string[]>(initialNews?.dates||[]),
    [latest, setLatest] = useState<string | null>(initialNews?.latest||null),
    [status, setStatus] = useState(initialNews?.status||"loading"),
    [catalog,setCatalog]=useState<CatalogItem[]>(initialNews?.catalog||[]),
    [catalogNow,setCatalogNow]=useState(()=>new Date()),
    [detail, setDetail] = useState<{
      type: "article" | "event";
      id: string;
    } | null>(null);
  useEffect(() => {
    const f = () => {
      const q = new URLSearchParams(location.search);
      setTab(validTopic(q.get("topic")));
      setCity(browseRegion(q.get("city")||(q.get("topic")==="events"||q.has("event")?"vancouver":null),q.get("date")||""));
      const requested = q.get("date");
      setDay(requested && validDay(requested) ? requested : "");
      const a = q.get("article"),
        e = q.get("event");
      setDetail(
        a ? { type: "article", id: a } : e ? { type: "event", id: e } : null,
      );
    };
    window.addEventListener("popstate", f);
    f();
    return () => window.removeEventListener("popstate", f);
  }, []);
  useEffect(() => {
    const c = new AbortController();
    if(initialNews?.day!==day){setStatus("loading");setEdition(null);setFeed([]);}
    fetch(day ? `/api/editions/${day}` : "/api/feed", { signal: c.signal })
      .then(async (r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d: any) => {
        setDates(d.dates);
        setLatest(d.latest);
        const editions = day ? (d.edition ? [editionSchema.parse(d.edition)] : []) : (d.editions || []).map((x: unknown) => editionSchema.parse(x));
        setFeed(editions);
        setEdition(editions[0] || null);
        setStatus(d.status);
      })
      .catch((e) => {
        if (e.name !== "AbortError" && initialNews?.day!==day) setStatus("error");
      });
    return () => c.abort();
  }, [day]);
  const showCatalog=showsMetroEvents(city,tab,day);
  useEffect(()=>{if(!showCatalog)return;const ctrl=new AbortController();fetch("/api/city-events",{signal:ctrl.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{const raw=(d as {events:unknown[]}).events;setCatalog(raw.flatMap(x=>{const v=catalogItem.safeParse(x);return v.success?[v.data]:[]}));setCatalogNow(new Date());}).catch(()=>{});const timer=setInterval(()=>setCatalogNow(new Date()),60000);return()=>{ctrl.abort();clearInterval(timer)}},[showCatalog]);
  function filterQuery(d: string, t: Topic = tab, c = city) {
    return { ...(d ? {date:d} : {}), ...(t !== "all" ? {topic:t} : {}), city:c };
  }
  function changeFilter(t: Topic, c = city) {
    const selectedCity = t === "events" ? "all" : c;
    setTab(t); setCity(selectedCity); setDetail(null);
    history.replaceState({}, "", pageQuery(filterQuery(day,t,selectedCity)));
  }
  function choose(d: string) {
    setDay(d);
    setDetail(null);
    history.pushState({}, "", pageQuery(filterQuery(d)));
  }
  function open(type: "article" | "event", id: string) {
    setDetail({ type, id });
    history.pushState({}, "", pageQuery({ ...filterQuery(id.slice(0, 10)), [type]: id }));
    window.scrollTo(0, 0);
  }
  const a =
      detail?.type === "article"
        ? feed.flatMap((d) => d.articles).find((a) => a.id === detail.id)
        : null,
    e =
      detail?.type === "event"
        ? feed.flatMap((d) => d.events).find((e) => e.id === detail.id)
        : null;
  const news = mergeNews(feed).filter((a) => browseMatches(a, city) && matchesTopic(a, tab));
  const metroEvents=metroEventCards(catalog,city,tab,day,catalogNow);
  const events = feed.flatMap(d=>d.events).filter((e,i,all)=>all.findIndex(x=>x.id===e.id)===i && (day || occurrenceStatus(e.occurrences)!=="finished"));
  return (
    <>
      <a className="skip" href="#content">
        رفتن به خبرها
      </a>
      <SiteHeader searchState={{...browseState(new URL(location.href)),city,topic:tab,day}} />
      {getLayout() && <aside className="layout-preview" aria-label="انتخاب پیش‌نمایش طراحی">
        <span>پیش‌نمایش طراحی سایت</span>
        {layouts.map(([id, label]) => <a key={id} href={"?layout=" + id + "&date=" + day} aria-current={getLayout() === id ? "page" : undefined}>{label}</a>)}
        <a href={day ? "?date=" + day : "/"}>نسخه اصلی</a>
      </aside>}
      <main>
        <div className="browse-controls"><div className="region-switch" aria-label="انتخاب منطقه"><a href="/?city=vancouver" aria-current={city==="vancouver"?"page":undefined}>مترو ونکوور</a><details className="region-dropdown" data-active={city!=="vancouver"?"true":undefined}><summary>کل کانادا <span aria-hidden="true">▾</span></summary><div className="region-menu">{provinceOptions.filter(([id])=>id!=="vancouver"&&(id==="all"||isAddedRegion(id)||id==="quebec"||id==="montreal"||id==="ottawa"||id==="ontario"||id==="calgary"||id==="edmonton"||id==="alberta"||mergeNews(feed).some(a=>matchesRegion(a,id)))).map(([id,label])=><a key={id} className={regionParent(id)?"region-child":undefined} aria-current={city===id?"page":undefined} href={browsePath({...browseState(new URL(location.href)),city:id,page:1})}>{label}</a>)}</div></details></div></div>
        <nav className={tab==="events"?undefined:"newsroom-nav"} aria-label="بخش‌های خبری"><div role="tablist" className="ssr-topics">{tabs.filter(([id])=>id!=="all").map(([id,label])=>{
          const parent=<a id={`tab-${id}`} href={id==="events"?(isRegionalEventCity(city)?regionalEventsPath(city):"/?topic=events"):browsePath({topic:id,city})} aria-current={tab===id?"page":undefined}>{label}</a>;
          return isGuideTopic(id)&&tab!=="events"?<div key={id} className="guide-nav-group">{parent}<details className="guide-nav-dropdown" name="guide-navigation"><summary aria-label={"زیرمنوی "+label}><span aria-hidden="true">▾</span></summary><div className="guide-nav-panel"><a href={guideNavigation[id].path}>{guideNavigation[id].label}</a>{id==="life"&&<><a href={cityServicesPath}>{cityServicesTitle}</a><a href={localDirectoryPath}>{localDirectoryTitle}</a><a href={localTopicPath("cost-of-living")}>{localTopicTitle("cost-of-living")}</a></>}{id==="economy"&&<><a href={localTopicPath("jobs")}>{localTopicTitle("jobs")}</a><a href={localTopicPath("cost-of-living")}>{localTopicTitle("cost-of-living")}</a><a href={localTopicPath("deals")}>{localTopicTitle("deals")}</a></>}</div></details></div>:<React.Fragment key={id}>{parent}</React.Fragment>;
        })}</div></nav>
        <div
          id="content"
          role="tabpanel"
          aria-label="مطالب و رویدادها"
          aria-live="polite"
        >
          {tab === "events" && !detail ? <CityEvents /> : status === "loading" && !metroEvents.length ? (
            <div className="empty">
              <span className="spinner" />
              <h1>در حال دریافت نسخه…</h1>
            </div>
          ) : status === "error" && !metroEvents.length ? (
            <div className="empty">
              <h1>دریافت خبرها ممکن نشد</h1>
              <p>لطفاً کمی بعد دوباره تلاش کنید.</p>
              <button className="action" onClick={() => location.reload()}>
                تلاش دوباره
              </button>
            </div>
          ) : !edition && !metroEvents.length ? (
            <div className="empty">
              <span className="eyebrow">پارسی ونکوور / {day ? dateLabels(day).gregorian : "آخرین مطالب"}</span>
              <h1>
                {!day || day === localDay()
                  ? "نسخهٔ امروز هنوز منتشر نشده است"
                  : "برای این روز نسخه‌ای ثبت نشده است"}
              </h1>
              <p>
                {status === "running"
                  ? "خبرها در حال بررسی و آماده‌سازی هستند."
                  : status === "failed"
                    ? "به‌روزرسانی این روز کامل نشد. نسخه‌های منتشرشده همچنان در دسترس‌اند."
                    : !day || day === localDay()
                      ? "پس از تکمیل بررسی منابع، خبرها و رویدادهای تأییدشده اینجا نمایش داده می‌شوند."
                      : "برای خواندن خبرها، یکی از روزهای دارای نسخه را انتخاب کنید."}
              </p>
              {latest && (
                <button className="action" onClick={() => choose(latest!)}>
                  خواندن آخرین نسخهٔ منتشرشده
                </button>
              )}
              <div className="empty-rule" />
            </div>
          ) : detail ? (
            a ? (
              <article className="reader">
                <button className="back" onClick={() => choose(day)}>
                  بازگشت به خبرها ←
                </button>
                <Meta a={a} />
                <h1>{a.headline}</h1>
                <p className="intro">{a.intro}</p>
                <Photo image={a.image} hero showCredits />
                <div className="article-body">
                  {a.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {a.olderReason && <p className="notice">{a.olderReason}</p>}
                <footer className="article-source">
                  منبع: {a.sourceUrl ? <a href={a.sourceUrl} target="_blank" rel="noopener noreferrer">{a.sourceName} — متن اصلی</a> : a.sourceName}{a.sourceAuthor&&<><br/>نویسنده منبع: {a.sourceAuthor}</>}{a.primarySourceUrl&&a.primarySourceName&&<><br/>منبع اصلی تأیید: <a href={a.primarySourceUrl} target="_blank" rel="noopener noreferrer">{a.primarySourceName}</a></>}
                  <br />
                  انتشار اصلی:{" "}
                  <DatePair value={dateLabels(localDay(new Date(a.publishedAt)))}/>
                  <br />
                  گزارش فارسی پارسی ونکوور بر پایهٔ اطلاعات منبع، با کمک هوش مصنوعی.
                </footer>
              </article>
            ) : e ? (
              <article className="reader">
                <button className="back" onClick={() => choose(day)}>
                  بازگشت به رویدادها ←
                </button>
                <h1>{e.title}</h1>
                <Photo image={e.image} showCredits />
                <p className="intro">{e.description}</p>
                <p>
                  {e.venue} · {e.address}
                </p>
                <p>{e.priceLabel}</p>
                <h2>نوبت‌های برگزاری</h2>
                <ul className="occurrences">
                  {e.occurrences.map((o) => (
                    <li key={o.start}>
                      <DatePair gregorianOnly value={calendarRangePair(o.start,o.end,{timeZone:TZ,weekday:"long",day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"},{timeZone:TZ,day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"})}/>
                    </li>
                  ))}
                </ul>
                <a
                  className="action"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={e.bookingUrl}
                >
                  اطلاعات و رزرو در سایت برگزارکننده ↗
                </a>
                <p className="source">{e.sourceName}</p>
              </article>
            ) : (
              <div className="empty">
                <h1>این مطلب در نسخهٔ انتخاب‌شده وجود ندارد</h1>
                <button onClick={() => choose(day)}>بازگشت</button>
              </div>
            )
          ) : (
            <>
              <div className="section-head">
                <div>
                  <span className="eyebrow">
                    {tab === "events" ? "رویدادهای ونکوور" : city === "all" ? "مجله پارسی ونکوور" : regionLabel(city)}
                  </span>
                  <h1>{tab==="immigration"?"اخبار مهاجرت":tabs.find(([key]) => key === tab)?.[1] || "آخرین مطالب"}</h1>
                </div>
              </div>
              {tab !== "events" && !news.length && !metroEvents.length && <div className="empty"><h2>در این بخش هنوز خبری منتشر نشده است</h2><p>خبرهای مرتبط پس از تأیید در اینجا نمایش داده می‌شوند.</p></div>}
              {tab === "all" && ["all","bc","vancouver"].includes(city) && <button className="events-home-link" onClick={()=>{changeFilter("events");window.scrollTo(0,0)}}><span><strong>امشب کجا بریم؟</strong><small>ایونت‌های ایرانی، کنسرت‌ها و تفریحات مترو ونکوور</small></span><span aria-hidden="true">←</span></button>}
              {tab !== "events" && news.length > 0 && (
                <section className="top-stories" aria-label="خبرهای منتخب">
                  <Story
                    a={news[0]}
                    lead
                    onOpen={() => open("article", news[0].id)}
                  />
                  <div className="supporting">
                    {news.slice(1, 4).map((a) => (
                      <Story
                        key={a.id}
                        a={a}
                        compact
                        onOpen={() => open("article", a.id)}
                      />
                    ))}
                  </div>
                </section>
              )}
              {(tab === "events" || (tab === "all" && events.length > 0 && !metroEvents.length && ["all","bc","vancouver"].includes(city))) && (
                <section className="events">
                  <div className="section-title">
                    <h2>رویدادهای منتخب ونکوور</h2>
                    {tab === "all" && (
                      <button onClick={() => changeFilter("events")}>
                        همهٔ رویدادها ←
                      </button>
                    )}
                  </div>
                  {events.length ? (
                    <div className="event-grid">
                      {events.map((e) => (
                        <EventCard
                          key={e.id}
                          e={e}
                          onOpen={() => open("event", e.id)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p>
                      رویدادی با جزئیات قابل تأیید برای این نسخه انتخاب نشده
                      است.
                    </p>
                  )}
                </section>
              )}
              {tab !== "events" && (news.length > 4 || metroEvents.length>0) && (
                <section>
                  <div className="section-title">
                    <h2>{metroEvents.length?"خبرها و رویدادهای "+eventRegionTitle(city):"خبرهای بیشتر"}</h2>
                    <span>{metroEvents.length?"رویدادهای پیش رو":day ? dateLabels(day).gregorian : "به‌ترتیب زمان انتشار"}</span>
                  </div>
                  <div className="news-grid">
                    {metroEvents.map(e=><MetroEventStory key={"catalog-"+e.id} e={e}/>)}
                    {news.slice(4).map((a) => (
                      <Story
                        key={a.id}
                        a={a}
                        onOpen={() => open("article", a.id)}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
          {!detail&&showImmigrationGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<ImmigrationGuides/>}
          {!detail&&showLifeGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<LifeGuides/>}
          {!detail&&showEconomyGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<EconomyGuides/>}
          {!detail&&showVancouverGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<VancouverGuides/>}
          {!detail&&showTorontoGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<TorontoGuides/>}
          {!detail&&showQuebecGuideLinks({...browseState(new URL(location.href)),topic:tab,city,day})&&<QuebecGuideLinks/>}
          {!detail&&showMontrealGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<MontrealGuides/>}
          {!detail&&showOttawaGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<OttawaGuides/>}
          {!detail&&showCalgaryGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<CalgaryGuides/>}
          {!detail&&showEdmontonGuides({...browseState(new URL(location.href)),topic:tab,city,day})&&<EdmontonGuides/>}
          {!detail&&<ExpandedCityGuides state={{...browseState(new URL(location.href)),topic:tab,city,day}}/>}
          {!detail&&<CityServicesSections state={{...browseState(new URL(location.href)),topic:tab,city,day}}/>}
          {!detail&&<LocalDirectorySections state={{...browseState(new URL(location.href)),topic:tab,city,day}}/>}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {infoPagePath() ? <SiteInfo /> : <App />}
  </React.StrictMode>,
);

