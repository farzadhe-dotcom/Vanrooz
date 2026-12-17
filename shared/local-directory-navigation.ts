import {cityServiceIds,isServiceCity,serviceGroups,type ServiceCity} from "./city-services-navigation";
import {regionLabel,type Region} from "./regions";
import type {BrowseState} from "./browse";
export {cityServiceIds,isServiceCity,serviceGroups,type ServiceCity};
export const localDirectoryPath="/guides/local";
export const localDirectoryTitle="راهنماهای کاربردی شهرها";
export const localDirectoryIntro="کسب‌وکارهای ایرانی، محله‌های مناسب بررسی برای سکونت، مقایسه هزینه زندگی، آفرهای فروشگاه‌ها، فرصت‌های شغلی و انجمن‌های ایرانی؛ به تفکیک شهرهای کانادا.";
export const localTopics=[
 ["businesses","دایرکتوری کسب‌وکارهای ایرانی و فارسی‌زبان"],
 ["neighbourhoods","معرفی محله‌ها برای سکونت"],
 ["cost-of-living","مقایسه هزینه زندگی و شرایط سکونت"],
 ["deals","تخفیف‌ها و حراج‌های فروشگاه‌ها"],
 ["jobs","فرصت‌های شغلی به تفکیک شهر"],
 ["community","انجمن‌ها و اجتماعات ایرانی"],
] as const;
export type LocalTopic=typeof localTopics[number][0];
export function isLocalTopic(value:string):value is LocalTopic{return localTopics.some(t=>t[0]===value)}
export const localTopicTitle=(topic:LocalTopic)=>localTopics.find(t=>t[0]===topic)![1];
export const localTopicPath=(topic:LocalTopic)=>localDirectoryPath+"/"+topic;
export const localCityPath=(city:ServiceCity)=>localDirectoryPath+"/city/"+city;
export const localCityTopicPath=(city:ServiceCity,topic:LocalTopic)=>localTopicPath(topic)+"/"+city;
export const localCityTitle=(city:ServiceCity)=>localDirectoryTitle+" — "+regionLabel(city);
export const localCityForState=(s:BrowseState)=>isServiceCity(s.city)&&["all","news","life","economy"].includes(s.topic)&&!s.day&&!s.q&&s.page===1?s.city:undefined;
