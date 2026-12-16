import {addedCities,addedProvinces,addedCityParent,isAddedCity} from "./expanded-regions";
import type { Article } from "./schema";
import type { Section } from "./sections";
export const regions = [
 ["all","سراسر کانادا"],["vancouver","مترو ونکوور"],["bc","بریتیش کلمبیا"],
 ["toronto","تورنتو بزرگ"],["ontario","انتاریو"],["ottawa","اتاوا"],["alberta","آلبرتا"],["calgary","کلگری"],["edmonton","ادمونتون"],["quebec","کبک"],["montreal","مونترال بزرگ"],["other","سایر مناطق"],...addedProvinces,...addedCities
] as const;
export type Region = typeof regions[number][0];
export const regionLabel = (r: Region) => regions.find(([id])=>id===r)![1];
const legacy: Record<string,Region> = { canada:"all" };
export function validRegion(value: string | null): Region {
 return regions.find(([id])=>id===value)?.[0] || (value && Object.prototype.hasOwnProperty.call(legacy,value) ? legacy[value] : "all");
}
type RegionalArticle = Pick<Article,"section"|"headline"|"sourceName"|"sourceUrl">;
const sectionRegion: Partial<Record<Section,Region>> = {vancouver:"vancouver",toronto:"toronto",calgary:"calgary",edmonton:"edmonton",ottawa:"ottawa",montreal:"montreal"};
const parent: Partial<Record<Region,Region>> = {vancouver:"bc",toronto:"ontario",ottawa:"ontario",calgary:"alberta",edmonton:"alberta",montreal:"quebec"};
for(const [city] of addedCities)parent[city]=addedCityParent(city);
export const regionParent=(id:Region)=>parent[id];
// Only explicit headline locations and established editorial sections are used.
// Provincial government sources additionally establish provincial coverage, not a metro location.
const normalize = (s:string) => s.normalize("NFKC").replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[‌–—-]/g," ").replace(/\s+/g," ").trim();
const places: [Region,string,RegExp][] = [
 ["vancouver","مترو ونکوور",/مترو ونکوور|ونکوور بزرگ|\bmetro vancouver\b/i],
 ["vancouver","نورث ونکوور",/نورث ونکوور|ونکوور شمالی|\bnorth vancouver\b/i],
 ["vancouver","وست ونکوور",/وست ونکوور|ونکوور غربی|\bwest vancouver\b/i],
 ["vancouver","ونکوور",/ونکوور(?!\s*(?:آیلند|آی لند|شمالی|غربی|بزرگ))|\bvancouver\b(?!\s+island)/i],
 ["vancouver","برنابی",/برنابی|\bburnaby\b/i],
 ["vancouver","ریچموند",/ریچموند(?!\s*هیل)|\brichmond\b(?!\s+hill)/i],
 ["vancouver","سوری",/ساری|سوری(?=\s*(?:،|در|کانادا|بریتش|بریتیش|$))|\bsurrey\b/i],
 ["vancouver","کوکیتلام",/کوکیتلام|کوکویتلام|\bcoquitlam\b/i],
 ["vancouver","پورت کوکیتلام",/پورت کوکیتلام|\bport coquitlam\b/i],
 ["vancouver","پورت مودی",/پورت مودی|\bport moody\b/i],
 ["vancouver","نیو وست‌مینستر",/نیو\s*وست\s*مینستر|\bnew westminster\b/i],
 ["vancouver","دلتا",/شهر دلتا|\bdelta,?\s+(?:b\.?c\.?|british columbia)\b/i],
 ["vancouver","لنگلی",/لنگلی|\blangley\b/i],
 ["vancouver","میپل ریج",/میپل ریج|\bmaple ridge\b/i],
 ["vancouver","وایت راک",/وایت راک|\bwhite rock\b/i],
 ["vancouver","پیت میدوز",/پیت میدوز|\bpitt meadows\b/i],
 ["vancouver","بوئن آیلند",/بوئن آیلند|\bbowen island\b/i],
 ["vancouver","آنمور",/آنمور|\banmore\b/i],
 ["vancouver","بلکارا",/بلکارا|\bbelcarra\b/i],
 ["vancouver","لاینز بی",/لاینز بی|\blions bay\b/i],
 ["vancouver","تساواسن",/تساواسن|تساوواسن|\btsawwassen\b/i],
 ["bc","جزیره ونکوور",/جزیره ونکوور|ونکوور آیلند|\bvancouver island\b/i],
 ["victoria","ویکتوریا",/ویکتوریا|\bvictoria,?\s+(?:b\.?c\.?|british columbia)\b/i],
 ["kelowna","کلونا",/کلونا|\bkelowna\b/i],
 ["nanaimo","نانایمو",/نانایمو|\bnanaimo\b/i],
 ["bc","کملوپس",/کملوپس|کملوپز|\bkamloops\b/i],
 ["bc","ابوتسفورد",/ابوتسفورد|آبوتسفورد|\babbotsford\b/i],
 ["bc","چیلی‌وک",/چیلی\s*وک|\bchilliwack\b/i],
 ["bc","پرینس جورج",/پرینس جورج|\bprince george\b/i],
 ["bc","اوکاناگان",/اوکاناگان|\bokanagan\b/i],
 ["bc","بریتیش کلمبیا",/بریتیش کلمبیا|بریتیش کولامبیا|\bbritish columbia\b/i],
 ["toronto","تورنتو بزرگ",/تورنتو بزرگ|منطقه بزرگ تورنتو|\bgreater toronto(?: area)?\b|\bGTA\b/],
 ["toronto","تورنتو",/تورنتو|\btoronto\b/i],
 ["toronto","میسیساگا",/میسیساگا|میسیساگوا|\bmississauga\b/i],
 ["toronto","برمپتون",/برمپتون|برامپتون|\bbrampton\b/i],
 ["toronto","مارکام",/مارکام|\bmarkham\b/i],
 ["toronto","وان",/شهر وان|\bvaughan\b/i],
 ["toronto","ریچموندهیل",/ریچموند\s*هیل|\brichmond hill\b/i],
 ["toronto","اوکویل",/اوکویل|\boakville\b/i],
 ["toronto","برلینگتون",/برلینگتون|\bburlington,?\s+(?:ontario|on)\b/i],
 ["toronto","آجاکس",/آجاکس|\bajax\b/i],
 ["toronto","پیکرینگ",/پیکرینگ|\bpickering\b/i],
 ["toronto","اوشاوا",/اوشاوا|\boshawa\b/i],
 ["toronto","ویتبی",/ویتبی|\bwhitby\b/i],
 ["toronto","میلتون",/میلتون|\bmilton,?\s+(?:ontario|on)\b/i],
 ["toronto","نیومارکت",/نیو\s*مارکت|\bnewmarket\b/i],
 ["toronto","آرورا",/آرورا|\baurora,?\s+(?:ontario|on)\b/i],
 ["toronto","اسکاربرو",/اسکاربرو|\bscarborough\b/i],
 ["toronto","اتوبیکو",/اتوبیکو|\betobicoke\b/i],
 ["ottawa","اتاوا",/اتاوا|\bottawa\b/i],
 ["hamilton","همیلتون",/همیلتون|\bhamilton,?\s+(?:ontario|on)\b/i],
 ["london","لندن (انتاریو)",/لندن\s*\(?\s*(?:،\s*)?انتاریو|\blondon,?\s+(?:ontario|on)\b/i],
 ["kitchener-waterloo","واترلو",/واترلو|\bwaterloo\b/i],
 ["kitchener-waterloo","کیچنر",/کیچنر|\bkitchener\b/i],
 ["windsor","ویندزور",/ویندزور|وینزر|\bwindsor,?\s+(?:ontario|on)\b/i],
 ["ontario","انتاریو",/انتاریو|\bontario\b/i],
 ["calgary","کلگری",/کلگری|\bcalgary\b/i],
 ["edmonton","ادمونتون",/ادمونتون|\bedmonton\b/i],
 ["alberta","رد دیر",/رد دیر|\bred deer\b/i],
 ["alberta","لث‌بریج",/لث\s*بریج|لثبریج|\blethbridge\b/i],
 ["alberta","آلبرتا",/آلبرتا|البرتا|\balberta\b/i],
 ["montreal","مونترال بزرگ",/مونترال بزرگ|\bgreater montr[eé]al\b/i],
 ["montreal","مونترال",/مونترال|\bmontr[eé]al\b/i],
 ["montreal","لاوال",/لاوال|\blaval\b/i],
 ["montreal","لونگوی",/لونگوی|لونگویل|\blongueuil\b/i],
 ["montreal","بروسار",/بروسار|\bbrossard\b/i],
 ["montreal","بوشرویل",/بوشرویل|\bboucherville\b/i],
 ["montreal","سن‌برونو",/سن[ -]?برونو|\bsaint[ -]bruno\b/i],
 ["montreal","پوینت کلر",/پوینت کلر|\bpointe[ -]claire\b/i],
 ["quebec","گتینو",/گتینو|\bgatineau\b/i],
 ["quebec-city","کبک‌سیتی",/کبک\s*سیتی|شهر کبک|\bqu[eé]bec city\b/i],
 ["quebec","کبک",/کبک|\bqu[eé]bec\b/i],
 ["manitoba","منیتوبا",/منیتوبا|مانیتوبا|\bmanitoba\b/i],
 ["winnipeg","وینیپگ",/وینیپگ|\bwinnipeg\b/i],
 ["saskatchewan","ساسکاچوان",/ساسکاچوان|\bsaskatchewan\b/i],
 ["regina","رجاینا",/رجاینا|ریجاینا|\bregina\b/i],
 ["saskatoon","ساسکاتون",/ساسکاتون|\bsaskatoon\b/i],
 ["nova-scotia","نوا اسکوشیا",/نوا اسکوشیا|\bnova scotia\b/i],
 ["halifax","هلیفکس",/هلیفکس|هالیفاکس|\bhalifax\b/i],
 ["new-brunswick","نیوبرانزویک",/نیو\s*برانزویک|\bnew brunswick\b/i],
 ["newfoundland-labrador","نیوفاندلند و لابرادور",/نیوفاندلند|لابرادور|\bnewfoundland\b|\blabrador\b/i],
 ["moncton","مانکتون",/مانکتون|مونکتون|\bmoncton\b/i],
 ["fredericton","فردریکتون",/فردریکتون|فردریک تون|\bfredericton\b/i],
 ["st-johns","سنت جانز",/سنت جانز|سنت جان‌ز|\bst\.?\s+john[’']s\b/i],
 ["other","جزیره پرنس ادوارد",/پرنس ادوارد|\bprince edward island\b/i],
 ["other","یوکان",/یوکان|\byukon\b/i],
 ["other","نوناووت",/نوناووت|نونانووت|\bnunavut\b/i],
 ["other","قلمروهای شمال غربی",/قلمروهای شمال غربی|\bnorthwest territories\b/i],
];
function headlinePlaces(headline:string) {
 const h=normalize(headline);
 // Remove longer compound names before scanning their shorter ambiguous fragments.
 const cleaned=h.replace(/جزیره ونکوور|ونکوور آیلند|\bvancouver island\b/gi," ");
 return places.filter(([r,label,re])=>re.test(label==="ونکوور" ? cleaned : h)).filter(([r,label])=>
  !(label==="ونکوور" && /نورث ونکوور|وست ونکوور|ونکوور شمالی|ونکوور غربی|مترو ونکوور|\b(?:north|west|metro) vancouver\b/i.test(h)) &&
  !(label==="کوکیتلام" && /پورت کوکیتلام|\bport coquitlam\b/i.test(h)) &&
  !(label==="تورنتو" && /تورنتو بزرگ|\bgreater toronto\b/i.test(h)) &&
  !(label==="مونترال" && /مونترال بزرگ|\bgreater montr[eé]al\b/i.test(h)) &&
  !(label==="کبک" && /کبک\s*سیتی|شهر کبک|\bqu[eé]bec city\b/i.test(h)));
}
export function articleRegions(a: RegionalArticle): Set<Region> {
 const result = new Set<Region>();
 const found=headlinePlaces(a.headline);
 const stored=sectionRegion[a.section];
 // Old Vancouver routing could confuse Richmond Hill or Vancouver Island.
 const falseMetro=stored==="vancouver" && !found.some(([r])=>r==="vancouver") && found.some(([r])=>r==="toronto"||r==="ottawa"||r==="calgary"||r==="edmonton"||r==="montreal"||r==="bc"||r==="quebec"||isAddedCity(r)||addedProvinces.some(p=>p[0]===r));
 if(stored && !falseMetro)result.add(stored);
 for(const [r] of found)result.add(r);
 if(a.sourceName.includes("دولت بریتیش کلمبیا") || (a.sourceUrl && new URL(a.sourceUrl).hostname==="news.gov.bc.ca"))result.add("bc");
 for(const r of [...result])if(parent[r])result.add(parent[r]!);
 // Preserve the existing other-regions aggregate for older links.
 if(addedProvinces.some(([id])=>result.has(id)))result.add("other");
 return result;
}
export function matchesRegion(a:RegionalArticle,r:Region){return r==="all"||articleRegions(a).has(r);}
export function articlePlace(a:RegionalArticle):string {
 const found=headlinePlaces(a.headline);
 const names=[...new Set(found.filter(([r,label])=> !(label===regionLabel(r) && found.some(([other,name])=> (other===r||parent[other]===r)&&name!==label))).map(([,label])=>label))];
 if(names.length===1)return names[0];
 if(names.length>1)return names.slice(0,2).join(" و ");
 const known:Partial<Record<Section,string>>={vancouver:"مترو ونکوور",toronto:"تورنتو بزرگ",calgary:"کلگری",edmonton:"ادمونتون",ottawa:"اتاوا",montreal:"مونترال"};
 return known[a.section] || (articleRegions(a).has("bc")?"بریتیش کلمبیا":"کانادا");
}

