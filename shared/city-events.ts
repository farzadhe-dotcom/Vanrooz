import {z} from "zod";
export const eventCities=[["all","تمام مترو ونکوور"],["vancouver","ونکوور"],["downtown","داون‌تاون ونکوور"],["burnaby","برنابی"],["richmond","ریچموند"],["north-vancouver","نورث ونکوور"],["west-vancouver","وست ونکوور"],["surrey","سوری"],["coquitlam","کوکیتلام"],["port-coquitlam","پورت کوکیتلام"],["port-moody","پورت مودی"],["new-westminster","نیو وست‌مینستر"],["delta","دلتا"],["langley","لنگلی"],["maple-ridge","میپل ریج"],["white-rock","وایت راک"],["pitt-meadows","پیت میدوز"],["bowen-island","بوئن آیلند"],["anmore","آنمور"],["belcarra","بلکارا"],["lions-bay","لاینز بی"],["tsawwassen","تساواسن"],["ubc","UBC"],["other-metro","سایر مناطق مترو ونکوور"]] as const;
export const eventCategories=[["all","همه برنامه‌ها"],["persian","ایرانی و فارسی‌زبان"],["music","کنسرت و موسیقی"],["nightlife","کلاب، دی‌جی و شب‌گردی"],["festival","جشنواره‌ها"],["lights","نورپردازی و جشن نور"],["food","غذا و نوشیدنی"],["theatre","تئاتر، سینما و کاباره"],["family","کودک و خانواده"],["culture","هنر و فرهنگ"],["sports","ورزش"],["free","رایگان"]] as const;
export const timeFilters=[["tonight","امشب"],["today","امروز"],["weekend","آخر هفته"],["week","۷ روز آینده"],["all","همه برنامه‌های پیش رو"]] as const;
export type TimeFilter=typeof timeFilters[number][0];
const stamp=z.string().datetime({offset:true});
export const catalogItem=z.object({id:z.string().min(1),title:z.string().min(2),city:z.string(),area:z.string(),venue:z.string(),address:z.string(),category:z.string(),persian:z.boolean(),free:z.boolean(),price:z.string(),description:z.string(),sourceUrl:z.string().url().refine(u=>new URL(u).protocol==="https:"),age:z.string(),occurrences:z.array(z.object({start:stamp,end:stamp.nullable()}).refine(x=>!x.end||Date.parse(x.end)>Date.parse(x.start))).min(1).max(100)});
export type CatalogItem=z.infer<typeof catalogItem>;
export const cityLabel=(city:string)=>eventCities.find(([id])=>id===city)?.[1]||"مترو ونکوور";
const day=(now:Date)=>new Date(now.getTime()-7*3600000).toISOString().slice(0,10);
const startOf=(d:string)=>Date.parse(d+"T00:00:00-07:00");
export function timeWindow(period:TimeFilter,now:Date):[number,number]{
 const today=startOf(day(now)), next=today+86400000, current=+now;
 if(period==="tonight")return [Math.max(current,today+17*3600000),next+5*3600000];
 if(period==="today")return [current,next];
 if(period==="week")return [current,today+7*86400000];
 if(period==="weekend"){
  const weekday=new Date(today-7*3600000).getUTCDay(),delta=(5-weekday+7)%7;
  const fri=today+(weekday===6?-1:weekday===0?-2:delta)*86400000;
  return [Math.max(current,fri+17*3600000),fri+3*86400000];
 }
 return [current,Infinity];
}
export function matchingSlots(item:CatalogItem,period:TimeFilter,now:Date){
 const [from,to]=timeWindow(period,now);
 return item.occurrences.filter(s=>Date.parse(s.start)<to && Date.parse(s.end||s.start)>=from).sort((a,b)=>Date.parse(a.start)-Date.parse(b.start));
}
export function filterCatalog(items:CatalogItem[],city:string,category:string,period:TimeFilter,now:Date){
 return items.filter(e=>(city==="all" || (city==="downtown"?e.area==="downtown":e.city===city)) &&
 (category==="all"||(category==="persian"?e.persian:category==="free"?e.free:e.category===category)))
 .map(e=>({...e,slots:matchingSlots(e,period,now)})).filter(e=>e.slots.length)
 .sort((a,b)=>Date.parse(a.slots[0].start)-Date.parse(b.slots[0].start)||Number(b.persian)-Number(a.persian));
}
