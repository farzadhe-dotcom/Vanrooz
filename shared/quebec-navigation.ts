import type {BrowseState} from "./browse";
import {guideNavigation} from "./guide-navigation";
export const quebecGuideLinks=[
 {path:guideNavigation.immigration.path+"#quebec",label:"راهنمای مهاجرت به کبک"},
 {path:guideNavigation.life.path+"#quebec",label:"راهنمای زندگی در کبک"},
 {path:guideNavigation.economy.path+"#quebec",label:"راهنمای اقتصاد، کار و امور مالی کبک"}
];
export const showQuebecGuideLinks=(s:BrowseState)=>(s.city==="quebec"||s.city==="montreal")&&!s.day&&!s.q&&s.page===1&&(s.topic==="all"||s.topic==="news"||s.topic==="immigration"||s.topic==="life"||s.topic==="economy");
