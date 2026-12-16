import {localDirectoryPath,localDirectoryTitle,localDirectoryIntro,localTopics,localTopicTitle,localTopicPath,localCityPath,localCityTitle,localCityTopicPath,serviceGroups,type ServiceCity,type LocalTopic} from "../shared/local-directory-navigation";
import {localCityData,directoryReviewedOn,rentPeriod,rentSource,rentTable,basketSource,wagesSource,flippSource,jobSearch,sortedCityRent,retailerLinks,quebecRetailer,type Listing} from "../shared/local-directory-data";
import {menuRegions} from "../shared/newsroom-home";
import {regionLabel,regionParent} from "../shared/regions";
import {serviceCityPath} from "../shared/city-services-navigation";
const esc=(v:unknown)=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!));
const link=(path:string,label:string,cls="")=>'<a'+(cls?' class="'+esc(cls)+'"':'')+' href="'+esc(path)+'">'+esc(label)+'</a>';
const ext=(url:string,label:string,cls="")=>'<a href="'+esc(url)+'"'+(cls?' class="'+esc(cls)+'"':'')+' rel="noopener noreferrer" target="_blank">'+esc(label)+'</a>';
const arrowItem=(path:string,label:string)=>'<li><div>'+link(path,label,"guide-title-link")+'</div><span class="guide-arrow" aria-hidden="true">←</span></li>';
const groups=serviceGroups(menuRegions);
const money=(v:number)=>new Intl.NumberFormat("en-CA",{style:"currency",currency:"CAD",maximumFractionDigits:0}).format(v);
const heading=(title:string,id:string,standalone:boolean,path:string)=>'<div class="section-title">'+(standalone?'<h1 id="'+esc(id)+'">'+esc(title)+'</h1>':'<h2 id="'+esc(id)+'">'+link(path,title,"guide-index-heading")+'</h2>'+link(path,"مشاهده همه ←","section-more"))+'</div>';
const section=(title:string,body:string)=>'<section class="guide-article-section"><h2>'+esc(title)+'</h2>'+body+'</section>';
const sources=(items:[string,string][])=>'<footer class="guide-official-sources article-source"><h2>منابع و پیوندهای اصلی</h2><ul dir="ltr">'+items.map(([label,url])=>'<li>'+ext(url,label)+'</li>').join("")+'</ul></footer>';
const groupsBody=(topic?:LocalTopic)=>'<div class="guide-groups">'+groups.map(g=>'<section class="guide-group"><h3>'+esc(regionLabel(g.province))+'</h3><ul>'+g.cities.map(c=>arrowItem(topic?localCityTopicPath(c,topic):localCityPath(c),regionLabel(c))).join("")+'</ul></section>').join("")+'</div>';
const topicList=(city?:ServiceCity)=>'<div class="guide-groups"><section class="guide-group local-topic-list"><ul>'+localTopics.map(([topic,title])=>arrowItem(city?localCityTopicPath(city,topic):localTopicPath(topic),title)).join("")+'</ul></section></div>';
export function localDirectoryBody(standalone=false){
 return '<section id="local-directory" class="newsroom-section immigration-guides local-directory" aria-labelledby="local-directory-title">'+heading(localDirectoryTitle,"local-directory-title",standalone,localDirectoryPath)+'<p class="guide-intro">'+esc(localDirectoryIntro)+'</p>'+topicList()+(standalone?'<h2 class="local-subheading">انتخاب شهر بر اساس استان</h2>'+groupsBody():"")+'</section>';
}
export function localCityBody(city:ServiceCity,standalone=false){
 const title=localCityTitle(city),p=localCityPath(city);
 return '<section id="local-directory-'+city+'" class="newsroom-section immigration-guides local-directory city-local-directory" aria-labelledby="local-directory-'+city+'-title">'+(standalone?link(localDirectoryPath,"همه شهرها و راهنماها ←","back"):"")+heading(title,"local-directory-"+city+"-title",standalone,p)+topicList(city)+(standalone?link(serviceCityPath(city),"راهنمای خدمات و امکانات شهری "+regionLabel(city)+" ←","back"):"")+'</section>';
}
const topicIntros:Record<LocalTopic,string>={
 businesses:"فهرست اولیه کسب‌وکارهایی که خدمات یا محصولات ایرانی و فارسی‌زبان دارند؛ این معرفی به معنی تأیید کیفیت، مالکیت ایرانی یا تبلیغ پولی نیست.",
 neighbourhoods:"برای انتخاب محل سکونت، محله‌های مختلف را براساس رفت‌وآمد، هزینه، امکانات و شرایط قرارداد بررسی کنید. این فهرست رتبه‌بندی محله‌ها نیست.",
 "cost-of-living":"آمار اجاره در ۲۱ منطقه شهری، با معیار یکسان برای مقایسه، همراه با منابع رسمی برای بررسی سایر هزینه‌ها. ارقام، قیمت قطعی واحدها یا مجموع هزینه زندگی نیستند.",
 deals:"فلایرهای جاری و تخفیف‌های فروشگاه‌ها براساس محل خرید. تاریخ اعتبار، شعبه و شرایط خرید در منبع اصلی تعیین می‌شود.",
 jobs:"آگهی‌های زنده Job Bank دولت کانادا؛ برای مشاهده فرصت‌های فعلی روی شهر موردنظر کلیک کنید. شرایط کار و آخرین مهلت در آگهی اصلی درج شده است.",
 community:"انجمن‌های فرهنگی، دانشجویی و منابع ارتباط با جامعه ایرانیان؛ نوع انجمن و محدوده فعالیت مشخص است. تاریخ برنامه‌ها و شرایط عضویت را از برگزارکننده بررسی کنید."
};
const rentNote="میانگین اجاره درخواستی ماهانه آپارتمان دوخوابه (Canadian dollars)، بر مبنای آگهی‌های منتشرشده در سه‌ماهه دوم ۲۰۲۶. آمار تجربی Statistics Canada در سطح منطقه کلان‌شهری سرشماری (CMA) است؛ اجاره پرداختی مستأجران فعلی یا قیمت همه واحدهای یک محله نیست.";
function compareTable(){
 return '<p>'+esc(rentNote)+'</p><div class="local-data-table" tabindex="0" role="region" aria-label="جدول مقایسه اجاره"><table><thead><tr><th scope="col">منطقه شهری</th><th scope="col">استان</th><th scope="col">اجاره درخواستی ماهانه (CAD)</th></tr></thead><tbody>'+sortedCityRent.map(c=>'<tr><th scope="row">'+link(localCityTopicPath(c,"cost-of-living"),regionLabel(c))+'</th><td>'+esc(regionLabel(regionParent(c)!))+'</td><td dir="ltr">'+esc(money(localCityData[c].rent))+'</td></tr>').join("")+'</tbody></table></div>'+sources([["Statistics Canada — Quarterly rent statistics, Q2 2026",rentSource],["Statistics Canada — Table 46-10-0092-01",rentTable],["Statistics Canada — Market Basket Measure thresholds",basketSource]]);
}
export const localTopicIntro=(topic:LocalTopic)=>topicIntros[topic];
export function localTopicIndexBody(topic:LocalTopic){
 const title=localTopicTitle(topic);
 return '<div class="guide-index-page"><section class="newsroom-section immigration-guides local-directory">'+link(localDirectoryPath,"بازگشت به راهنماهای کاربردی شهرها ←","back")+heading(title,"local-topic-title",true,localTopicPath(topic))+'<p class="guide-intro">'+esc(topicIntros[topic])+'</p>'+(topic==="cost-of-living"?compareTable():'<h2 class="local-subheading">انتخاب شهر</h2>'+groupsBody(topic))+'</section></div>';
}
function listingCard(l:Listing){
 return '<article class="local-listing"><div class="local-listing-info"><div class="meta">'+esc(l.kind)+'</div><h3 lang="en" dir="ltr">'+esc(l.name)+'</h3><div class="local-address">'+esc(l.area)+'</div><p>'+esc(l.description)+'</p></div>'+ext(l.url,l.sourceLabel||"مشاهده منبع اصلی","local-source-link")+'</article>';
}
const listings=(items:Listing[])=>'<div class="local-listings">'+items.map(listingCard).join("")+'</div>';
const more=(city:ServiceCity,topic:LocalTopic)=>'<div class="local-more">'+link(localTopicPath(topic),"همین موضوع در همه شهرها ←","back")+link(localCityPath(city),"همه راهنماهای "+regionLabel(city)+" ←","back")+'</div>';
export function localCityTopicBody(city:ServiceCity,topic:LocalTopic){
 const d=localCityData[city],name=regionLabel(city),title=localTopicTitle(topic)+" — "+name;
 let body="";
 switch(topic){
  case "businesses":
   body=(d.businesses.length?listings(d.businesses):'<p class="local-empty">هنوز کسب‌وکار ایرانی یا فارسی‌زبان محلی با منبع قابل بررسی برای این شهر ثبت نشده است.</p>')+'<p class="local-directory-note">فهرست در حال تکمیل است. اگر صاحب کسب‌وکار ایرانی یا ارائه‌دهنده خدمات فارسی‌زبان هستید، نام، نشانی عمومی، دسته خدمات و وب‌سایت خود را برای بررسی تحریریه بفرستید. '+link("/contact","تماس با پارسی ونکوور")+'</p>';
   break;
  case "neighbourhoods":
   body='<div class="local-listings">'+d.areas.map(([label,desc])=>'<article class="local-listing"><h3 dir="ltr" lang="en">'+esc(label)+'</h3><p>'+esc(desc)+'</p></article>').join("")+'</div>'+section("قبل از امضای قرارداد",'<ul><li>نشانی دقیق، مسیر رفت‌وبرگشت در ساعت کاری، فاصله تا مدرسه و خدمات شهری را در نقشه بررسی کنید.</li><li>اجاره، گرمایش، برق، پارکینگ و هزینه حمل‌ونقل را کنار هم مقایسه کنید. درباره تعمیرات، ودیعه و شرایط قرارداد از منبع رسمی استان اطلاعات بگیرید.</li><li>محله‌ها بر اساس ویژگی‌های کاربردی معرفی شده‌اند؛ هیچ توصیه‌ای درباره ترکیب جمعیت، قومیت یا ایمنی کلی محله ارائه نمی‌شود.</li></ul>')+sources([d.areaSource,["Statistics Canada — Quarterly rent statistics",rentSource]])+link(localCityTopicPath(city,"cost-of-living"),"مقایسه هزینه و اجاره این شهر ←","back");
   break;
  case "cost-of-living":
   body='<div class="local-rent-summary"><span>اجاره درخواستی آپارتمان دوخوابه</span><strong dir="ltr">'+esc(money(d.rent))+'</strong><span>'+esc(rentPeriod)+' · در ماه (CAD)</span></div><p>'+esc(rentNote)+'</p>'+section("هزینه‌های دیگر زندگی",'<ul><li>مسکن: اجاره واحد مشابه، برق و گرمایش، بیمه مستأجر و پارکینگ.</li><li>حمل‌ونقل: کرایه ماهانه حمل‌ونقل عمومی یا مجموع بیمه، سوخت و پارکینگ خودرو. '+link(serviceCityPath(city)+"/transit","راهنمای حمل‌ونقل "+name)+'</li><li>مواد غذایی: قیمت سبد خرید خانوار از فلایر محلی. '+link(localCityTopicPath(city,"deals"),"آفرهای فروشگاه‌ها")+'</li><li>درآمد: مقایسه دستمزد شغل خود در شهر از Job Bank؛ هزینه‌های واقعی با موقعیت خانوادگی متفاوت است.</li><li>معیار سبد معیشت (MBM) اداره آمار کانادا، برآورد خط فقر برای خانواده مرجع است، نه بودجه پیشنهادی همه خانوارها.</li></ul>')+sources([["Statistics Canada — Rent statistics Q2 2026",rentSource],["Statistics Canada — Market Basket Measure",basketSource],["Job Bank — Search wages",wagesSource]])+link(localTopicPath(topic),"جدول مقایسه ۲۱ منطقه شهری ←","back");
   break;
  case "deals":
   body='<p>برای فلایرهای مخصوص '+esc(name)+'، کد پستی محل خرید یا نشانی شعبه را در منبع اصلی انتخاب کنید. بهای کالاها و تاریخ پایان تخفیف را از خود فروشگاه بخوانید.</p><div class="local-live-action">'+ext(d.deals||flippSource,"مشاهده آفرهای جاری در Flipp","more-news")+'</div>'+listings(regionParent(city)==="quebec"?[retailerLinks[0],retailerLinks[1],quebecRetailer,retailerLinks[3],retailerLinks[4]]:retailerLinks)+section("هنگام خرید",'<p>قیمت واحد وزن، شرایط کارت عضویت، مالیات احتمالی و تاریخ انقضا را مقایسه کنید. ارائه‌دهندگان ملی الزاماً در همه شهرها شعبه ندارند. هیچ پیشنهاد قیمتِ منقضی‌شده‌ای در این صفحه به‌عنوان آفر فعال نگهداری نمی‌شود.</p>');
   break;
  case "jobs":
   body='<p>برای مشاهده آگهی‌های تازه '+esc(name)+' در Job Bank، وارد نتیجه جست‌وجو شوید. شهر، شعاع جست‌وجو، تاریخ انتشار، تمام‌وقت یا پاره‌وقت و دستمزد را در منبع اصلی تنظیم کنید.</p><div class="local-live-action">'+ext(jobSearch(d.location),"مشاهده فرصت‌های شغلی جاری — "+name,"more-news")+'</div>'+(d.jobs?.length?section("شهرهای اطراف",'<div class="local-job-links">'+d.jobs.map(j=>ext(jobSearch(j),j,"local-source-link")).join("")+'</div>'):"")+section("راهنمای جست‌وجو و بررسی آگهی",'<ul><li>عنوان شغل، وظایف، نشانی، نام کارفرما، دستمزد و زمان انتشار را در آگهی اصلی بخوانید.</li><li>شرایط اجازه کار، مدارک و زبان لازم را پیش از درخواست بررسی کنید. هیچ هزینه‌ای برای پیشنهاد کار یا LMIA نپردازید.</li><li>دستمزدهای رایج را با '+ext(wagesSource,"ابزار دستمزد Job Bank")+' مقایسه کنید.</li></ul>')+link("/guides/economy","راهنمای کار و امور مالی کانادا ←","back");
   break;
  case "community":
   body=listings(d.community)+'<p>برخی انجمن‌ها دانشجویی یا استانی هستند؛ دسترسی برای عموم و برنامه‌های جاری را از خود مجموعه بپرسید. '+link(serviceCityPath(city)+"/newcomers","خدمات تازه‌واردان در "+name)+'</p><p class="local-directory-note">برای معرفی انجمن یا برنامه فرهنگی ایرانی، اطلاعات عمومی و لینک رسمی را از طریق '+link("/contact","صفحه تماس")+' بفرستید.</p>';
   break;
 }
 return '<article class="reader immigration-guide-reader local-directory-reader">'+more(city,topic)+'<div class="meta"><span>'+esc(name)+'</span><span>به‌روزرسانی راهنما: <time datetime="'+directoryReviewedOn+'">۱۶ دسامبر ۲۰۲۶</time></span></div><h1>'+esc(title)+'</h1><p class="intro">'+esc(topicIntros[topic])+'</p><div class="article-body">'+body+'</div>'+more(city,topic)+'</article>';
}
