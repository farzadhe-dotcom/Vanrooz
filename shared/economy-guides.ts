import type {BrowseState} from "./browse";

export const economyGuideTitle="راهنمای کار و امور مالی در کانادا";
export const economyGuideIntro="راهنمای فارسی برای آشنایی با کاریابی، حقوق کار، مالیات، پس‌انداز و راه‌اندازی کسب‌وکار در کانادا.";
export const economyGuideReviewedOn="2026-12-15";
export const economyGuidePath=(id:string)=>"/guides/economy/"+encodeURIComponent(id);
type Entry={id:string;title:string;note?:string};
export type EconomyGuide=Entry&{articlePath:string};
const index:{title:string;guides:Entry[]}[]=[];
export const economyGuideGroups=index.map(group=>({...group,guides:group.guides.map(g=>({...g,articlePath:economyGuidePath(g.id)}))}));
export const allEconomyGuides=economyGuideGroups.flatMap(group=>group.guides);
export const getEconomyGuide=(id:string)=>allEconomyGuides.find(g=>g.id===id);
export const showEconomyGuides=(s:BrowseState)=>s.topic==="economy"&&s.city==="all"&&!s.day&&!s.q&&s.page===1;
