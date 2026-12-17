import type {ServiceCity} from "./city-services-navigation";
import {localCityData} from "./local-directory-data";

// Statistics Canada, Table 11-10-0066-01. 2023-base, current CAD, 2025,
// total annual threshold for the reference family (two adults and two children).
// Where a CMA is not separately listed, use the explicitly identified MBM population group.
export type Basket={annual:number;region:string;grouped?:true};
const named=(annual:number,region:string):Basket=>({annual,region});
const bcMedium:Basket={annual:59363,region:"مناطق شهری ۱۰۰ تا ۴۹۹ هزار نفر بریتیش کلمبیا",grouped:true};
const onLarge:Basket={annual:55434,region:"مناطق شهری ۵۰۰ هزار نفر و بیشتر انتاریو",grouped:true};
const onMedium:Basket={annual:54744,region:"مناطق شهری ۱۰۰ تا ۴۹۹ هزار نفر انتاریو",grouped:true};
export const basketByCity:Record<ServiceCity,Basket>={
 vancouver:named(64351,"ونکوور"),toronto:named(62880,"تورنتو"),
 ottawa:named(58803,"اتاوا–گتینو (بخش انتاریو)"),calgary:named(59153,"کلگری"),
 edmonton:named(58876,"ادمونتون"),montreal:named(50287,"مونترال"),
 victoria:bcMedium,kelowna:bcMedium,nanaimo:bcMedium,
 hamilton:named(59504,"همیلتون–برلینگتون"),london:onLarge,"kitchener-waterloo":onLarge,windsor:onMedium,
 "quebec-city":named(49394,"کبک"),winnipeg:named(55813,"وینیپگ"),
 saskatoon:named(55881,"ساسکاتون"),regina:named(55765,"رجاینا"),
 halifax:named(54855,"هلیفکس"),moncton:named(55159,"مانکتون"),
 fredericton:named(54161,"فردریکتون"),"st-johns":named(53849,"سنت جانز")
};
export const basketMonthly=(city:ServiceCity)=>Math.round(basketByCity[city].annual/12);
export const rentDifferenceFromVancouver=(city:ServiceCity)=>localCityData.vancouver.rent-localCityData[city].rent;
export const latestRentRelease="https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm";
export const basketFamilySource="https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1110010401";
export const populationSource="https://www150.statcan.gc.ca/n1/daily-quotidien/220209/t002a-eng.htm";
export const basketMethodSource="https://www150.statcan.gc.ca/n1/daily-quotidien/261104/dq261104e-eng.htm";
export const q3PublishedRents:Partial<Record<ServiceCity,number>>={vancouver:3050,toronto:2680,victoria:2630,ottawa:2380};
export const livingConsiderations:Record<ServiceCity,string>={
 vancouver:"اگر محل کار نزدیک مسیر اسکای‌ترین است، گزینه‌های سکونت در شهرهای مترو ونکوور را هم بررسی کنید؛ هزینه رفت‌وآمد، پارکینگ و مسافت واقعی ممکن است بخشی از تفاوت اجاره را خنثی کند.",
 toronto:"در منطقه تورنتوی بزرگ، قبل از انتخاب واحد، مسیر TTC یا حمل‌ونقل منطقه‌ای تا محل کار، هزینه پارکینگ و مدت رفت‌وآمد میان شهرهای اطراف را مقایسه کنید.",
 ottawa:"دسترسی به محل کار، ایستگاه‌های حمل‌ونقل و نیاز به انگلیسی یا فرانسه در شغل موردنظر را بررسی کنید. آمار اجاره مربوط به بخش انتاریوی منطقه اتاوا–گتینو است، نه گتینو در کبک.",
 calgary:"اگر محل کار از مرکز شهر فاصله دارد، مجموع هزینه خودرو یا دسترسی به CTrain را بسنجید. در بودجه واحدهای اجاره‌ای، گرمایش زمستانی و پارکینگ را جداگانه لحاظ کنید.",
 edmonton:"برای کار یا تحصیل در بخش‌های مختلف شهر، فاصله تا LRT و اتوبوس و زمان سفر زمستانی را بررسی کنید. هزینه گرمایش و شرایط پارکینگ را از صاحبخانه بپرسید.",
 montreal:"دسترسی به مترو و اتوبوس و نیاز به زبان فرانسه در کار، خدمات و زندگی روزمره را بررسی کنید. قوانین اجاره و برنامه‌های استانی کبک را جداگانه بخوانید.",
 victoria:"زمان سفر با اتوبوس، فاصله تا محل کار در شهرهای اطراف و هزینه سفرهای گاه‌به‌گاه به سرزمین اصلی را در نظر بگیرید.",
 kelowna:"دسترسی به محل کار در بخش‌های مختلف اوکاناگان، حمل‌ونقل عمومی، نیاز احتمالی به خودرو و تفاوت گرمایش و سرمایش ساختمان‌ها را بررسی کنید.",
 nanaimo:"پیش از انتخاب محل، مسیر اتوبوس و دسترسی به محل کار و خدمات را بررسی کنید. اگر به سفر به سرزمین اصلی نیاز دارید، زمان و هزینه آن را هم حساب کنید.",
 hamilton:"برای شاغلان منطقه همیلتون–برلینگتون یا افرادی که به تورنتو رفت‌وآمد می‌کنند، هزینه و زمان سفر روزانه را جدا از اجاره بسنجید.",
 london:"محل کار، مسیر اتوبوس و فاصله تا مراکز آموزشی و درمانی را قبل از انتخاب خانه بررسی کنید؛ هزینه گرمایش زمستانی و پارکینگ ممکن است متفاوت باشد.",
 "kitchener-waterloo":"اگر بین کیچنر، واترلو و کمبریج رفت‌وآمد می‌کنید، دسترسی به ION، اتوبوس یا خودرو و زمان سفر را مقایسه کنید.",
 windsor:"محل کار و مسیرهای اتوبوس را با نشانی خانه مقایسه کنید. اگر کار به خودرو نیاز دارد، هزینه کامل بیمه، سوخت و نگهداری را لحاظ کنید.",
 "quebec-city":"برای کار و خدمات روزمره، زبان فرانسه و دسترسی به اتوبوس را در نظر بگیرید. گرمایش زمستانی و شرایط قرارداد کبک را از قبل بررسی کنید.",
 winnipeg:"پیش از سکونت، فاصله تا محل کار و مسیر اتوبوس زمستانی را بررسی کنید؛ هزینه گرمایش و تجهیزات زمستانی را در بودجه بگنجانید.",
 saskatoon:"بررسی کنید محل کار و خدمات محلی با اتوبوس قابل دسترسی‌اند یا به خودرو نیاز دارید؛ بودجه زمستان و هزینه‌های جانبی مسکن را حساب کنید.",
 regina:"قبل از انتخاب واحد، فاصله تا محل کار، دسترسی به اتوبوس و نیاز به خودرو را بسنجید. هزینه گرمایش در قرارداد و بودجه زمستان اهمیت دارد.",
 halifax:"در منطقه هلیفکس، زمان رفت‌وآمد با اتوبوس و در صورت نیاز کشتی شهری و هزینه گرمایش واحد را بررسی کنید؛ آدرس‌های اطراف بندر را جدا مقایسه کنید.",
 moncton:"دسترسی به محل کار در مانکتون، دیپ یا ریوروِیو و نیاز به انگلیسی یا فرانسه در شغل را بررسی کنید؛ هزینه خودرو و مسیر اتوبوس را بسنجید.",
 fredericton:"محل کار یا دانشگاه، مسیر اتوبوس و فاصله بین دو سوی رودخانه را بررسی کنید؛ هزینه گرمایش و امکان رفت‌وآمد در زمستان را جدا حساب کنید.",
 "st-johns":"برای انتخاب محل سکونت، زمان سفر در مسیرهای اتوبوس، شرایط زمستانی، گرمایش و فاصله تا محل کار یا خدمات درمانی را بررسی کنید."
};
