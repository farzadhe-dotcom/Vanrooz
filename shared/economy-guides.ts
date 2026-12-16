import type {BrowseState} from "./browse";

export const economyGuideTitle="راهنمای کار و امور مالی در کانادا";
export const economyGuideIntro="راهنمای فارسی کاریابی، مالیات و پس‌انداز سراسری و قوانین کار، مزایا و کسب‌وکار در بریتیش کلمبیا، انتاریو و آلبرتا.";
export const economyGuideReviewedOn="2026-12-15";
export const economyGuidePath=(id:string)=>"/guides/economy/"+encodeURIComponent(id);
type Entry={id:string;title:string;note?:string};
export type EconomyGuide=Entry&{articlePath:string};
const index:{title:string;guides:Entry[]}[]=[
 {title:"کاریابی و مسیر حرفه‌ای",guides:[
  {id:"job-search",title:"چگونه در کانادا کار پیدا کنیم؟"},
  {id:"resume-interview",title:"رزومه کانادایی، کاورلتر و مصاحبه شغلی"},
  {id:"credential-recognition",title:"معادل‌سازی مدارک و مجوز کار در حرفه‌های تخصصی"},
  {id:"apprenticeship",title:"مشاغل فنی، کارآموزی و مدرک Red Seal",note:"با تمرکز بر بریتیش کلمبیا"}
 ]},
 {title:"حقوق کارکنان و بیمه اشتغال",guides:[
  {id:"employment-standards",title:"حداقل دستمزد، اضافه‌کاری، مرخصی و تعطیلات رسمی",note:"ویژه بریتیش کلمبیا"},
  {id:"pay-stub",title:"خواندن فیش حقوقی و کسورات حقوق"},
  {id:"termination",title:"اخراج، استعفا و تسویه‌حساب پایان کار",note:"ویژه بریتیش کلمبیا"},
  {id:"workplace-safety",title:"ایمنی محیط کار و حقوق کارگر در WorkSafeBC",note:"ویژه بریتیش کلمبیا"},
  {id:"employment-insurance",title:"بیمه بیکاری کانادا (EI): شرایط و درخواست"}
 ]},
 {title:"مالیات، مزایا و برنامه‌ریزی مالی",guides:[
  {id:"income-tax",title:"اظهارنامه مالیاتی و مالیات بر درآمد در کانادا"},
  {id:"tax-benefits",title:"کمک‌هزینه‌ها و اعتبارهای مالیاتی خانواده‌ها"},
  {id:"budget-debt",title:"مدیریت هزینه‌ها، بودجه و بدهی در کانادا"},
  {id:"pensions",title:"بازنشستگی دولتی: CPP و OAS"}
 ]},
 {title:"پس‌انداز و حساب‌های ثبت‌شده",guides:[
  {id:"tfsa",title:"حساب پس‌انداز معاف از مالیات (TFSA)"},
  {id:"rrsp",title:"پس‌انداز بازنشستگی (RRSP)"},
  {id:"fhsa",title:"حساب پس‌انداز خرید اولین خانه (FHSA)"}
 ]},
 {title:"خوداشتغالی و راه‌اندازی کسب‌وکار",guides:[
  {id:"starting-business",title:"مراحل ثبت و راه‌اندازی کسب‌وکار در کانادا"},
  {id:"self-employed",title:"خوداشتغالی، کار فریلنسری و مالیات درآمد کسب‌وکار"},
  {id:"gst-hst",title:"مالیات فروش (GST/HST) و ثبت حساب مالیاتی کسب‌وکار"}
 ]}
];
export const economyGuideGroups=index.map(group=>({...group,guides:group.guides.map(g=>({...g,articlePath:economyGuidePath(g.id)}))}));
export const allEconomyGuides=economyGuideGroups.flatMap(group=>group.guides);
export const getEconomyGuide=(id:string)=>allEconomyGuides.find(g=>g.id===id);
export const showEconomyGuides=(s:BrowseState)=>s.topic==="economy"&&s.city==="all"&&!s.day&&!s.q&&s.page===1;
