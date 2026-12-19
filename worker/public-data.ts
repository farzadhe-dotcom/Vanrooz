import {dateLabels,validDay} from "../shared/date";
import {datePairHtml} from "./date-html";

const escape=(s:unknown)=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const object=(v:unknown):Record<string,unknown>=>typeof v==="object"&&v!==null&&!Array.isArray(v)?v as Record<string,unknown>:{};
const str=(v:unknown)=>typeof v==="string"?v.trim():typeof v==="number"&&Number.isFinite(v)?String(v):"";
const english=(v:unknown)=>str(object(v).en);
const link=(url:string,label:string)=>'<a href="'+escape(url)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
const fa=(v:string|number)=>String(v).replace(/(?<=\d)\.(?=\d)/g,"٫").replace(/[0-9]/g,n=>"۰۱۲۳۴۵۶۷۸۹"[Number(n)]);
async function publicJson(url:string,ttl:number,request=fetch):Promise<unknown>{
 try{
  const r=await request(url,{headers:{Accept:"application/json"},signal:AbortSignal.timeout(4500),cf:{cacheEverything:true,cacheTtlByStatus:{"200-299":ttl,"400-499":60,"500-599":0}}});
  return r.ok?await r.json():null;
 }catch{return null;}
}

export const statisticsPath="/guides/live/economy";
export const statisticsTitle="آخرین آمار اقتصاد و بازار کار کانادا";
const statcanOrigin="https://www150.statcan.gc.ca";
const statcanFeed=statcanOrigin+"/n1/dai-quo/ssi/homepage/ind-econ.json";
const statcanFallback=statcanOrigin+"/n1/dai-quo/ssi/homepage/ind-hp.json";
const statcanPage=statcanOrigin+"/n1/dai-quo/ind2-eng.htm";
const statcanLicence="https://www.statcan.gc.ca/en/terms-conditions/open-licence";
const indicatorLabels:Record<string,string>={
 "unemployment rate":"نرخ بیکاری",
 "employment":"تعداد شاغلان",
 "employment level":"تعداد شاغلان",
 "employment rate":"نرخ اشتغال",
 "participation rate":"نرخ مشارکت نیروی کار",
 "consumer price index":"شاخص قیمت مصرف‌کننده",
 "consumer price index (cpi)":"شاخص قیمت مصرف‌کننده",
 "consumer price index (all-items)":"شاخص کل قیمت مصرف‌کننده",
 "food purchased from stores":"قیمت مواد غذایی فروشگاهی",
 "shelter":"هزینه مسکن",
 "transportation":"هزینه حمل‌ونقل",
 "gross domestic product":"تولید ناخالص داخلی",
 "real gross domestic product":"تولید ناخالص داخلی واقعی",
 "gross domestic product (gdp)":"تولید ناخالص داخلی",
 "real gdp by industry":"تولید ناخالص داخلی واقعی (بر اساس صنعت)",
 "real gdp by expenditure":"تولید ناخالص داخلی واقعی (بر اساس هزینه)",
 "household saving rate":"نرخ پس‌انداز خانوار",
 "household disposable income":"درآمد قابل تصرف خانوار",
 "total investment in building construction":"سرمایه‌گذاری در ساخت‌وساز",
 "retail sales":"فروش خرده‌فروشی",
 "average hourly wages":"میانگین دستمزد ساعتی",
 "average weekly earnings":"میانگین درآمد هفتگی",
 "job vacancies":"فرصت‌های شغلی خالی",
 "new housing price index":"شاخص قیمت خانه‌های نوساز",
 "building permits":"مجوزهای ساخت‌وساز",
 "population":"جمعیت",
 "imports":"واردات",
 "imports of goods":"واردات کالا",
 "exports":"صادرات",
 "exports of goods":"صادرات کالا"
};
const geographyLabels:Record<string,string>={"0":"کانادا"};
const monthNames:Record<string,string>={January:"ژانویه",February:"فوریه",March:"مارس",April:"آوریل",May:"مه",June:"ژوئن",July:"ژوئیه",August:"اوت",September:"سپتامبر",October:"اکتبر",November:"نوامبر",December:"دسامبر"};
function period(v:string){return fa(v.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\b/g,m=>monthNames[m]).replace(/First quarter/gi,"سه‌ماهه اول").replace(/Second quarter/gi,"سه‌ماهه دوم").replace(/Third quarter/gi,"سه‌ماهه سوم").replace(/Fourth quarter/gi,"سه‌ماهه چهارم"));}
function localizedValue(v:string){return fa(v.replace(/\s*trillion\b/gi," تریلیون").replace(/\s*pts?\b/gi," واحد درصد").replace(/\s*billion\b/gi," میلیارد").replace(/\s*million\b/gi," میلیون").replace(/\s*thousand\b/gi," هزار").replace(/\$\s*/g,"").replace(/\bper cent\b/gi,"٪").replace(/%/g,"٪").replace(/,/g,"٬").replace(/\.(?=\d)/g,"٫"))+(v.includes("$")?" دلار کانادا":"");}
function releaseLink(v:string){if(!v)return statcanPage;try{const url=new URL(v,statcanOrigin);return url.protocol==="https:"&&["www150.statcan.gc.ca","www.statcan.gc.ca"].includes(url.hostname)?url.href:statcanPage;}catch{return statcanPage;}}
type Indicator={label:string;title:string;value:string;period:string;day:string;valueDetails:string;growth:string;growthDetails:string;url:string};
export function parseIndicators(raw:unknown):Indicator[]{
 const rows=object(object(raw).results).indicators;
 if(!Array.isArray(rows))return [];
 const found=new Map<string,Indicator>();
 for(const item of rows){
  const row=object(item),title=english(row.title),label=indicatorLabels[title.toLowerCase()],geo=str(row.geo_code);
  const value=english(row.value),ref=english(row.refper),day=str(row.release_date);
  if(!label||!geographyLabels[geo]||!ref||!validDay(day)||value.length>100||ref.length>100)continue;
  const growth=object(row.growth_rate),details=english(growth.details);
  const detailsFa=({"(monthly change)":"تغییر ماهانه","(12-month change)":"تغییر نسبت به ۱۲ ماه قبل","(year-over-year change)":"تغییر نسبت به سال قبل","(annual change)":"تغییر سالانه","(yearly change)":"تغییر سالانه","(quarterly change)":"تغییر فصلی","(percentage point change)":"تغییر واحد درصد"} as Record<string,string>)[details.toLowerCase()];
  const g=english(growth.growth);
  // Some official indicators (such as CPI) omit the level and report only the change.
  // Only show that growth as the main value when its measurement period is explicit.
  const hasValue=/\d/.test(value);
  const validGrowth=!!detailsFa&&/^[+-]?[\d,.]+%$/.test(g);
  if(!hasValue&&!validGrowth)continue;
  const displayLabel=!hasValue&&label==="شاخص قیمت مصرف‌کننده"&&details.toLowerCase()==="(12-month change)"?"نرخ تورم سالانه (شاخص قیمت مصرف‌کننده)":label;
  const rec={label:displayLabel,title,value:hasValue?value:g,period:ref,day,valueDetails:hasValue?"":detailsFa,growth:hasValue&&detailsFa&&/\d/.test(g)?g:"",growthDetails:detailsFa||"",url:releaseLink(english(row.daily_url))};
  if(!found.has(label)||found.get(label)!.day<day)found.set(label,rec);
 }
 return Object.values(indicatorLabels).filter((label,i,all)=>all.indexOf(label)===i).flatMap(label=>found.has(label)?[found.get(label)!]:[]);
}
export async function getIndicators(request=fetch){
 const first=parseIndicators(await publicJson(statcanFeed,3600,request));
 if(first.length>=3)return first;
 const second=parseIndicators(await publicJson(statcanFallback,3600,request));
 return [...first,...second.filter(x=>!first.some(y=>y.label===x.label))];
}
export async function statisticsBody(){
 const rows=await getIndicators();
 return '<section class="guide-index-page live-info-page"><a class="back" href="/guides/live">بازگشت به اطلاعات روزانه کانادا ←</a><h1>'+statisticsTitle+'</h1><p>آخرین شاخص‌های منتشرشده برای کل کانادا؛ دوره آماری و تاریخ انتشار هر عدد جداگانه ثبت می‌شود.</p>'+
 (rows.length?'<div class="live-grid public-indicators">'+rows.map(row=>'<article class="live-card"><h2>'+escape(row.label)+'</h2><div class="live-rate">'+escape(localizedValue(row.value))+'</div>'+(row.valueDetails?'<p>'+escape(row.valueDetails)+'</p>':"")+'<p>دوره: '+escape(period(row.period))+'</p>'+(row.growth?'<p>'+escape(row.growthDetails)+': '+escape(localizedValue(row.growth))+'</p>':"")+'<p>انتشار: '+datePairHtml(dateLabels(row.day))+'</p><p>'+link(row.url,"گزارش رسمی")+'</p></article>').join("")+'</div>':'<p class="live-unavailable">دادهٔ آماری فعلاً در دسترس نیست. برای آخرین ارقام به منبع رسمی مراجعه کنید.</p>')+
 '<p class="live-attribution">Adapted from Statistics Canada, Major economic indicators (The Daily), reference periods and release dates as shown above. This does not constitute an endorsement by Statistics Canada of this product.</p><p class="live-attribution">منبع: '+link(statcanPage,"Statistics Canada – The Daily")+' · '+link(statcanLicence,"مجوز داده‌ها")+'</p></section>';
}

