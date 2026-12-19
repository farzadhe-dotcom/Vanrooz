import {calendarDatePair,calendarRangePair} from "./date";
import {filterCatalog,cityLabel,eventCities,eventCategories,type CatalogItem} from "./city-events";
import {regionLabel,regionParent,validRegion} from "./regions";
import type {Topic} from "./topics";
// The original Metro Vancouver event guide keeps its existing neighbourhood filters.
export const regionalEventCities=["toronto","montreal","calgary","edmonton","ottawa","winnipeg","quebec-city","hamilton","halifax"] as const;
export type RegionalEventCity=typeof regionalEventCities[number];
export const isRegionalEventCity=(city:string):city is RegionalEventCity=>regionalEventCities.some(c=>c===city);
export const isMetroCatalogCity=(city:string)=>city!=="all"&&eventCities.some(([id])=>id===city);
export const catalogRegion=(city:string)=>isMetroCatalogCity(city)?"vancouver":isRegionalEventCity(city)?city:undefined;
export const allEventsPath="/guides/events";
export const regionalEventsPath=(city:RegionalEventCity)=>allEventsPath+"/"+city;
export const regionalEventsTitle=(city:RegionalEventCity)=>"رویدادها، کنسرت‌ها و تفریحات "+regionLabel(city);
export function showsMetroEvents(city:string,topic:Topic,day:string){return (city==="vancouver"||isRegionalEventCity(city)||regionalEventCities.some(c=>regionParent(c)===city))&&!day&&["all","news","culture"].includes(topic);}
export function allEventCards(items:CatalogItem[],now=new Date()){
 const unique=new Map(items.filter(e=>catalogRegion(e.city)).map(e=>[e.id,e]));
 return filterCatalog([...unique.values()],"all","all","all",now);
}
export function metroEventCards(items:CatalogItem[],city:string,topic:Topic,day:string,now=new Date()){
 if(!showsMetroEvents(city,topic,day))return [];
 return allEventCards(items,now).filter(e=>{
  const region=catalogRegion(e.city)!;
  return region===city||(city!=="vancouver"&&region!=="vancouver"&&regionParent(region)===city);
 });
}
export type MetroEventCard=ReturnType<typeof metroEventCards>[number];
export function metroEventPath(id:string){return "/?"+new URLSearchParams({topic:"events",catalogEvent:id}).toString();}
export function catalogTimeZone(city:string){return city==="calgary"||city==="edmonton"?"America/Edmonton":city==="winnipeg"?"America/Winnipeg":city==="halifax"?"America/Halifax":isRegionalEventCity(city)?"America/Toronto":"Etc/GMT+7";}
const eventDateOptions=(city:string):Intl.DateTimeFormatOptions=>({timeZone:catalogTimeZone(city),day:"numeric",month:"long",year:"numeric",hour:"numeric",minute:"2-digit"});
export function eventDatePair(value:string,city="vancouver"){return calendarDatePair(value,eventDateOptions(city));}
export function eventRangePair(start:string,end:string|null|undefined,city="vancouver"){return calendarRangePair(start,end,eventDateOptions(city));}
export function eventDate(value:string,city="vancouver"){return new Intl.DateTimeFormat("fa-IR",{timeZone:catalogTimeZone(city),dateStyle:"medium",timeStyle:"short"}).format(new Date(value));}
export function eventPlace(e:CatalogItem){return (isRegionalEventCity(e.city)?regionLabel(e.city):cityLabel(e.city))+(e.venue?" · "+e.venue:"");}
export function eventType(e:CatalogItem){return e.persian?"رویداد ایرانی / فارسی‌زبان":eventCategories.find(([id])=>id===e.category)?.[1]||"رویداد";}
export function eventRegionTitle(city:string){return city==="vancouver"?"مترو ونکوور":regionLabel(validRegion(city));}
