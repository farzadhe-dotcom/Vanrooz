import {addedCities,type AddedCity} from "./expanded-regions";
import {regionLabel,regionParent,type Region} from "./regions";
import type {BrowseState} from "./browse";
export const cityServicesPath="/guides/city-services";
export const cityServicesTitle="راهنمای خدمات و امکانات شهری";
export const cityServicesIntro="راهنمای فارسی دسترسی به خدمات شهرداری، حمل‌ونقل، کتابخانه‌ها، مراکز تفریحی، جمع‌آوری پسماند، حمایت از تازه‌واردان و خدمات سلامت، به تفکیک شهر.";
export const cityServiceIds=["vancouver","toronto","ottawa","calgary","edmonton","montreal",...addedCities.map(c=>c[0])] as const;
export type ServiceCity=typeof cityServiceIds[number];
export const isServiceCity=(id:string):id is ServiceCity=>(cityServiceIds as readonly string[]).includes(id);
export const serviceCityPath=(id:ServiceCity)=>cityServicesPath+"/"+id;
export const serviceCityTitle=(id:ServiceCity)=>cityServicesTitle+" — "+regionLabel(id);
export const serviceTopics=[
 ["municipal","شهرداری و گزارش مشکلات شهری"],
 ["transit","حمل‌ونقل عمومی و رفت‌وآمد"],
 ["library","کتابخانه‌ها، کارت عضویت و امکانات آموزشی"],
 ["recreation","مراکز اجتماعی، پارک‌ها، استخرها و ورزش"],
 ["waste","جمع‌آوری زباله، بازیافت و پسماند"],
 ["newcomers","خدمات تازه‌واردان و کمک‌های اجتماعی"],
 ["health","خدمات سلامت و شماره‌های ضروری"],
] as const;
export type ServiceTopic=typeof serviceTopics[number][0];
export const serviceArticlePath=(city:ServiceCity,topic:ServiceTopic)=>serviceCityPath(city)+"/"+topic;
export const serviceArticleTitle=(city:ServiceCity,topic:ServiceTopic)=>serviceTopics.find(t=>t[0]===topic)![1]+" در "+regionLabel(city);
export const serviceCityForState=(s:BrowseState)=>isServiceCity(s.city)&&["all","news","life"].includes(s.topic)&&!s.day&&!s.q&&s.page===1?s.city:undefined;
export const showCityServicesDirectory=(s:BrowseState)=>s.topic==="life"&&s.city==="all"&&!s.day&&!s.q&&s.page===1;
export function serviceGroups(order:readonly Region[]){
 const result:{province:Region;cities:ServiceCity[]}[]=[];
 for(const city of order){if(!isServiceCity(city))continue;const province=regionParent(city)!;let group=result.find(x=>x.province===province);if(!group){group={province,cities:[]};result.push(group)}group.cities.push(city)}
 return result;
}
