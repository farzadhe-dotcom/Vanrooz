import {browsePath} from "./browse";
import {menuRegions,topTopics,extraTopics,topicPath,topicLabel,type NavAvailability} from "./newsroom-home";
import {regionLabel,regionParent,type Region} from "./regions";
import {isAddedCity,addedGuidePath,addedGuideTitle} from "./expanded-regions";
import {guideNavigation} from "./guide-navigation";
import {cityServicesPath,cityServicesTitle,isServiceCity,serviceCityPath} from "./city-services-navigation";
import {localDirectoryPath,localDirectoryTitle,localCityPath,localTopics,localTopicPath} from "./local-directory-navigation";

export type MenuItem={label:string;path?:string;className?:string;children?:MenuItem[];region?:Region};
export type MenuGroup={title:string;items:MenuItem[]};
const tourism:Partial<Record<Region,string>>={vancouver:"ونکوورگردی",toronto:"تورنتوگردی",ottawa:"اتاواگردی",calgary:"کلگری‌گردی",edmonton:"ادمونتون‌گردی",montreal:"مونترال‌گردی"};
function cityItems(id:Region):MenuItem[]{
 const children:MenuItem[]=[{label:"اخبار "+regionLabel(id),path:browsePath({city:id}),className:"region-child"}];
 const title=tourism[id];
 if(title)children.push({label:title,path:"/guides/"+id,className:"region-child region-grandchild"});
 else if(isAddedCity(id))children.push({label:addedGuideTitle(id),path:addedGuidePath(id),className:"region-child region-grandchild"});
 if(isServiceCity(id))children.push(
  {label:cityServicesTitle,path:serviceCityPath(id),className:"region-child region-grandchild city-services-menu-link"},
  {label:localDirectoryTitle,path:localCityPath(id),className:"region-child region-grandchild local-directory-menu-link"});
 return children;
}
const siteLinks:MenuItem[]=[{label:"درباره ما",path:"/about"},{label:"تماس با ما",path:"/contact"},{label:"آرشیو تاریخی",path:"/?archive=1"}];
export function siteMenuGroups(available:NavAvailability,legacy=false):MenuGroup[]{
 if(legacy)return [{title:"",items:[{label:"صفحه اصلی",path:"/"},...siteLinks]}];
 const visible=menuRegions.filter(id=>id!=="other"||available.regions.includes(id));
 const regional=visible.filter(id=>!regionParent(id)).map(id=>{
  const cities=visible.filter(city=>regionParent(city)===id);
  return cities.length?{label:regionLabel(id),region:id,children:[{label:"اخبار "+regionLabel(id),path:browsePath({city:id})},...cities.map(city=>({label:regionLabel(city),region:city,children:cityItems(city)}))]}:{label:regionLabel(id),path:browsePath({city:id})};
 });
 return [
  {title:"بخش‌های سایت",items:[...topTopics,...extraTopics].filter(id=>id==="all"||id==="immigration"||id==="economy"||id==="life"||available.topics.includes(id)).map(id=>({label:topicLabel(id),path:topicPath(id)}))},
  {title:"راهنماها",items:[...Object.values(guideNavigation).map(g=>({label:g.label,path:g.path})),{label:cityServicesTitle,path:cityServicesPath},{label:localDirectoryTitle,children:[{label:"همه راهنماهای شهری",path:localDirectoryPath},...localTopics.map(([id,label])=>({label,path:localTopicPath(id)}))]}]},
  {title:"استان‌ها و شهرها",items:regional},
  {title:"پارسی ونکوور",items:siteLinks}
 ];
}
