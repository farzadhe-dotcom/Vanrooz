// Regions with evergreen city guides. Kept separate from editorial section
// quotas: existing news is indexed from its headline, without migration.
export const addedRegionGroups = [
 {province:["bc","بریتیش کلمبیا"],cities:[["victoria","ویکتوریا"],["kelowna","کلونا"],["nanaimo","نانایمو"]]},
 {province:["ontario","انتاریو"],cities:[["hamilton","همیلتون"],["london","لندن (انتاریو)"],["kitchener-waterloo","کیچنر و واترلو"],["windsor","ویندزور"]]},
 {province:["quebec","کبک"],cities:[["quebec-city","کبک‌سیتی"]]},
 {province:["manitoba","منیتوبا"],cities:[["winnipeg","وینیپگ"]]},
 {province:["saskatchewan","ساسکاچوان"],cities:[["saskatoon","ساسکاتون"],["regina","رجاینا"]]},
 {province:["nova-scotia","نوا اسکوشیا"],cities:[["halifax","هلیفکس"]]},
 {province:["new-brunswick","نیوبرانزویک"],cities:[["moncton","مانکتون"],["fredericton","فردریکتون"]]},
 {province:["newfoundland-labrador","نیوفاندلند و لابرادور"],cities:[["st-johns","سنت جانز"]]},
] as const;
type AddedCityTuple=typeof addedRegionGroups[number]["cities"][number];
export type AddedCity=AddedCityTuple[0];
export const addedCities:AddedCityTuple[]=addedRegionGroups.flatMap<AddedCityTuple>(g=>g.cities);
export const addedProvinces=addedRegionGroups.slice(3).map(g=>g.province);
export const isAddedCity=(id:string):id is AddedCity=>addedCities.some(c=>c[0]===id);
export const isAddedRegion=(id:string)=>isAddedCity(id)||addedProvinces.some(p=>p[0]===id);
export const addedCityName=(id:AddedCity)=>addedCities.find(c=>c[0]===id)![1];
export const addedGuideTitle=(id:AddedCity)=>(id==="london"?"لندن":addedCityName(id))+"‌گردی";
export const addedGuidePath=(id:AddedCity)=>"/guides/"+id;
export const addedCityParent=(id:AddedCity)=>addedRegionGroups.find(g=>g.cities.some(c=>c[0]===id))!.province[0];
