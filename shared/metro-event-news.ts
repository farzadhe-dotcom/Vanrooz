import {filterCatalog,cityLabel,eventCities,eventCategories,type CatalogItem} from "./city-events";
import {TZ} from "./date";
import type {Topic} from "./topics";
export function showsMetroEvents(city:string,topic:Topic,day:string){return city==="vancouver"&&!day&&["all","news","culture"].includes(topic);}
export function metroEventCards(items:CatalogItem[],city:string,topic:Topic,day:string,now=new Date()){
 if(!showsMetroEvents(city,topic,day))return [];
 const known=new Set<string>(eventCities.filter(([id])=>id!=="all").map(([id])=>id));
 const unique=new Map(items.filter(e=>known.has(e.city)).map(e=>[e.id,e]));
 return filterCatalog([...unique.values()],"all","all","all",now);
}
export type MetroEventCard=ReturnType<typeof metroEventCards>[number];
export function metroEventPath(id:string){return "/?"+new URLSearchParams({topic:"events",catalogEvent:id}).toString();}
export function eventDate(value:string){return new Intl.DateTimeFormat("fa-IR",{timeZone:TZ,dateStyle:"medium",timeStyle:"short"}).format(new Date(value));}
export function eventPlace(e:CatalogItem){return cityLabel(e.city)+(e.venue?" · "+e.venue:"");}
export function eventType(e:CatalogItem){return e.persian?"رویداد ایرانی / فارسی‌زبان":eventCategories.find(([id])=>id===e.category)?.[1]||"رویداد";}
