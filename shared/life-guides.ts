import type { BrowseState } from "./browse";

export const lifeGuideTitle = "راهنمای زندگی در کانادا";
export const lifeGuideIntro = "راهنمای فارسی تازه‌واردان و ساکنان کانادا؛ مطالب مشترک سراسری و راهنماهای جداگانه بریتیش کلمبیا، انتاریو و آلبرتا.";
export const lifeGuideReviewedOn = "2026-12-15";
export const lifeGuidePath = (id:string) => "/guides/life/" + encodeURIComponent(id);
type Entry = {id:string; title:string; note?:string};
export type LifeGuide = Entry & {articlePath:string};
const index: {title:string;guides:Entry[]}[] = [
 {title:"شروع زندگی و امور اداری",guides:[
  {id:"first-weeks",title:"چک‌لیست کارهای ضروری پس از ورود به کانادا"},
  {id:"sin",title:"دریافت شماره بیمه اجتماعی (SIN)"},
  {id:"settlement-services",title:"خدمات رایگان و مراکز راهنمای تازه‌واردان"},
  {id:"language-classes",title:"کلاس‌های رایگان زبان انگلیسی و فرانسه"},
 ]},
 {title:"مسکن و امور روزمره",guides:[
  {id:"renting-home",title:"پیدا کردن و اجاره خانه در بریتیش کلمبیا",note:"قوانین ودیعه و قرارداد در بریتیش کلمبیا"},
  {id:"tenant-rights",title:"حقوق مستأجران و اختلاف با صاحبخانه",note:"ویژه بریتیش کلمبیا"},
  {id:"utilities-internet",title:"برق، گاز، اینترنت و تلفن همراه"},
 ]},
 {title:"بانک و اعتبار مالی",guides:[
  {id:"bank-account",title:"افتتاح حساب بانکی در کانادا"},
  {id:"credit-score",title:"کردیت‌اسکور و ساخت سابقه اعتباری"},
 ]},
 {title:"سلامت و بیمه درمانی",guides:[
  {id:"msp",title:"بیمه درمانی دولتی MSP و کارت سلامت",note:"ویژه بریتیش کلمبیا"},
  {id:"family-doctor",title:"پیدا کردن پزشک خانواده و کلینیک",note:"ویژه بریتیش کلمبیا"},
  {id:"urgent-care",title:"اورژانس، مراکز درمان فوری و شماره‌های ضروری"},
  {id:"pharmacare",title:"هزینه داروها و پوشش Fair PharmaCare",note:"ویژه بریتیش کلمبیا"},
  {id:"dental-care",title:"بیمه و برنامه دولتی دندان‌پزشکی کانادا (CDCP)"},
 ]},
 {title:"رانندگی و حمل‌ونقل",guides:[
  {id:"driver-licence",title:"گرفتن و تبدیل گواهینامه رانندگی",note:"ویژه بریتیش کلمبیا"},
  {id:"car-insurance",title:"بیمه خودرو و ICBC",note:"ویژه بریتیش کلمبیا"},
  {id:"public-transit",title:"حمل‌ونقل عمومی و کارت Compass",note:"ویژه مترو ونکوور"},
 ]},
 {title:"خانواده، آموزش و امکانات شهری",guides:[
  {id:"school-registration",title:"ثبت‌نام فرزندان در مدارس بریتیش کلمبیا",note:"راهنمای مدارس ونکوور و بریتیش کلمبیا"},
  {id:"child-care",title:"مهدکودک، مراقبت از کودک و کمک‌هزینه",note:"ویژه بریتیش کلمبیا"},
  {id:"libraries-community",title:"کتابخانه‌ها، مراکز اجتماعی و تفریحات کم‌هزینه",note:"ویژه ونکوور"},
 ]},
];
export const lifeGuideGroups = index.map(group=>({...group,guides:group.guides.map(g=>({...g,articlePath:lifeGuidePath(g.id)}))}));
export const allLifeGuides = lifeGuideGroups.flatMap(group=>group.guides);
export const getLifeGuide = (id:string) => allLifeGuides.find(g=>g.id===id);
export const showLifeGuides = (s:BrowseState) => s.topic==="life"&&s.city==="all"&&!s.day&&!s.q&&s.page===1;
