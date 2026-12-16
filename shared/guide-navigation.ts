import {immigrationGuideTitle,immigrationGuideIntro} from "./immigration-guides";
import {lifeGuideTitle,lifeGuideIntro} from "./life-guides";
import {economyGuideTitle,economyGuideIntro} from "./economy-guides";
export const guideNavigation = {
 immigration:{path:"/guides/immigration",label:"راهنمای مهاجرت",title:immigrationGuideTitle,intro:immigrationGuideIntro},
 economy:{path:"/guides/economy",label:"راهنمای کار و امور مالی",title:economyGuideTitle,intro:economyGuideIntro},
 life:{path:"/guides/life",label:"راهنمای زندگی در کانادا",title:lifeGuideTitle,intro:lifeGuideIntro}
} as const;
export type GuideTopic=keyof typeof guideNavigation;
export function isGuideTopic(id:string):id is GuideTopic{return id==="immigration"||id==="life"||id==="economy";}
