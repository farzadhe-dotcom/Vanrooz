import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";
export const montrealGuidePath="/guides/montreal";
export const montrealGuideTitle="مونترال‌گردی";
export const montrealGuideIntro="راهنمای فارسی جاذبه‌ها، محله‌گردی، طبیعت و تفریح در مونترال بزرگ؛ از مرکز تاریخی تا لاوال، ساحل جنوبی و سفرهای یک‌روزه.";
export const montrealGuideReviewedOn="2026-12-15";
type Section=[string,...string[]];
type Source=[string,string];
export type MontrealGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):MontrealGuide{
 return {id,title,articlePath:montrealGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const m="https://www.mtl.org/en/";
const c="https://montreal.ca/en/";
const s="https://www.sepaq.com/en/destinations/national-parks/";
const top:Source=["Tourisme Montréal — Must-see attractions",m+"experience/musts-first-time-visitors"];
const old:Source=["Tourisme Montréal — Old Montréal",m+"experience/re-discover-new-old-montreal"];
const hood:Source=["Tourisme Montréal — Neighbourhoods",m+"city/about-montreal/neighbourhoods"];
const plateau:Source=["Tourisme Montréal — Plateau and Mile End",m+"city/about-montreal/neighbourhoods/plateau-and-mile-end"];
const mile:Source=["Tourisme Montréal — Mile End",m+"experience/mile-end"];
const ex:Source=["Tourisme Montréal — Mile-Ex and Parc Ex",m+"experience/montreal-exes"];
const market:Source=["Marchés publics de Montréal — Our markets","https://www.marchespublics-mtl.com/en/markets"];
const royal:Source=["Ville de Montréal — Parc du Mont-Royal",c+"places/parc-du-mont-royal"];
const view:Source=["Ville de Montréal — Kondiaronk lookout",c+"places/kondiaronk-lookout"];
const jeanne:Source=["Ville de Montréal — Parc Jeanne-Mance",c+"places/parc-jeanne-mance"];
const canal:Source=["Parks Canada — Lachine Canal trails and facilities","https://www.parks.canada.ca/lhn-nhs/qc/canallachine/activ/sentiers-trails"];
const works:Source=["Parks Canada — Lachine Canal path work","https://parks.canada.ca/lhn-nhs/qc/canallachine/visit/infrastructure/travaux-works"];
const jean:Source=["Parc Jean-Drapeau — FAQ","https://www.parcjeandrapeau.com/en/faq/"];
const beach:Source=["Parc Jean-Drapeau — Jean-Doré Beach","https://www.parcjeandrapeau.com/en/jean-dore-beach-sand-swimming-sun-montreal/"];
const west:Source=["Tourisme Montréal — West Island",m+"city/about-montreal/neighbourhoods/west-island"];
const cap:Source=["Ville de Montréal — Cap-Saint-Jacques",c+"places/grand-parc-de-louest-cap-saint-jacques"];
const bizard:Source=["Tourisme Montréal — Bois-de-l'Île-Bizard",m+"what-to-do/activities/parc-nature-du-bois-de-l-ile-bizard"];
const parks:Source=["Ville de Montréal — Activities in city parks",c+"articles/enjoy-nature-all-summer-long-activities-citys-parks-31981"];
const espace:Source=["Espace pour la vie — Opening hours","https://calendrier.espacepourlavie.ca/en/opening-hours"];
const espaceCal:Source=["Espace pour la vie — Calendar","https://calendrier.espacepourlavie.ca/en"];
const laval:Source=["Tourisme Laval — Centre de la nature","https://www.tourismelaval.com/en/explore-offer/attractions/centre-de-la-nature-de-laval"];
const cosmos:Source=["Tourisme Laval — Cosmodôme","https://www.tourismelaval.com/en/explore-offer/attractions/cosmodome/"];
const longueuil:Source=["Ville de Longueuil — Parc Michel-Chartrand (français)","https://longueuil.quebec/lieu/parc-michel-chartrand"];
const boucher:Source=["Sépaq — Îles-de-Boucherville",s+"iles-boucherville"];
const boucherPlan:Source=["Sépaq — Plan your visit",s+"iles-boucherville/plan"];
const bruno:Source=["Sépaq — Mont-Saint-Bruno",s+"mont-saint-bruno"];
const oka:Source=["Sépaq — Oka",s+"oka"];
const camp:Source=["Sépaq — Oka camping","https://www.sepaq.com/en/reservation/camping/parc-national-d-oka"];
const museums:Source=["Tourisme Montréal — Museums",m+"experience/museums-montreal"];
const history:Source=["Tourisme Montréal — Pointe-à-Callière",m+"what-to-do/culture-arts-heritage/pointe-a-calliere"];
const family:Source=["Tourisme Montréal — Indoor family activities",m+"experience/indoor-family-activities"];
const freeSummer:Source=["Tourisme Montréal — Free summer activities",m+"experience/free-things-do-summer-montreal"];
const freeWinter:Source=["Tourisme Montréal — Free winter activities",m+"experience/free-things-to-do-winter"];
const shows:Source=["Tourisme Montréal — Quartier des spectacles",m+"experience/discover-montreal-quartier-spectacles"];
const night:Source=["Tourisme Montréal — Nightlife",m+"experience/get-your-nightlife-montreal"];
const winter:Source=["Ville de Montréal — Outdoor winter activities",c+"articles/what-to-do-winter-outdoor-activities-montreal-9104"];
const ice:Source=["Ville de Montréal — Skating rink conditions",c+"outdoor-skating-rinks-conditions"];
const trip:Source=["Tourisme Montréal — 24-hour itinerary",m+"experience/24-hours-itinerary"];
const day:Source=["Parks Canada — Day trips from Montréal","https://parks.canada.ca/voyage-travel/region/quebec/itin/montreal"];
const tremblant:Source=["Bonjour Québec — Mont-Tremblant","https://www.bonjourquebec.com/en-ca/where-to-go/regions-of-quebec/laurentians/mont-tremblant"];
const townships:Source=["Bonjour Québec — Eastern Townships itinerary","https://www.bonjourquebec.com/en-ca/where-to-go/routes-and-itineraries/channel-your-inner-explorer-in-the-eastern-townships"];
const stm:Source=["STM — Fares and pricing","https://www.stm.info/en/fares-pricing"];
const artm:Source=["ARTM — Fare zones","https://www.artm.quebec/en/fare-zones/"];
const bixi:Source=["BIXI — Bike rental","https://bixi.com/en/"];
const library:Source=["Ville de Montréal — Libraries",c+"libraries"];
export const montrealGuideGroups=[
 {title:"جاهای دیدنی و محله‌گردی",guides:[
 guide("top-attractions","جاهای دیدنی مونترال برای اولین گردش","برای گردش نخست، تاریخ، معماری، طبیعت و فرهنگ شهر را در یک برنامه ترکیب کنید.",[
 ["مونترال قدیم","در خیابان‌های سنگ‌فرش Vieux-Montréal قدم بزنید و از میدان Place d'Armes و اطراف کلیسای نوتردام دیدن کنید؛ بازدید داخل برخی جاذبه‌ها بلیت دارد."],
 ["مرکز شهر","ناحیه Quartier des spectacles و خیابان Sainte-Catherine را برای هنر، خرید و معماری معاصر انتخاب کنید."],
 ["طبیعت","از پارک Mont-Royal برای دیدن خط آسمان یا مسیرهای کنار کانال Lachine برای گردش آرام استفاده کنید."],
 ["برنامه","بخش تاریخی و مرکز را یک روز و پارک یا موزه را روز دیگر ببینید؛ فصل، ساعات و دسترسی را از منابع رسمی کنترل کنید."]],[top,old,royal,shows]),
 guide("old-montreal","مونترال قدیم، نوتردام و بندر قدیمی","Vieux-Montréal و بندر قدیم در کنار رود سن‌لوران، قلب تاریخی گردشگری شهر هستند.",[
 ["خیابان‌ها و میدان‌ها","Place Jacques-Cartier و Rue Saint-Paul را پیاده بگردید؛ معماری قدیمی و گالری‌ها را با یک توقف کوتاه برای قهوه ترکیب کنید."],
 ["نوتردام","کلیسای Basilique Notre-Dame در Place d'Armes قرار دارد. برای ورود یا برنامه نور و صدا، نوع بلیت و ساعت را بررسی کنید."],
 ["کنار رود","محوطه Old Port برای قدم‌زدن و تماشای آب مناسب است. فعالیت‌های پولی و فصلی را از گردش رایگان فضای عمومی جدا کنید."],
 ["رفت‌وآمد","از مترو و پیاده‌روی استفاده کنید؛ زمستان کف سنگ‌فرش می‌تواند لغزنده باشد. زمان و هزینه پارکینگ را پیش از حرکت بررسی کنید."]],[old,top,history]),
 guide("downtown","داون‌تاون، خیابان سنت کاترین و محله هنر","مرکز مونترال ترکیبی از خرید، فضای عمومی، دانشگاه و جاذبه فرهنگی است.",[
 ["Sainte-Catherine","برای خرید یا مشاهده زندگی شهری در مسیرهای عمومی خیابان و میدان‌های نزدیک توقف کنید."],
 ["هنر و نمایش","Quartier des spectacles دارای فضاهای نمایشگاهی، موسیقی و اجراست. برخی برنامه‌ها رایگان و برخی بلیت‌دارند."],
 ["هوای نامساعد","از مراکز سرپوشیده و دسترسی نزدیک به مترو استفاده کنید؛ اتصال و ساعت ورودی ساختمان‌ها را بررسی کنید."],
 ["پیشنهاد","برای یک برنامه نیم‌روزه مرکز شهر، شام یا کافه و یک نمایش از قبل رزرو شده را ترکیب کنید."]],[shows,top,museums]),
 guide("plateau-mile-end","محله‌گردی در پلاتو، مایل‌اند و مایل‌اکس","این محله‌ها به خیابان‌های مسکونی، کافه، هنر و فرهنگ شهری معروف‌اند.",[
 ["Plateau","از خیابان‌های اصلی محله به کوچه‌های مسکونی برسید، معماری پلکان‌دار را از فضای عمومی ببینید و از ورود به ملک خصوصی خودداری کنید."],
 ["Mile End","برای نان بیگل، کافه، کتاب‌فروشی و فروشگاه‌های محلی وقت بگذارید. قیمت و ساعات هر فروشگاه متفاوت است."],
 ["Mile-Ex و Parc-Extension","برای تغییر فضای محله و شناخت تنوع فرهنگی، از خیابان‌های عمومی و کسب‌وکارهای محلی دیدن کنید."],
 ["برنامه پیاده","مسیر کوتاهی انتخاب کنید و برنامه را با پارک Jeanne-Mance یا یک کافه تمام کنید؛ دسترسی مترو را بررسی کنید."]],[plateau,mile,ex,jeanne]),
 guide("markets","بازارگردی؛ ژان‌تالون، اتواتر و غذاهای محلی","بازارهای عمومی مونترال برای محصولات تازه، خوراکی‌های منطقه‌ای و گردش محلی مناسب‌اند.",[
 ["Jean-Talon","بازار ژان‌تالون در محدوده Little Italy قرار دارد؛ برای دیدن محصولات فصل و تنوع فروشندگان زمانی اختصاص دهید."],
 ["Atwater","بازار اتواتر نزدیک کانال Lachine است. خرید را با پیاده‌روی کنار کانال ترکیب کنید."],
 ["خرید","قبل از خرید قیمت و واحد وزن را مقایسه کنید و برای حساسیت غذایی از فروشنده بپرسید."],
 ["زمان","تعداد غرفه‌ها و ساعت فروش فصلی است؛ صفحه بازار و فروشندگان را پیش از رفتن بررسی کنید."]],[market,hood,canal]),
 ]},
 {title:"طبیعت، ساحل و چشم‌انداز",guides:[
 guide("mount-royal","مون‌رویال؛ پارک، جنگل و بام مونترال","پارک Mont-Royal یکی از شناخته‌شده‌ترین فضاهای سبز شهری است.",[
 ["مسیرهای عمومی","از ورودی‌ها و راه‌های رسمی پارک برای رسیدن به بخش‌های جنگلی و فضایی باز استفاده کنید. مسیر را مطابق توان و شیب انتخاب کنید."],
 ["چشم‌انداز","از Kondiaronk lookout نمای داون‌تاون و اطراف را ببینید؛ زمان طلوع یا غروب بسته به وضعیت هوا جذاب است."],
 ["پیک‌نیک","از فضاهای تعیین‌شده استفاده کنید و مقررات زباله، حیوان همراه و آتش را رعایت کنید."],
 ["زمستان","لباس، کفش و تجهیزات مناسب سطح لغزنده همراه داشته باشید؛ ساعات مرکز خدمات و شرایط مسیر را قبل از حرکت بررسی کنید."]],[royal,view,winter]),
 guide("viewpoints","ویوپوینت‌ها و بهترین نماهای مونترال","ترکیب چشم‌انداز بالای تپه، کنار رود و فضای جزیره‌ای به شناخت جغرافیای شهر کمک می‌کند.",[
 ["Kondiaronk","از چشم‌انداز رسمی Mont-Royal نمای ساختمان‌های مرکزی را تماشا کنید. مسیر صعود بسته به نقطه آغاز متفاوت است."],
 ["ساحل و بندر","کنار آب در Old Port برای قاب‌گرفتن معماری و رود مناسب است؛ از مسیرهای عمومی خارج نشوید."],
 ["Parc Jean-Drapeau","فضاهای عمومی جزیره‌ها برای چشم‌انداز روبه‌روی شهر مناسب‌اند؛ دسترسی در روزهای رویداد را بررسی کنید."],
 ["عکاسی","روز صاف برای دورنما و ساعت نزدیک غروب برای نور نرم مناسب است؛ دید و هوا تضمین‌شده نیستند و سه‌پایه نباید مسیر را مسدود کند."]],[view,old,jean]),
 guide("lachine-canal","کانال لاشین؛ پیاده‌روی و دوچرخه‌سواری","کانال تاریخی Lachine فضای مناسبی برای گردش کنار آب و شناخت گذشته صنعتی مونترال است.",[
 ["مسیر","قسمتی از مسیر عمومی کانال را انتخاب کنید؛ لازم نیست مسیر کامل را در یک روز طی کنید. علائم مشترک دوچرخه و عابر را رعایت کنید."],
 ["بازار اتواتر","خرید میان‌وعده یا بازدید از بازار را با توقف کنار کانال ترکیب کنید."],
 ["دوچرخه","از دوچرخه مناسب و مسیر مجاز استفاده کنید؛ در صورت استفاده از BIXI مناطق سرویس و مهلت اجاره را بررسی کنید."],
 ["قبل از حرکت","کارهای عمرانی، بسته‌شدن پل و مسیر و امکانات سرویس بهداشتی ممکن است تغییر کنند؛ اطلاعیه Parks Canada را ببینید."]],[canal,works,market,bixi]),
 guide("jean-drapeau","جزیره‌های پارک ژان‌دراپو؛ طبیعت و تفریح","Parc Jean-Drapeau در جزیره‌های Sainte-Hélène و Notre-Dame برای گردش و برنامه‌های فصلی مناسب است.",[
 ["بازدید","فضاهای عمومی پارک را پیاده بگردید و درباره باغ‌ها یا امکاناتی که در روز انتخابی قابل دسترسی هستند تحقیق کنید."],
 ["ساحل Jean-Doré","در فصل فعال می‌توان از ساحل و خدمات مرتبط استفاده کرد؛ شنا فقط در زمان و محدوده مجاز."],
 ["رویدادها","ممکن است بخشی از پارک برای جشنواره یا مسابقه محدود باشد. بلیت و مقررات ورود را جداگانه بررسی کنید."],
 ["دسترسی","مسیر مترو و اطلاعات دسترسی پارک را قبل از حرکت کنترل کنید؛ برنامه برگشت را در روز رویداد تنظیم کنید."]],[jean,beach,stm]),
 guide("beaches","ساحل‌ها و تفریحات آبی مونترال بزرگ","دسترسی به آب به معنی مجاز بودن شنا نیست؛ ساحل‌های رسمی در فصل و شرایط معین مناسب‌اند.",[
 ["Jean-Doré","از ساحل رسمی Parc Jean-Drapeau در زمان فعالیت و با رعایت ظرفیت استفاده کنید."],
 ["Cap-Saint-Jacques","این پارک بزرگ غرب جزیره مونترال امکانات فصلی طبیعت‌گردی و ساحل دارد."],
 ["Oka","برای گردش خارج از مرکز شهر، پارک ملی استانی Oka را بررسی کنید؛ ورود، پارکینگ و ساحل ممکن است هزینه و محدودیت داشته باشد."],
 ["ایمنی","اطلاعیه کیفیت آب، پرچم‌ها، حضور نجات‌غریق و شرایط هوا را قبل از شنا بررسی کنید؛ برای کودکان نظارت مستقیم ضروری است."]],[beach,cap,oka]),
 guide("parks-gardens","پارک‌ها و باغ‌های مونترال","مونترال مجموعه گسترده‌ای از پارک‌های شهری و مراکز باغبانی دارد.",[
 ["پارک Jeanne-Mance","برای قدم‌زدن، فضای باز و مشاهده زندگی محله Plateau مناسب است؛ امکانات ورزشی یا رویدادها را پیش از مراجعه کنترل کنید."],
 ["باغ گیاه‌شناسی","Jardin botanique بخشی از Espace pour la vie است؛ باغ‌های فضای باز و گلخانه‌ها ممکن است برنامه متفاوت داشته باشند."],
 ["پارک Mont-Royal","برای طبیعت و دور شدن کوتاه از خیابان‌های مرکزی، مسیر رسمی متناسب با زمان خود انتخاب کنید."],
 ["فصل","در بهار و تابستان گل‌ها و در پاییز رنگ برگ‌ها جذاب‌اند؛ ساعت و وضعیت پارک و بلیت باغ گیاه‌شناسی را از منبع رسمی ببینید."]],[jeanne,espace,royal,parks]),
 guide("hiking-walking","هایکینگ سبک و مسیرهای پیاده‌روی","برای طبیعت‌گردی بدون سفر طولانی، از مسیرهای شهری و پارک‌های اطراف شروع کنید.",[
 ["پارک Mont-Royal","مسیرهای مشخص با شیب‌های مختلف دارد؛ زمان رفت و برگشت را متناسب با آمادگی انتخاب کنید."],
 ["Bois-de-l’Île-Bizard","در غرب جزیره منطقه طبیعت‌گردی و حیات‌وحش را از مسیرهای مجاز ببینید."],
 ["Mont-Saint-Bruno","در ساحل جنوبی، پارک ملی استانی برای پیاده‌روی و شناخت طبیعت مناسب است؛ نقشه و مقررات ورود را ببینید."],
 ["آمادگی","آب، کفش مناسب، شارژ گوشی و لباس متناسب همراه داشته باشید؛ وضعیت مسیر، یخ، برف یا تعطیلی فصلی را کنترل کنید."]],[royal,bizard,bruno]),
 ]},
 {title:"گردش در شهرهای مونترال بزرگ",guides:[
 guide("laval","لاوال‌گردی؛ مرکز طبیعت و کازمودوم","لاوال در شمال جزیره مونترال، گزینه‌هایی برای خانواده و طبیعت‌گردی دارد.",[
 ["Centre de la nature","فضای سبز و فعالیت‌های فصلی این پارک را متناسب با آب‌وهوا انتخاب کنید."],
 ["Cosmodôme","برای تجربه آموزشی درباره فضا و نجوم، برنامه‌های مرکز را بررسی کنید. نوع فعالیت، سن مناسب و بلیت ممکن است متفاوت باشد."],
 ["برنامه یک روز","برای صبح پارک و بعدازظهر یک برنامه سرپوشیده انتخاب کنید. میان این دو زمان سفر در نظر بگیرید."],
 ["دسترسی","اتوبوس، مترو و منطقه تعرفه‌ای مسیر را بررسی کنید؛ در صورت رانندگی ساعت پارکینگ و ورود را کنترل کنید."]],[laval,cosmos,artm]),
 guide("longueuil","لونگوی‌گردی؛ پارک میشل شارتران و ساحل جنوبی","لونگوی در ساحل جنوبی رود سن‌لوران برای گردش محلی و مسیرهای طبیعت‌گردی مقصد مناسبی است.",[
 ["Parc Michel-Chartrand","از مسیرهای رسمی پارک برای پیاده‌روی و مشاهده طبیعت استفاده کنید. حیوانات وحشی را از فاصله مناسب ببینید و غذا ندهید."],
 ["گردش محلی","قبل یا بعد از پارک برای توقف در محله‌های شهری Longueuil وقت بگذارید و امکانات روز را از شهرداری بررسی کنید."],
 ["رفت‌وآمد","برای سفر از مونترال نوع بلیت منطقه‌ای مناسب را تعیین کنید. از ایستگاه مقصد تا پارک ممکن است اتوبوس یا پیاده‌روی لازم باشد."],
 ["فصل","در زمستان وضعیت مسیرها و در تابستان اطلاعیه گرما و امکانات پارک را پیش از مراجعه ببینید."]],[longueuil,artm,stm]),
 guide("boucherville-islands","جزایر بوشرویل؛ طبیعت و دوچرخه‌سواری","پارک ملی استانی Îles-de-Boucherville در میان رود سن‌لوران، فرصتی برای گردش طبیعت نزدیک شهر است.",[
 ["مسیرها","نقشه پارک را بررسی کرده و مسیر مجاز را برای پیاده‌روی یا دوچرخه انتخاب کنید. مشاهده حیات‌وحش بدون نزدیک شدن یا ایجاد مزاحمت انجام شود."],
 ["آب و پیک‌نیک","امکانات تفریح در آب و محل توقف بسته به فصل و مقررات متغیر است؛ فقط از مناطق مجاز استفاده کنید."],
 ["ورود","شرایط پرداخت حق ورود، رزرو احتمالی، تجهیزات و سرویس‌های فعال را از Sépaq کنترل کنید."],
 ["برنامه","نیم روز یا یک روز برای طبیعت در نظر بگیرید؛ زمان سفر و برگشت و وضعیت آب‌وهوا را جداگانه بررسی کنید."]],[boucher,boucherPlan]),
 guide("mont-saint-bruno","مون‌سن‌برونو؛ جنگل و دریاچه‌های ساحل جنوبی","Parc national du Mont-Saint-Bruno برای تماشای دریاچه، جنگل و گردش فصلی نزدیک مونترال مناسب است.",[
 ["طبیعت","مسیرهای تعیین‌شده را به تناسب فاصله و شیب انتخاب کنید؛ حریم تالاب و دریاچه را رعایت کنید."],
 ["فعالیت","از فعالیت‌های مجاز فصل بهره ببرید؛ شنا، دوچرخه یا فعالیت زمستانی در همه بخش‌ها مجاز نیست."],
 ["هزینه","قیمت حق ورود، نیاز رزرو و اجاره تجهیزات را پیش از سفر ببینید."],
 ["آماده‌سازی","خوراک و آب همراه ببرید و آدرس ورودی رسمی و ساعت بسته‌شدن مسیر را کنترل کنید."]],[bruno,["Sépaq — National parks","https://www.sepaq.com/en/destinations/national-parks"]]),
 guide("west-island","وست‌آیلند؛ پارک‌های کنار آب و غرب مونترال","غرب جزیره برای گردش آرام‌تر در پارک‌های وسیع و محله‌های کنار آب مناسب است.",[
 ["Cap-Saint-Jacques","پارک بزرگ غرب جزیره امکانات طبیعت‌گردی و فصلی دارد. از نقشه ورودی و امکانات فعلی استفاده کنید."],
 ["Bois-de-l’Île-Bizard","پیاده‌روی و تماشای چشم‌انداز طبیعی را در مسیرهای عمومی دنبال کنید."],
 ["محله‌های غربی","از مراکز محلی و فضای عمومی دیدن کنید؛ فاصله‌های بیشتر باعث می‌شود برنامه‌های چند محله را با زمان کافی بچینید."],
 ["دسترسی","مسیرهای اتوبوس یا قطار، محل پارکینگ و وضعیت آب‌وهوا را کنترل کنید؛ امکانات ساحلی وابسته به فصل‌اند."]],[west,cap,bizard]),
 guide("oka-north-shore","اوکا و ساحل شمالی؛ طبیعت و گردش یک‌روزه","پارک ملی استانی Oka در منطقه شمال‌غربی مونترال برای برنامه طبیعت‌گردی خارج از مرکز شهر مناسب است.",[
 ["مسیرها","مسیر پیاده‌روی متناسب با توان انتخاب کنید؛ مسیرهای باز را از Sépaq کنترل کنید."],
 ["ساحل","در فصل مجاز، امکانات ساحلی گزینه گردش است. فقط در محدوده و زمان رسمی شنا کنید."],
 ["پیک‌نیک یا شب‌مانی","محل مجاز پیک‌نیک را انتخاب کنید. برای کمپینگ، رزرو و امکانات محل مشخص را بررسی کنید."],
 ["برنامه","زمان سفر، هزینه ورود و پارکینگ، ترافیک برگشت و فصل را قبل از حرکت در نظر بگیرید."]],[oka,camp]),
 ]},
 {title:"تفریحات خانوادگی، رایگان و فرهنگی",guides:[
 guide("free-activities","تفریحات رایگان و کم‌هزینه مونترال","با انتخاب فضاهای عمومی و برنامه‌های فرهنگی رایگان، می‌توان گردش کم‌هزینه‌ای داشت.",[
 ["پارک و محله","پارک Mont-Royal، مسیرهای عمومی کانال و مونترال قدیم را انتخاب کنید؛ برنامه‌ای بدون بلیت برای قدم‌زدن و عکاسی بسازید."],
 ["برنامه فرهنگی","صفحه گردشگری شهر درباره رویدادها و فعالیت‌های رایگان فصل اطلاعات می‌دهد. ثبت‌نام و ظرفیت را حتی برای برنامه رایگان بررسی کنید."],
 ["کتابخانه","فعالیت‌های شعب کتابخانه و برنامه‌های محلی را مرور کنید؛ برای برخی خدمات عضویت لازم است."],
 ["هزینه پنهان","هزینه حمل‌ونقل، پارکینگ، غذا و اجاره تجهیزات را جدا در نظر بگیرید؛ رایگان بودن ورود به معنی رایگان بودن همه فعالیت‌ها نیست."]],[freeSummer,freeWinter,royal,library]),
 guide("family-kids","تفریحات خانوادگی و گردش با کودکان","ترکیب جاذبه آموزشی، پارک و توقف‌های کوتاه برای گردش با کودکان مناسب است.",[
 ["علوم و طبیعت","Biodôme، Jardin botanique، Insectarium و Planétarium از گزینه‌های Espace pour la vie هستند؛ انتخاب را با سن کودک و ساعت فعالیت هماهنگ کنید."],
 ["فضای باز","در پارک‌های شهری یا Centre de la nature لاوال، فعالیت کوتاه و امکان استراحت در نظر بگیرید."],
 ["برنامه بارانی","فعالیت سرپوشیده مناسب کودک را با توجه به بلیت و ظرفیت از قبل انتخاب کنید."],
 ["تدارک","آب، میان‌وعده، لباس متناسب، مسیر کالسکه و سرویس بهداشتی را پیش از خروج بررسی کنید."]],[espace,family,laval]),
 guide("rainy-day","روز بارانی یا برفی در مونترال کجا برویم؟","در هوای نامناسب، برنامه سرپوشیده نزدیک حمل‌ونقل عمومی انتخاب بهتری برای حفظ انعطاف گردش است.",[
 ["موزه‌ها","از میان موزه‌های هنر و تاریخ، نمایشگاه مورد علاقه را انتخاب کنید. برای بلیت و ساعت آخر ورود صفحه موزه را ببینید."],
 ["علوم","Biodôme و Planétarium گزینه‌های آموزشی سرپوشیده‌اند؛ زمان انتخابی و محدودیت سنی برنامه‌ها را بررسی کنید."],
 ["مرکز شهر","خرید، قهوه و فضاهای سرپوشیده مرکز را با مترو ترکیب کنید؛ ساعات اتصال مسیرها متغیر است."],
 ["ملاحظات زمستان","در بارش سنگین یا یخ‌بندان هشدارهای حمل‌ونقل را دنبال کنید؛ در صورت نامناسب بودن راه، سفر را به تعویق بیندازید."]],[museums,family,espace,stm]),
 guide("museums-art","موزه‌ها، معماری و گالری‌های مونترال","برای آشنایی با فرهنگ مونترال، مجموعه‌های هنر، تاریخ، باستان‌شناسی و طبیعت را با هم مقایسه کنید.",[
 ["هنر","موزه هنرهای زیبای مونترال و گالری‌های فرهنگی را بسته به نمایشگاه جاری انتخاب کنید."],
 ["تاریخ","Pointe-à-Callière در مونترال قدیم برای بررسی تاریخ و باستان‌شناسی شهر مناسب است."],
 ["علم و طبیعت","در Espace pour la vie موزه یا محیط علمی مورد علاقه را با سن و زمان بازدید تطبیق دهید."],
 ["زمان‌بندی","در روز یک یا دو مقصد نزدیک انتخاب کنید؛ قیمت، تخفیف، رزرو و روز تعطیلی را از صفحه رسمی جاذبه ببینید."]],[museums,history,espace]),
 guide("nightlife","شب‌گردی، اجرای زنده و هنر مونترال","مونترال عصرها ترکیبی از رستوران، اجرای زنده، تئاتر و محله‌های پررفت‌وآمد ارائه می‌دهد.",[
 ["Quartier des spectacles","تقویم اجراها، جشنواره‌ها و برنامه‌های عمومی را برای تاریخ انتخابی بررسی کنید."],
 ["محله‌های دیگر","Plateau و Mile End برای رستوران، کافه و برنامه‌های فرهنگی گزینه‌های متنوعی دارند. برای صندلی یا ورود، رزرو را بررسی کنید."],
 ["انتخاب برنامه","نوع موسیقی، زبان اجرا، هزینه ورودی، محدودیت سنی و شرایط لغو را قبل از خرید بلیت بخوانید."],
 ["برگشت","ساعت آخر مترو و اتوبوس، مسیر برگشت و هوای شب را از قبل بررسی کنید؛ اگر قرار است رانندگی کنید، برنامه بازگشت ایمن داشته باشید."]],[shows,night,plateau,stm]),
 guide("seasonal","تفریحات فصلی؛ بهار، تابستان، پاییز و زمستان","چهار فصل مونترال برنامه‌های متفاوتی دارد؛ بهتر است مقصد را با هوا و وضعیت روز تطبیق دهید.",[
 ["بهار و تابستان","پارک‌ها، باغ‌ها و مسیر کانال مناسب‌اند. فعالیت ساحلی تنها در فصل و شرایط مجاز انجام می‌شود."],
 ["پاییز","تماشای رنگ برگ‌ها در Mont-Royal یا پارک‌های بیرون شهر را با یک گردش کوتاه ترکیب کنید."],
 ["زمستان","اسکیت در پیست‌های رسمی یا پیاده‌روی زمستانی را با لباس مناسب و بررسی سطح یخ انجام دهید."],
 ["برنامه‌ریزی","تقویم جشنواره‌ها و اطلاعات بسته شدن مسیرها را از منابع رسمی بگیرید؛ هیچ فعالیت فصلی در تاریخ خاص تضمین‌شده نیست."]],[freeSummer,royal,winter,ice]),
 ]},
 {title:"برنامه سفر، کمپینگ و حمل‌ونقل",guides:[
 guide("one-day-itinerary","برنامه نیم‌روزه و یک‌روزه گردش در مونترال","یک مسیر پیوسته از جاذبه‌های نزدیک، زمان رفت‌وآمد را کمتر و گردش را لذت‌بخش‌تر می‌کند.",[
 ["نیم‌روز","در مونترال قدیم از Place d'Armes به خیابان‌های تاریخی و بندر قدیمی بروید؛ زمان کافی برای استراحت کنار رود بگذارید."],
 ["یک روز","صبح مونترال قدیم، ظهر مرکز شهر یا بازار و عصر Mont-Royal را انتخاب کنید. برای مسیر بین مناطق از مترو یا اتوبوس کمک بگیرید."],
 ["جایگزین بارانی","یک موزه و بازار سرپوشیده را به جای مسیر طولانی پیاده انتخاب کنید."],
 ["قبل از حرکت","ساعت فعالیت، قیمت بلیت و مسیر مناسب را کنترل کنید؛ در زمستان زمان روشنایی روز کمتر است."]],[trip,old,royal,stm]),
 guide("day-trips","سفر یک‌روزه از مونترال؛ لورنتید و شهرهای اطراف","برای گردش خارج از مونترال بزرگ، مقصد را با فاصله و فصل انتخاب کنید.",[
 ["لورنتید","Mont-Tremblant برای طبیعت، محله تفریحی و فعالیت‌های فصلی شناخته شده است. برنامه و هزینه را مستقیماً از مقصد بررسی کنید."],
 ["Eastern Townships","در شهرها و روستاهای منطقه برای مناظر طبیعی و گردش فرهنگی توقف کنید؛ مسیر بیش از حد طولانی نچینید."],
 ["میراث ملی","Parks Canada مجموعه‌ای از سفرهای روزانه از مونترال معرفی می‌کند؛ ساعات و فصل فعالیت هر مکان را ببینید."],
 ["رفت و برگشت","این مکان‌ها خارج از مونترال بزرگ هستند. زمان رانندگی، وضعیت جاده و روشنایی روز را برای رفت‌وبرگشت و استراحت محاسبه کنید."]],[day,tremblant,townships]),
 guide("camping-picnic","پیک‌نیک و کمپینگ اطراف مونترال","پارک‌های شهری برای پیک‌نیک و پارک‌های Sépaq برای کمپینگ در محل مجاز گزینه‌هایی فراهم می‌کنند.",[
 ["نزدیک شهر","پارک‌های مونترال را برای پیک‌نیک کوتاه انتخاب کنید؛ قوانین باربیکیو، زباله و حیوان همراه را بررسی کنید."],
 ["کمپینگ Oka","برای شب‌مانی، نوع جایگاه و امکانات را در سامانه رسمی رزرو Sépaq ببینید؛ اقامت شبانه خارج از محل مجاز را فرض نکنید."],
 ["جزایر بوشرویل","برای گردش طبیعت و در صورت فعال بودن خدمات، گزینه‌های مجاز محل را از صفحه پارک بررسی کنید."],
 ["تدارک","لباس مناسب، آب و چراغ همراه داشته باشید. به ممنوعیت آتش، شرایط آب‌وهوا، رزرو و زمان ورود توجه کنید."]],[parks,camp,boucherPlan]),
 guide("getting-around","مونترال‌گردی با مترو، اتوبوس، REM، OPUS و BIXI","برای گردش در منطقه مونترال، نوع وسیله و منطقه تعرفه‌ای را مطابق مقصد انتخاب کنید.",[
 ["مترو و اتوبوس","از شبکه STM برای نقاط مرکزی و برخی مسیرهای اطراف استفاده کنید؛ وضعیت آسانسور و تعمیرات را کنترل کنید."],
 ["منطقه‌ها","برای سفر به لاوال، لونگوی و دیگر شهرها از نقشه ARTM استفاده کنید و نوع بلیت سازگار با همه وسایل مسیر را انتخاب کنید."],
 ["دوچرخه","BIXI برای برخی مسیرهای شهری مناسب است؛ محدوده ایستگاه، قیمت، زمان اجاره و وضعیت فصل را ببینید."],
 ["برنامه برگشت","زمان آخر سرویس را قبل از حرکت بررسی کنید. کارت OPUS بلیت مناسب را جایگزین نمی‌کند؛ درباره دسترسی در هوای نامساعد برنامه جایگزین داشته باشید."]],[stm,artm,bixi]),
 ]},
];
export const allMontrealGuides=montrealGuideGroups.flatMap(g=>g.guides);
export const getMontrealGuide=(path:string)=>allMontrealGuides.find(g=>g.articlePath===path);
export const showMontrealGuides=(s:BrowseState)=>s.city==="montreal"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