export const parksPath="/guides/vancouver/parks-directory";
export const parksTitle="فهرست پارک‌ها و فضاهای سبز شهر ونکوور";
const parkSource="https://opendata.vancouver.ca/explore/dataset/parks/";
const parkLicence="https://opendata.vancouver.ca/pages/licence/";
const parkApi="https://opendata.vancouver.ca/api/explore/v2.1/catalog/datasets/parks/records";
type Park={id:string;name:string;address:string;neighbourhood:string;washrooms:boolean|null;facilities:boolean|null;area:number|null};
const yn=(v:unknown)=>str(v).toUpperCase()==="Y"?true:str(v).toUpperCase()==="N"?false:null;
export function parseParkRecords(raw:unknown){
 const data=object(raw),total=Number(data.total_count),rows=data.results;
 if(!Array.isArray(rows)||!Number.isInteger(total)||total<0)return null;
 const records:Park[]=rows.flatMap(item=>{
  const r=object(item),id=str(r.parkid),name=str(r.name);
  if(!id||!name||name.length>160)return [];
  const area=Number(r.hectare);
  return [{id,name,address:[str(r.streetnumber),str(r.streetname)].filter(Boolean).join(" "),neighbourhood:str(r.neighbourhoodname)||"محله نامشخص",washrooms:yn(r.washrooms),facilities:yn(r.facilities),area:area>0&&Number.isFinite(area)?area:null}];
 });
 return {total,records,received:rows.length};
}
export async function getParks(request=fetch){
 const fetchPage=async(offset:number)=>parseParkRecords(await publicJson(parkApi+"?limit=100&order_by=parkid&offset="+offset,21600,request));
 const first=await fetchPage(0);
 if(!first)return null;
 const pages=[first,...await Promise.all(Array.from({length:Math.max(0,Math.min(9,Math.ceil(first.total/100)-1))},(_,i)=>fetchPage((i+1)*100)))];
 const seen=new Map<string,Park>();
 for(const page of pages)for(const park of page?.records||[])seen.set(park.id,park);
 return {parks:[...seen.values()].sort((a,b)=>a.name.localeCompare(b.name,"en")),complete:seen.size===first.total&&pages.every(p=>p!==null),total:first.total};
}
export async function parksBody(query:URLSearchParams=new URLSearchParams()){
 const result=await getParks(),parks=result?.parks||[],neighbourhoods=[...new Set(parks.map(p=>p.neighbourhood))].sort((a,b)=>a.localeCompare(b,"en"));
 const area=query.get("area")||"",search=(query.get("q")||"").trim().slice(0,100),washroom=query.get("washroom")==="1";
 const selected=parks.filter(p=>(!area||p.neighbourhood===area)&&(!washroom||p.washrooms===true)&&(!search||(p.name+" "+p.address+" "+p.neighbourhood).toLowerCase().includes(search.toLowerCase())));
 const localDateText="داده‌های شهرداری معمولاً هر هفته به‌روزرسانی می‌شوند؛ وجود امکانات به معنی باز بودن آن‌ها در همه ساعات نیست.";
 const card=(p:Park)=>'<article class="live-card park-card"><h3 dir="auto">'+escape(p.name)+'</h3><p dir="auto">'+escape(p.address||"آدرس در داده ثبت نشده")+'</p>'+(p.area?'<p>مساحت: '+escape(fa(p.area))+' هکتار</p>':"")+'<p>سرویس بهداشتی: '+(p.washrooms===true?"ثبت شده":p.washrooms===false?"ثبت نشده":"نامشخص")+'</p><p>امکانات پارک: '+(p.facilities===true?"ثبت شده":p.facilities===false?"ثبت نشده":"نامشخص")+'</p><p>'+link("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(p.name+", "+p.address+", Vancouver, BC, Canada"),"نقشه و مسیر")+'</p></article>';
 return '<section class="guide-index-page live-info-page"><a class="back" href="/guides/vancouver">بازگشت به ونکوورگردی ←</a><h1>'+parksTitle+'</h1><p>نام، محله، نشانی و امکانات پارک‌های واقع در محدوده شهرداری ونکوور، مستقیماً از داده‌های باز شهرداری.</p><p>'+localDateText+'</p>'+
 (result&&parks.length?'<form class="park-filters" action="'+parksPath+'" method="get"><label>نام یا نشانی پارک<input name="q" value="'+escape(search)+'" placeholder="Stanley Park"></label><label>محله<select name="area"><option value="">همه محله‌ها</option>'+neighbourhoods.map(n=>'<option value="'+escape(n)+'"'+(n===area?" selected":"")+'>'+escape(n)+'</option>').join("")+'</select></label><label class="park-check"><input type="checkbox" name="washroom" value="1"'+(washroom?" checked":"")+'> فقط پارک‌های دارای سرویس بهداشتی</label><button class="action" type="submit">نمایش</button><a href="'+parksPath+'">پاک کردن فیلتر</a></form><p>'+escape(fa(selected.length))+' پارک از '+escape(fa(parks.length))+' مورد دریافت‌شده</p>'+(!result.complete?'<p class="notice">بخشی از فهرست در دسترس است؛ برای فهرست کامل منبع رسمی را ببینید.</p>':"")+(selected.length?neighbourhoods.filter(n=>selected.some(p=>p.neighbourhood===n)).map(n=>'<section class="live-section"><h2 dir="auto">'+escape(n)+'</h2><div class="live-grid">'+selected.filter(p=>p.neighbourhood===n).map(card).join("")+'</div></section>').join(""):'<p>پارکی با این فیلترها پیدا نشد.</p>'):'<p class="live-unavailable">فهرست شهرداری فعلاً قابل دریافت نیست؛ از پیوند منبع اصلی استفاده کنید.</p>')+
 '<p class="live-attribution">Contains information licensed under the Open Government Licence – Vancouver.</p><p class="live-attribution">منبع: '+link(parkSource,"City of Vancouver – Parks")+' · '+link(parkLicence,"مجوز داده‌ها")+' · '+link("https://vancouver.ca/parks-recreation-culture/parks.aspx","وضعیت و اطلاعات رسمی پارک‌ها")+'</p></section>';
}
