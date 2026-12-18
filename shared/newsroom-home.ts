import type {Article,Edition} from "./schema";
import {topics,matchesTopic,articleTopics,type Topic} from "./topics";
import {regions,articleRegions,matchesRegion,type Region} from "./regions";
import {mergeNews} from "./feed";
import {browseMatches,browsePath,browseState} from "./browse";
import {metroEventCards,allEventCards,catalogRegion,type MetroEventCard} from "./metro-event-news";
import type {CatalogItem} from "./city-events";
export const topTopics:Topic[]=["all","news","immigration","economy","life","events"];
export const extraTopics:Topic[]=["health","culture","sports"];
export type NavAvailability={topics:Topic[];regions:Region[]};
export const orderedNews=(editions:Edition[])=>mergeNews(editions).sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt)||a.id.localeCompare(b.id));
export function isEditorialHome(url:URL){return !["topic","city","date","q","page","archive","event","article","catalogEvent"].some(k=>url.searchParams.has(k));}
export function navigationAvailability(editions:Edition[],catalog:CatalogItem[]=[],now=new Date()):NavAvailability{
 const all=orderedNews(editions),events=allEventCards(catalog,now);
 return {topics:topics.filter(([id])=>id==="all"||id==="immigration"||id==="life"||id==="economy"||(id==="events"?events.length>0:all.some(a=>matchesTopic(a,id)))).map(([id])=>id),regions:regions.filter(([id])=>id!=="all"&&(all.some(a=>browseMatches(a,id))||events.some(e=>catalogRegion(e.city)===id)||metroEventCards(catalog,id,"all","",now).length>0)).map(([id])=>id)};
}
export function topicPath(id:Topic){return id==="all"?"/":browsePath({topic:id});}
export const topicLabel=(id:Topic)=>topics.find(x=>x[0]===id)![1];
export const menuRegions:Region[]=["bc","vancouver","victoria","kelowna","nanaimo","ontario","toronto","ottawa","hamilton","london","kitchener-waterloo","windsor","alberta","calgary","edmonton","quebec","montreal","quebec-city","manitoba","winnipeg","saskatchewan","saskatoon","regina","nova-scotia","halifax","new-brunswick","moncton","fredericton","newfoundland-labrador","st-johns","other"];
export type HomeSection={title:string;path:string;articles:Article[];kind:"headlines"|"local"|"topic"};
export function editorialHome(editions:Edition[],catalog:CatalogItem[]=[],now=new Date()){
 const all=orderedNews(editions),seen=new Set<string>(),sections:HomeSection[]=[];
 const take=(items:Article[],limit:number)=>{const result:Article[]=[];for(const a of items){if(seen.has(a.id))continue;seen.add(a.id);result.push(a);if(result.length>=limit)break;}return result;};
 const local=all.filter(a=>browseMatches(a,"vancouver"));
 // Editorial proxy: recent source dates and practical public-impact topics, never a false breaking label.
 const newest=all.length?Date.parse(all[0].publishedAt):0;
 const recent=all.filter(a=>Date.parse(a.publishedAt)>=newest-72*3600000);
 const score=(a:Article)=>Date.parse(a.publishedAt)+(articleTopics(a).some(t=>["immigration","economy","life","health"].includes(t))?8*3600000:0);
 const ranked=[...recent].sort((a,b)=>score(b)-score(a)||a.id.localeCompare(b.id));
 const lead=ranked.find(a=>browseMatches(a,"vancouver"))||ranked[0];
 const first=lead?take([lead],1):[];
 const outside=ranked.find(a=>!browseMatches(a,"vancouver")&&!seen.has(a.id));
 const other=outside?take([outside],1):[];
 const heads=[...first,...other,...take([...ranked,...all],Math.max(1,4-first.length-other.length))].slice(0,4);
 if(heads.length)sections.push({title:"مهم‌ترین خبرها",path:topicPath("news"),articles:heads,kind:"headlines"});
 const metro=take(local,4);if(metro.length)sections.push({title:"مترو ونکوور و بی‌سی",path:browsePath({city:"vancouver"}),articles:metro,kind:"local"});
 for(const id of ["immigration","economy","life","health","culture","sports"] as Topic[]){const items=take(all.filter(a=>matchesTopic(a,id)),3);if(items.length)sections.push({title:topicLabel(id),path:topicPath(id),articles:items,kind:"topic"});}
 const urls=new Set(sections.flatMap(s=>s.articles.map(a=>a.sourceUrl?.replace(/\/$/,""))));
 const events=metroEventCards(catalog,"vancouver","all","",now).filter(e=>!urls.has(e.sourceUrl.replace(/\/$/,"")));
 return {sections,events,ids:[...seen]};
}

