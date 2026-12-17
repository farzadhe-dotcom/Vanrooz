// Search metadata for existing useful landing pages. Keep URLs, search filters and
// visible guide structure stable; never create keyword-only doorway pages.
import {type ServiceCity,type LocalTopic} from "../shared/local-directory-navigation";
import {localCityData} from "../shared/local-directory-data";
import {regionLabel} from "../shared/regions";

export const homeSeoTitle="اخبار ونکوور و کانادا به فارسی";
export const homeSeoDescription="آخرین اخبار ونکوور، بریتیش کلمبیا و کانادا به فارسی؛ رویدادهای ایرانی، مهاجرت، زندگی در کانادا، راهنمای شهری و کسب‌وکارهای فارسی‌زبان.";

export const guideLandingSeo:Record<string,{title:string;description:string}>={
 "/guides/immigration":{title:"راهنمای مهاجرت به کانادا",description:"راهنمای فارسی روش‌های مهاجرت به کانادا، اقامت دائم، اجازه کار و تحصیل، مراحل درخواست و پیوند به منابع رسمی دولت کانادا."},
 "/guides/life":{title:"زندگی در کانادا؛ راهنمای فارسی",description:"راهنمای کاربردی زندگی در کانادا؛ مسکن، خدمات شهری، حمل‌ونقل، سلامت، آموزش و اطلاعات ضروری برای تازه‌واردان با منابع رسمی."},
 "/guides/economy":{title:"کار، اقتصاد و امور مالی در کانادا",description:"راهنمای فارسی کاریابی در کانادا، استخدام، حقوق و دستمزد، مالیات، بانکداری، اعتبار مالی و مدیریت هزینه‌های زندگی با منابع معتبر."},
 "/guides/vancouver":{title:"ونکوورگردی؛ جاهای دیدنی و تفریحات ونکوور",description:"راهنمای فارسی ونکوورگردی، جاهای دیدنی، پارک‌ها، ساحل‌ها، موزه‌ها، تفریحات و گردش در مترو ونکوور همراه با منابع رسمی."},
 "/guides/toronto":{title:"تورنتوگردی؛ جاهای دیدنی و تفریحات تورنتو",description:"راهنمای فارسی جاذبه‌ها، پارک‌ها، موزه‌ها، تفریحات و گردشگری در تورنتو بزرگ، با پیوند به منابع رسمی برای برنامه‌ریزی بازدید."},
 "/guides/montreal":{title:"مونترال‌گردی؛ جاذبه‌ها و تفریحات",description:"راهنمای فارسی جاهای دیدنی، موزه‌ها، پارک‌ها، گردش و تفریحات مونترال بزرگ همراه با پیوند به منابع رسمی محلی."},
 "/guides/ottawa":{title:"اتاواگردی؛ جاهای دیدنی و تفریحات",description:"راهنمای فارسی گردش در اتاوا، دیدنی‌ها، موزه‌ها، پارک‌ها و تفریحات پایتخت کانادا؛ اطلاعات بازدید با منابع رسمی."},
 "/guides/calgary":{title:"کلگری‌گردی؛ جاهای دیدنی و تفریحات",description:"راهنمای فارسی جاذبه‌ها، پارک‌ها، موزه‌ها و گردش در کلگری و اطراف آن با پیوند به منابع رسمی برای برنامه‌ریزی سفر."},
 "/guides/edmonton":{title:"ادمونتون‌گردی؛ جاهای دیدنی و تفریحات",description:"راهنمای فارسی گردش در ادمونتون، پارک‌ها، جاذبه‌ها، موزه‌ها و تفریحات شهری همراه با پیوند به اطلاعات رسمی."},
 "/guides/local":{title:"راهنمای زندگی در شهرهای کانادا",description:"راهنماهای شهری کانادا به فارسی؛ کسب‌وکارهای ایرانی، مقایسه هزینه زندگی، آفرهای فروشگاهی، کاریابی، محله‌ها و انجمن‌های ایرانی."},
 "/guides/local/businesses":{title:"کسب‌وکارهای ایرانی در کانادا",description:"دایرکتوری کسب‌وکارهای ایرانی و فارسی‌زبان در شهرهای کانادا؛ رستوران، سوپرمارکت، خدمات تخصصی و املاک با پیوند به منابع عمومی."},
 "/guides/local/cost-of-living":{title:"مقایسه هزینه زندگی در شهرهای کانادا",description:"مقایسه اجاره مسکن، هزینه‌های پایه و شرایط سکونت در ۲۱ شهر کانادا همراه با جدول آماری، منابع رسمی و راهنمای انتخاب شهر."},
 "/guides/local/jobs":{title:"کاریابی و فرصت‌های شغلی در کانادا",description:"جست‌وجوی آگهی‌های شغلی در شهرهای کانادا، منابع کاریابی دولتی، استخدام شهرداری‌ها و راهنمای فارسی پیدا کردن کار."},
 "/guides/local/neighbourhoods":{title:"محله‌های شهرهای کانادا برای سکونت",description:"راهنمای فارسی بررسی محله‌های شهرهای کانادا با توجه به رفت‌وآمد، هزینه مسکن، امکانات شهری و شرایط اجاره."},
 "/guides/local/deals":{title:"تخفیف‌ها و حراج‌های فروشگاه‌های کانادا",description:"آفرها و فلایرهای هفتگی فروشگاه‌های کانادا به تفکیک شهر؛ لینک منابع اصلی و راهنمای مقایسه تخفیف‌ها."},
 "/guides/local/community":{title:"انجمن‌ها و اجتماعات ایرانی در کانادا",description:"معرفی انجمن‌ها، اجتماعات فرهنگی و دانشجویی ایرانیان در شهرهای کانادا، با پیوند به منابع عمومی و اطلاعات عضویت."},
};
export function cityHubSeo(city:ServiceCity){
 const name=regionLabel(city);
 return {title:"راهنمای زندگی در "+name,description:"راهنمای فارسی "+name+" برای زندگی در کانادا؛ هزینه مسکن، محله‌ها، فرصت‌های شغلی، آفرها، انجمن‌ها و کسب‌وکارهای فارسی‌زبان."};
}
const shortCategoryLabels:Record<string,string>={food:"رستوران",groceries:"سوپرمارکت",bakery:"نانوایی و شیرینی",health:"خدمات سلامت",beauty:"زیبایی",finance:"خدمات مالی",realestate:"املاک",legal:"خدمات حقوقی",travel:"گردشگری",auto:"خودرو",education:"آموزش",retail:"فروشگاه",construction:"بازسازی"};
export function cityTopicSeo(city:ServiceCity,topic:LocalTopic){
 const name=regionLabel(city);
 if(topic==="businesses"){
  const entries=localCityData[city].businesses;
  const cats=[...new Set(entries.flatMap(b=>"category" in b&&typeof b.category==="string"&&shortCategoryLabels[b.category]?[shortCategoryLabels[b.category]]:[]))].slice(0,5);
  const count=entries.length.toLocaleString("fa-IR");
  return {title:"کسب‌وکارهای ایرانی در "+name,
   description:entries.length?(cats.length?"معرفی "+count+" کسب‌وکار و ارائه‌دهنده خدمات مرتبط با ایرانیان و فارسی‌زبانان در "+name+"؛ "+cats.join("، ")+"، با پیوند به منابع عمومی.":"معرفی "+count+" کسب‌وکار مرتبط با ایرانیان در "+name+"؛ اطلاعات و پیوند به منابع عمومی برای بررسی پیش از مراجعه."):"صفحه معرفی کسب‌وکارهای مرتبط با ایرانیان در "+name+"؛ هنوز مورد محلی با منبع قابل بررسی ثبت نشده است. اطلاعات خود را برای بررسی بفرستید."};
 }
 const titles:Record<Exclude<LocalTopic,"businesses">,string>={neighbourhoods:"محله‌های "+name+" برای سکونت","cost-of-living":"هزینه زندگی و اجاره مسکن در "+name,deals:"تخفیف‌ها و آفرهای فروشگاه‌ها در "+name,jobs:"کاریابی و فرصت‌های شغلی در "+name,community:"انجمن‌ها و جامعه ایرانیان در "+name};
 const descriptions:Record<Exclude<LocalTopic,"businesses">,string>={neighbourhoods:"راهنمای فارسی محله‌های "+name+"؛ بررسی رفت‌وآمد، امکانات شهری و هزینه‌های مسکن برای تصمیم‌گیری درباره محل سکونت.","cost-of-living":"هزینه زندگی، آمار اجاره آپارتمان دوخوابه و شرایط سکونت در "+name+"؛ مقایسه هزینه‌های پایه و اطلاعات رسمی برای انتخاب شهر.",deals:"فلایرها، تخفیف‌ها و آفرهای جاری فروشگاه‌ها در "+name+"؛ انتخاب شعبه و بررسی قیمت و تاریخ اعتبار در منابع اصلی.",jobs:"جست‌وجوی آگهی‌های شغلی در "+name+" بر اساس تخصص، استخدام شهرداری‌ها، Job Bank و منابع رسمی کاریابی.",community:"انجمن‌ها و اجتماعات فرهنگی و دانشجویی ایرانیان در "+name+"؛ پیوند به منابع عمومی و اطلاعات تماس مجموعه‌ها."};
 return {title:titles[topic],description:descriptions[topic]};
}
