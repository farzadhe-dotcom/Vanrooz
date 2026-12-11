import React,{useEffect,useState} from "react";
import {publicContactEmail} from "../shared/contact";
type Page="about"|"contact";
export function infoPagePath():Page|null{
 const path=location.pathname.replace(/\/+$/,"");
 return path==="/about"?"about":path==="/contact"?"contact":null;
}
export function InfoLinks({className}:{className:string}){
 const current=infoPagePath();
 return <div className={className} role="navigation" aria-label="درباره رسانه">
  <a href="/" >صفحه اصلی</a><a href="/about" aria-current={current==="about"?"page":undefined}>درباره ما</a><a href="/contact" aria-current={current==="contact"?"page":undefined}>تماس با ما</a>
 </div>;
}
function Contact(){
 const [email,setEmail]=useState<string|null>(null),[loaded,setLoaded]=useState(false);
 useEffect(()=>{const c=new AbortController();fetch("/api/contact",{signal:c.signal}).then(async r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{setEmail(publicContactEmail((d as {email?:unknown}).email));setLoaded(true)}).catch(e=>{if(e.name!=="AbortError")setLoaded(true)});return()=>c.abort()},[]);
 return <>
  <p className="info-intro">از پیشنهادها، انتقادها و پیام‌های شما استقبال می‌کنیم. برای ارتباط با پارسی ونکوور می‌توانید درباره موارد زیر با ما در تماس باشید.</p>
  <div className="info-contact-topics"><section><h2>پیشنهاد خبر و رویداد</h2><p>خبر محلی، رویداد ایرانی و فرهنگی یا موضوعی که ارزش پوشش دارد.</p></section><section><h2>اصلاح و بازخورد</h2><p>اگر مطلبی نیاز به اصلاح دارد، لطفاً عنوان یا لینک آن و توضیح خود را ارسال کنید.</p></section><section><h2>همکاری و تبلیغات</h2><p>برای پیشنهاد همکاری رسانه‌ای یا معرفی کسب‌وکار و برنامه‌های شهری با ما ارتباط بگیرید.</p></section></div>
  <div className="info-contact-box"><h2>راه‌های ارتباطی</h2>
   {email?<><p>ایمیل رسمی رسانه</p><a className="info-email" href={"mailto:"+email} dir="ltr">{email}</a></>:<p>{loaded?"ایمیل اختصاصی رسانه هنوز فعال نشده است.":"در حال دریافت اطلاعات تماس…"}</p>}
   <p>اینستاگرام پارسی ونکوور</p><a className="info-email" dir="ltr" href="https://www.instagram.com/parsi.vancouver/" target="_blank" rel="noopener noreferrer">@parsi.vancouver</a>
  </div>
 </>;
}
export function InfoPage({page}:{page:Page}){
 const title=page==="about"?"درباره ما":"تماس با ما";
 useEffect(()=>{document.title=title+" | پارسی ونکوور"},[title]);
 return <article id="content" className="info-page">
  <div className="info-hero"><span dir="ltr">PARSI VANCOUVER</span><h1>{title}</h1><p>{page==="about"?"کانادا، به زبان فارسی":"با پارسی ونکوور در ارتباط باشید"}</p></div>
  <div className="info-body">{page==="about"?<>
   <p className="info-intro">پارسی ونکوور یک رسانه دیجیتال فارسی‌زبان و مجله شهری است که با تمرکز بر مترو ونکوور، بریتیش کلمبیا و سراسر کانادا، اخبار و اطلاعات کاربردی را در اختیار مخاطبان فارسی‌زبان قرار می‌دهد.</p>
   <h2>هدف ما</h2><p>دسترسی ساده‌تر به اخبار مهم، اطلاعات مهاجرتی، اقتصاد و کار، زندگی روزمره، سلامت، فرهنگ و رویدادهای شهری؛ به زبانی روشن و قابل فهم.</p>
   <h2>رویدادها و جامعه ایرانی</h2><p>معرفی کنسرت‌ها، جشنواره‌ها، برنامه‌های فرهنگی و اجتماعی مترو ونکوور، با توجه ویژه به رویدادهای ایرانی و فارسی‌زبان.</p>
   <h2>شیوه تهیه مطالب</h2><p>مطالب با استفاده از منابع خبری و رسمی، همراه با کمک هوش مصنوعی در گردآوری، نگارش فارسی و بررسی اطلاعات تهیه می‌شوند. تلاش ما ارائه محتوای دقیق، قابل پیگیری و بدون اغراق است. منابع اصلی در خبرها درج می‌شوند؛ تصاویر تولیدشده با هوش مصنوعی یا تصاویر مرتبط، عکس مستند رویداد نیستند.</p>
   <h2>ارتباط با مخاطبان</h2><p>بازخورد و پیشنهادهای شما به بهتر شدن رسانه کمک می‌کند. برای ارسال خبر، اصلاح مطلب یا پیشنهاد همکاری از صفحه <a href="/contact">تماس با ما</a> استفاده کنید.</p>
   <p className="info-note">مطالب این رسانه جنبه اطلاع‌رسانی دارند و جایگزین مشاوره تخصصی حقوقی، مهاجرتی، پزشکی یا مالی نیستند.</p>
  </>:<Contact/>}</div>
  <a className="info-back" href="/">بازگشت به صفحه اصلی ←</a>
 </article>;
}
