import React,{useEffect,useState} from "react";
import {catalogItem,eventCities,eventCategories,timeFilters,filterCatalog,cityLabel,type CatalogItem,type TimeFilter} from "../shared/city-events";
import {allEventsPath,isMetroCatalogCity} from "../shared/metro-event-news";
import {eventImage} from "../shared/event-image";
import {eventPhotos} from "../shared/event-photos";
import {isAIImage} from "../shared/story-image";
import type {ImageAsset} from "../shared/schema";
function CatalogPhoto({image}:{image:ImageAsset}){
 const [broken,setBroken]=useState(false);
 useEffect(()=>setBroken(false),[image.url]);
 const im=broken?eventPhotos.culture:image;
 return <figure className="photo catalog-photo"><img src={im.url} alt={im.alt} loading="lazy" onError={()=>setBroken(true)}/><figcaption>{isAIImage(im)?"تصویرسازی اختصاصی؛ عکس واقعی رویداد نیست":<>عکس آرشیوی یا موضوعی · {im.creator} · <a href={im.sourceUrl} target="_blank" rel="noopener noreferrer">منبع عکس</a> · <a href={im.licenceUrl} target="_blank" rel="noopener noreferrer">{im.licence}</a> · برش نمایشی</>}</figcaption></figure>
}
const fmt=(s:string)=>new Intl.DateTimeFormat("fa-IR",{timeZone:"Etc/GMT+7",weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}).format(new Date(s));
const hour=(s:string)=>new Intl.DateTimeFormat("fa-IR",{timeZone:"Etc/GMT+7",hour:"2-digit",minute:"2-digit"}).format(new Date(s));
export default function CityEvents(){
 const [items,setItems]=useState<CatalogItem[]>([]),[city,setCity]=useState(()=>eventCities.find(([id])=>id===new URLSearchParams(location.search).get("eventCity"))?.[0]||"all" as string),[category,setCategory]=useState(()=>eventCategories.find(([id])=>id===new URLSearchParams(location.search).get("category"))?.[0]||"all" as string),[period,setPeriod]=useState<TimeFilter>(()=>timeFilters.find(([id])=>id===new URLSearchParams(location.search).get("period"))?.[0]||"tonight"),[status,setStatus]=useState("loading"),[now,setNow]=useState(()=>new Date());
 useEffect(()=>{const ctrl=new AbortController();fetch("/api/city-events",{signal:ctrl.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{setItems(catalogItem.array().parse((d as {events: unknown}).events).filter(e=>isMetroCatalogCity(e.city)));setStatus("ready")}).catch(e=>{if(e.name!=="AbortError")setStatus("error")});return()=>ctrl.abort()},[]);
 useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),60000);return()=>clearInterval(timer)},[]);
 const results=filterCatalog(items,city,category,period,now);
 const iranian=filterCatalog(items,city,"persian","all",now).length;
 return <section className="city-events-page" aria-label="راهنمای رویدادهای مترو ونکوور">
  <div className="events-hero"><span className="events-kicker">PARSI VANCOUVER / CITY GUIDE</span><h1>امشب کجا بریم؟</h1><p>کنسرت‌ها، جشن‌های ایرانی، کلاب‌ها و برنامه‌های شهری مترو ونکوور را پیدا کنید.</p>
    <div className="event-controls"><label>شهر یا منطقه<select value={city} onChange={e=>setCity(e.target.value)}>{eventCities.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label>
    <label>نوع برنامه<select value={category} onChange={e=>setCategory(e.target.value)}>{eventCategories.map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label></div>
    <div className="event-time-tabs" aria-label="زمان برگزاری">{timeFilters.map(([id,label])=><button key={id} aria-pressed={period===id} onClick={()=>setPeriod(id)}>{label}</button>)}</div>
  </div>
  <a className="section-more" href={allEventsPath}>رویدادهای شهرهای دیگر کانادا ←</a>
  <button className="persian-event-feature" onClick={()=>{setCategory("persian");setPeriod("all")}}><span><strong>رویدادهای ایرانی و فارسی‌زبان</strong><small>جشن‌ها، موسیقی، تئاتر و دورهمی‌های ایرانی {status==="ready"?" · "+iranian.toLocaleString("fa-IR")+" برنامه پیش رو":""}</small></span><span aria-hidden="true">←</span></button>
  <div className="event-result-heading"><h2>{timeFilters.find(([id])=>id===period)?.[1]} · {cityLabel(city)}</h2>{status==="ready"&&<span>{results.length.toLocaleString("fa-IR")} برنامه</span>}</div>
  {status==="loading"?<p role="status">در حال دریافت برنامه‌ها…</p>:status==="error"?<p role="alert">دریافت فهرست ممکن نشد. لطفاً صفحه را دوباره باز کنید.</p>:!results.length?<div className="events-empty"><h3>هنوز برنامه تأییدشده‌ای برای این انتخاب نداریم.</h3><p>این به معنی نبود رویداد نیست. شهر یا زمان دیگری را انتخاب کنید.</p><button className="action" onClick={()=>{setPeriod("all");setCity("all");setCategory("all")}}>همه برنامه‌های پیش رو</button></div>:<div className="catalog-grid">{results.map(e=><article className="catalog-event" key={e.id}>
   <CatalogPhoto image={eventImage(e)}/>
   <div className="catalog-meta"><span>{eventCategories.find(([id])=>id===e.category)?.[1]||"رویداد"}</span>{e.persian&&<span className="persian-label">ایرانی / فارسی‌زبان</span>}</div>
   <h3>{e.title}</h3><p className="event-schedule">{fmt(e.slots[0].start)}{e.slots[0].end?" تا "+hour(e.slots[0].end):""}{e.slots.length>1?" · "+(e.slots.length-1).toLocaleString("fa-IR")+" نوبت دیگر":""}</p>
   <p>{cityLabel(e.city)}{e.area==="downtown"?" · داون‌تاون":""} · <bdi>{e.venue}</bdi></p><p className="event-address" dir="ltr">{e.address}</p><p>{e.description}</p>
   <div className="event-price">{e.price}</div>{e.age&&<small>{e.age}</small>}
   <a className="event-source-link" href={e.sourceUrl} target="_blank" rel="noopener noreferrer">جزئیات و بلیت در منبع اصلی ↗</a>
  </article>)}</div>}
  <p className="event-disclaimer">ساعت‌ها به وقت مترو ونکوور هستند. قیمت، ظرفیت و تغییر زمان را پیش از مراجعه در سایت برگزارکننده بررسی کنید. فهرست همه رویدادهای شهر نیست.</p>
 </section>
}

