import {calendarDatePair,dateLabels} from "../shared/date";
import {datePairHtml} from "./date-html";
import {load} from "cheerio";
// Public Canadian data, retrieved on demand, cached at the edge; no API credentials.
export const liveInfoPath="/guides/live";
export const liveInfoTitle="اطلاعات روزانه کانادا | آب‌وهوا، نرخ ارز و آمار اقتصادی";
const weatherBase="https://api.weather.gc.ca/collections/citypageweather-realtime/items";
const ratesUrl="https://www.bankofcanada.ca/valet/observations/group/FX_RATES_DAILY/json?recent=1";
const weatherSource="https://weather.gc.ca/";
const bankSource="https://www.bankofcanada.ca/rates/exchange/daily-exchange-rates/";
const cities=[
 {name:"ونکوور",en:"Vancouver",lat:49.2827,lon:-123.1207,code:"bc-74",tz:"America/Vancouver"},
 {name:"تورنتو",en:"Toronto",lat:43.6532,lon:-79.3832,code:"on-143",tz:"America/Toronto"},
 {name:"مونترال",en:"Montreal",lat:45.5019,lon:-73.5674,code:"qc-147",tz:"America/Toronto"},
 {name:"کلگری",en:"Calgary",lat:51.0447,lon:-114.0719,code:"ab-52",tz:"America/Edmonton"},
 {name:"ادمونتون",en:"Edmonton",lat:53.5461,lon:-113.4938,code:"ab-50",tz:"America/Edmonton"},
 {name:"اتاوا",en:"Ottawa",lat:45.4215,lon:-75.6972,code:"on-118",tz:"America/Toronto"},
 {name:"وینیپگ",en:"Winnipeg",lat:49.8951,lon:-97.1384,code:"mb-38",tz:"America/Winnipeg"},
 {name:"کبک سیتی",en:"Quebec",lat:46.8139,lon:-71.2080,code:"qc-133",tz:"America/Toronto"},
 {name:"هالیفاکس",en:"Halifax",lat:44.6488,lon:-63.5752,code:"ns-19",tz:"America/Halifax"},
 {name:"همیلتون",en:"Hamilton",lat:43.2557,lon:-79.8711,code:"on-77",tz:"America/Toronto"}
] as const;
type City=typeof cities[number];
const currencyList=[
 ["USD","دلار آمریکا"],["EUR","یورو"],["GBP","پوند بریتانیا"],["AUD","دلار استرالیا"],
 ["CHF","فرانک سوئیس"],["CNY","یوان چین"],["JPY","ین ژاپن"],["TRY","لیر ترکیه"]
] as const;
const conditions:Record<string,string>={"clear":"صاف","sunny":"آفتابی","mainly sunny":"عمدتاً آفتابی","mainly clear":"عمدتاً صاف","partly cloudy":"نیمه‌ابری","mostly cloudy":"عمدتاً ابری","cloudy":"ابری","overcast":"تمام‌ابری","rain":"باران","light rain":"باران سبک","heavy rain":"باران شدید","rainshower":"رگبار","light rainshower":"رگبار سبک","snow":"برف","light snow":"برف سبک","heavy snow":"برف شدید","fog":"مه","mist":"مه سبک","freezing rain":"باران یخ‌زن","drizzle":"نم‌نم باران","light drizzle":"نم‌نم باران","showers":"رگبار","thunderstorm":"رعدوبرق","snow showers":"رگبار برف"};
const esc=(s:unknown)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const obj=(x:unknown):Record<string,unknown>=>typeof x==="object"&&x!==null&&!Array.isArray(x)?x as Record<string,unknown>:{};
const en=(x:unknown)=>{const v=obj(x).en;return typeof v==="string"?v:typeof v==="number"?String(v):"";};
const norm=(s:string)=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
function number(x:unknown){if(typeof x!=="number"&&typeof x!=="string"||String(x).trim()==="")return null;const n=Number(x);return Number.isFinite(n)?n:null;}
function dateValue(x:unknown){return typeof x==="string"&&Number.isFinite(Date.parse(x))?x:"";}
export function parseWeather(raw:unknown,city:string){
 const root=obj(raw),p=obj(root.properties),cc=obj(p.currentConditions);
 const name=norm(en(p.name)),expected=norm(city);
 if(name!==expected&&!name.startsWith(expected+" (")&&!(expected==="quebec"&&name==="quebec city"))return null;
 const t=number(en(obj(cc.temperature).value));
 const stamp=dateValue(en(cc.timestamp));
 if(t===null||t< -100||t>65||!stamp)return null;
 const condition=en(cc.condition);
 return {temperature:t,condition:conditions[condition.toLowerCase()]||condition,timestamp:stamp};
}
export function parseRates(raw:unknown){
 const observations=obj(raw).observations;
 if(!Array.isArray(observations)||!observations.length)return null;
 const latest=obj(observations[observations.length-1]);
 const day=typeof latest.d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(latest.d)?latest.d:"";
 if(!day)return null;
 const rates=currencyList.flatMap(([code,name])=>{const value=number(obj(latest["FX"+code+"CAD"]).v);return value!==null&&value>0?[{code,name,value}]:[];});
 return rates.length?{day,rates}:null;
}
async function json(url:string,ttl:number):Promise<unknown>{
 try{
  const response=await fetch(url,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(4500),cf:{cacheEverything:true,cacheTtlByStatus:{"200-299":ttl,"400-499":60,"500-599":0}}});
  return response.ok?await response.json():null;
 }catch{return null;}
}
// The Bank also publishes the same daily observations in its official HTML table.
const bankLabels:Record<string,string>={"US dollar":"USD","European euro":"EUR","UK pound sterling":"GBP","Australian dollar":"AUD","Swiss franc":"CHF","Chinese renminbi":"CNY","Japanese yen":"JPY","Turkish lira":"TRY"};
export function parseBankTable(html:string){
 const $=load(html);
 for(const table of $("table").toArray()){
  const rows=$(table).find("tr").toArray();
  if(!rows.length)continue;
  const headings=$(rows[0]).find("th,td").toArray().map(cell=>$(cell).text().trim().replace(/[‐‑‒–—−]/g,"-"));
  const day=headings[headings.length-1];
  if(!day||!/^\d{4}-\d{2}-\d{2}$/.test(day))continue;
  const obs:Record<string,unknown>={d:day};
  for(const row of rows.slice(1)){
   const cells=$(row).find("th,td").toArray().map(cell=>$(cell).text().trim());
   if(cells.length!==headings.length)continue;
   const code=bankLabels[cells[0]];
   if(code)obs["FX"+code+"CAD"]={v:cells[cells.length-1]};
  }
  const rates=parseRates({observations:[obs]});
  if(rates)return rates;
 }
 return null;
}
async function getRates(){
 const api=parseRates(await json(ratesUrl,1800));
 if(api)return {...api,viaApi:true};
 try{
  const response=await fetch(bankSource,{headers:{Accept:"text/html"},signal:AbortSignal.timeout(4500),cf:{cacheEverything:true,cacheTtlByStatus:{"200-299":1800,"400-499":60,"500-599":0}}});
  const table=response.ok?parseBankTable(await response.text()):null;
  return table?{...table,viaApi:false}:null;
 }catch{return null;}
}
async function getWeather(city:City){
 const raw=await json(weatherBase+"/"+city.code+"?f=json&lang=en",600);
 const direct=parseWeather(raw,city.en);
 if(direct)return direct;
 // A name check prevents accidentally showing a different town if a source ID changes.
 const bbox=[city.lon-.22,city.lat-.16,city.lon+.22,city.lat+.16].map(n=>n.toFixed(4)).join(",");
 const results=obj(await json(weatherBase+"?f=json&lang=en&limit=30&bbox="+bbox,600)).features;
 if(Array.isArray(results))for(const item of results){const v=parseWeather(item,city.en);if(v)return v;}
 return null;
}
const faNumber=new Intl.NumberFormat("fa-IR",{maximumFractionDigits:6});
function observedTime(value:string,zone:string){return calendarDatePair(value,{timeZone:zone,month:"long",day:"numeric",year:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});}
const a=(url:string,label:string)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
export async function liveInfoBody(){
 const [data,rates]=await Promise.all([Promise.all(cities.map(getWeather)),getRates()]);
 return '<section class="guide-index-page live-info-page"><a class="back" href="/">بازگشت به صفحه اصلی ←</a><h1>اطلاعات روزانه کانادا</h1><p>آب‌وهوای شهرهای کانادا و نرخ رسمی ارز به دلار کانادا، مستقیماً از منابع رسمی.</p><a class="events-home-link live-home-link" href="/guides/live/economy">آخرین آمار اقتصاد و بازار کار کانادا ←</a>'+
 '<section class="live-section"><div class="section-title"><h2>آب‌وهوای ۱۰ شهر کانادا</h2></div><div class="live-grid">'+cities.map((city,i)=>{
  const weather=data[i],url="https://weather.gc.ca/en/location/index.html?coords="+city.lat+","+city.lon;
  const stale=weather&&Date.now()-Date.parse(weather.timestamp)>3*3600000;
  return '<article class="live-card"><h3>'+city.name+'</h3>'+(weather?'<div class="live-temperature" dir="ltr">'+esc(faNumber.format(weather.temperature))+' °C</div><p>'+esc(weather.condition||"وضعیت اعلام نشده")+'</p><small>'+(stale?"آخرین گزارش موجود (قدیمی): ":"زمان گزارش محلی: ")+datePairHtml(observedTime(weather.timestamp,city.tz))+'</small>':'<p class="live-unavailable">دادهٔ فعلی در دسترس نیست.</p>')+'<p>'+a(url,"پیش‌بینی و هشدارهای رسمی")+'</p></article>';
 }).join("")+'</div><p class="live-attribution">منبع: '+a(weatherSource,"Environment and Climate Change Canada")+' · '+a("https://eccc-msc.github.io/open-data/licence/readme_en/","مجوز داده‌های هواشناسی")+'</p></section>'+
 '<section class="live-section"><div class="section-title"><h2>نرخ ارز بانک مرکزی کانادا</h2></div>'+(rates?'<p>آخرین تاریخ اعلام‌شده: <time datetime="'+esc(rates.day)+'">'+esc(dateLabels(rates.day).gregorian)+'</time>'+(rates.viaApi?"":" · از جدول رسمی بانک")+'</p><div class="live-grid live-rates">'+rates.rates.map(rate=>'<article class="live-card"><h3>'+esc(rate.name)+' <small dir="ltr">'+rate.code+'</small></h3><div class="live-rate">'+esc(faNumber.format(rate.value))+' <small dir="ltr">CAD</small></div></article>').join("")+'</div>':'<p class="live-unavailable">نرخ رسمی فعلاً قابل دریافت نیست؛ به منبع اصلی مراجعه کنید.</p>')+'<p>ارزش یک واحد ارز به دلار کانادا؛ نرخ مرجع روز کاری است، نه قیمت لحظه‌ای خرید و فروش.</p><p class="live-attribution">منبع: '+a(bankSource,"Bank of Canada")+'</p></section></section>';
}
