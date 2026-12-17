import {type ServiceCity} from "./local-directory-navigation";
import {regionParent} from "./regions";
import {flippSource} from "./local-directory-data";

export const flippHelp="https://help.flipp.com/hc/en-ca/articles/24402324222484-How-to-Use-Flipp-com-to-Find-Savings-and-Deals";
export const flippLocationHelp="https://help.flipp.com/hc/en-ca/articles/24405076913684-Why-Is-This-Flyer-Different-from-The-Flyer-In-Store";

// Only verified dedicated city landing pages. In other cities the official
// postal-code picker is the stable route; do not invent city URL slugs.
const cityFlyers:Partial<Record<ServiceCity,string>>={
 vancouver:"https://flipp.com/amp/en-ca/vancouver-bc/flyers",
 toronto:"https://flipp.com/amp/en-ca/toronto-on/flyers",
 victoria:"https://flipp.com/amp/en-ca/victoria-bc/flyers",
 ottawa:"https://flipp.com/amp/en-ca/ottawa-on/flyers",
 halifax:"https://flipp.com/amp/en-ca/halifax-ns/flyers",
 hamilton:"https://flipp.com/amp/en-ca/hamilton-on/flyers",
 london:"https://flipp.com/amp/en-ca/london-on/flyers",
 windsor:"https://flipp.com/amp/en-ca/windsor-on/flyers?reebee=true",
 montreal:"https://flipp.com/amp/en-ca/montreal-qc/flyers",
 "quebec-city":"https://flipp.com/amp/en-ca/quebec-qc/flyers",
 winnipeg:"https://flipp.com/amp/en-ca/winnipeg-mb/flyers",
 saskatoon:"https://flipp.com/amp/en-ca/Saskatoon-SK/flyers",
 fredericton:"https://flipp.com/amp/en-ca/fredericton-nb/flyers?reebee=true",
};
export const cityFlyer=(city:ServiceCity)=>({url:cityFlyers[city]||flippSource,dedicated:!!cityFlyers[city]});
export const dealCategories=[
 ["groceries","مواد غذایی و سوپرمارکت"],["general","خرید عمومی و عمده"],["personal","بهداشت و لوازم شخصی"],["home","خانه، ابزار و خودرو"],["electronics","الکترونیک و لوازم دیجیتال"],
] as const;
export type DealCategory=typeof dealCategories[number][0];
type StoreDeal={name:string;category:DealCategory;url:string;description:string;label?:string};
const store=(name:string,category:DealCategory,url:string,description:string,label?:string):StoreDeal=>({name,category,url,description,label});
const common=[
 store("Walmart","general","https://www.walmart.ca/en/shop/weekly-flyer-features/6000196190101","فلایر هفتگی مواد غذایی، پوشاک و اقلام مصرفی خانه."),
 store("Costco","general","https://www.costco.ca/o/-/coupons","پیشنهادهای انبار و خرید عمده؛ شرایط عضویت و شعبه را بررسی کنید."),
 store("Giant Tiger","general","https://www.gianttiger.com/collections/flyers-and-deals","فلایر و پیشنهادهای خرید روزمره و پوشاک؛ حضور شعبه را بررسی کنید."),
 store("Canadian Tire","home","https://www.canadiantire.ca/en/flyer.html","فلایر ابزار، لوازم خانه، خودرو و کالاهای فصلی."),
 store("Home Depot","home","https://www.homedepot.ca/en/home/warehouse-value-and-specials.html","پیشنهادهای لوازم تعمیرات، خانه و ابزار؛ موجودی فروشگاه را بررسی کنید."),
 store("Best Buy","electronics","https://www.bestbuy.ca/en-ca/collection/shop-all-deals/16074","پیشنهادهای لپ‌تاپ، تلویزیون، موبایل و لوازم دیجیتال؛ فروشنده و شرایط کالا را بررسی کنید."),
];
const nofrills=store("No Frills","groceries","https://www.nofrills.ca/en/collection/deals-centre","آفرهای مواد غذایی؛ تفاوت قیمت و شرایط امتیاز در جزئیات پیشنهاد مشخص است.");
const superstore=store("Real Canadian Superstore","groceries","https://www.realcanadiansuperstore.ca/en/collection/deals-centre","تخفیف‌های خرید هفتگی و کالاهای خانگی؛ فروشگاه را انتخاب کنید.");
const saveon=store("Save-On-Foods","groceries","https://www.saveonfoods.com/circular","فلایر و پیشنهادهای مواد غذایی؛ شرایط More Rewards در همان پیشنهاد ذکر می‌شود.");
const freshco=store("FreshCo","groceries","https://www.freshco.com/flyer","فلایر منطقه‌ای؛ شعبه و بازه زمانی را تغییر دهید.");
const safeway=store("Safeway","groceries","https://www.safeway.ca/flyer","فلایر هفتگی خواربار؛ فروشگاه خود را انتخاب کنید.");
const sobeys=store("Sobeys","groceries","https://www.sobeys.com/flyer","فلایر مواد غذایی؛ تاریخ و شعبه در منبع مشخص است.");
const tntBC=store("T&T Supermarket","groceries","https://www.tntsupermarket.com/store-flyer?location=BC","فلایر مواد غذایی آسیایی، میوه، سبزی و محصولات منتخب منطقه بریتیش کلمبیا.");
const thrifty=store("Thrifty Foods","groceries","https://shop.thriftyfoods.com/weekly-flyer","فلایر مواد غذایی؛ به‌ویژه برای بررسی شعب ونکوور آیلند.");
const coop=store("Calgary Co-op","groceries","https://www.calgarycoop.com/links/","از بخش Weekly Flyer Savings وارد آفرهای محلی شوید.","مشاهده پیوند فلایر");
const foodbasics=store("Food Basics","groceries","https://www.foodbasics.ca/","فلایر و تخفیف‌های استان انتاریو؛ از منوی Flyer و انتخاب فروشگاه وارد شوید.","وب‌سایت و فلایر");
const metro=store("Metro","groceries","https://www.metro.ca/en/","پیشنهادهای خواربار؛ شعبه و فلایر منطقه را از وب‌سایت انتخاب کنید.","وب‌سایت و فلایر");
const maxi=store("Maxi","groceries","https://www.maxi.ca/fr/collection/my-shop-deals","تخفیف‌های مواد غذایی در کبک؛ فروشگاه را انتخاب کنید.");
const superc=store("Super C","groceries","https://www.superc.ca/en","فلایر فروشگاه‌های کبک؛ از بخش Flyer یا Circulaire استفاده کنید.","وب‌سایت و فلایر");
const iga=store("IGA","groceries","https://commerce.iga.net/en/flyer","فلایر رسمی مواد غذایی در کبک؛ شعبه را بررسی کنید.");
const atlantic=store("Atlantic Superstore","groceries","https://www.atlanticsuperstore.ca/en/collection/all-offers-deals","پیشنهادهای منطقه آتلانتیک؛ فروشگاه در استان خود را انتخاب کنید.");
const shoppers=store("Shoppers Drug Mart","personal","https://www.shoppersdrugmart.ca/en/promotions","تخفیف‌های بهداشتی، آرایشی و کالاهای روزمره؛ شرایط امتیاز و حداقل خرید را ببینید.");
const pharmaprix=store("Pharmaprix","personal","https://www.pharmaprix.ca/en/promotions","پیشنهادهای بهداشت، زیبایی و کالاهای روزمره در کبک؛ شرایط امتیاز را بررسی کنید.");
const londonDrugs=store("London Drugs","personal","https://www.londondrugs.com/flyer","فلایر بهداشت، خانه و الکترونیک در شعب غرب کانادا.");
export function storesForCity(city:ServiceCity):StoreDeal[]{
 const p=regionParent(city);
 let groceries:StoreDeal[]=[];
 if(p==="bc") groceries=[saveon,superstore,nofrills,freshco,safeway,...(city==="vancouver"?[tntBC]:[]),...(city==="victoria"||city==="nanaimo"?[thrifty]:[])];
 else if(p==="alberta") groceries=[saveon,superstore,nofrills,freshco,safeway,sobeys,...(city==="calgary"?[coop]:[])];
 else if(p==="ontario") groceries=[nofrills,superstore,foodbasics,metro,freshco,sobeys];
 else if(p==="quebec") groceries=[maxi,superc,iga,metro];
 else if(p==="manitoba"||p==="saskatchewan") groceries=[superstore,nofrills,freshco,safeway,sobeys,saveon];
 else if(p==="newfoundland-labrador") groceries=[sobeys,nofrills];
 else groceries=[atlantic,sobeys,nofrills];
 return [...groceries,...common.filter(s=>s.name!=="Giant Tiger"||p!=="bc"),...(p==="quebec"?[pharmaprix]:[shoppers]),...((p==="bc"||p==="alberta"||p==="saskatchewan"||p==="manitoba")?[londonDrugs]:[])];
}
export const canadaDealStores=[...common,nofrills,superstore,sobeys,shoppers];
