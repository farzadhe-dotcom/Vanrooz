import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";
export const ottawaGuidePath="/guides/ottawa";
export const ottawaGuideTitle="اتاواگردی";
export const ottawaGuideIntro="راهنمای فارسی گردش و تفریح در پایتخت کانادا، اتاوا در انتاریو؛ جاذبه‌ها، تاریخ، طبیعت، محله‌ها و سفرهای نزدیک از جمله گتینو در کبک.";
export const ottawaGuideReviewedOn="2026-12-16";
type Section=[string,...string[]];
type Source=[string,string];
export type OttawaGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):OttawaGuide{
 return {id,title,articlePath:ottawaGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const t="https://ottawatourism.ca/en/";
const n="https://ncc-ccn.gc.ca/places/";
const city="https://ottawa.ca/en/";
const top:Source=["Ottawa Tourism — Top things to do",t+"ottawa-insider/top-10-things-to-do-in-ottawa"];
const tours:Source=["Ottawa Tourism — Parliament Hill tours",t+"ottawa-insider/parliament-hill-free-tours-and-programming"];
const parl:Source=["Parliament of Canada — Visit","https://library-biblio.parl.ca/sites/Visit/default/en_CA/"];
const senate:Source=["Senate of Canada — Visit the Senate","https://sencanada.ca/en/about/visit-the-senate/"];
const canal:Source=["Parks Canada — Rideau Canal","https://parks.canada.ca/lhn-nhs/on/rideau"];
const locks:Source=["Parks Canada — Lockstations","https://parks.canada.ca/lhn-nhs/on/rideau/visit/posteeclusage-lockstation"];
const byward:Source=["Ottawa Tourism — ByWard Market and Rideau Street",t+"about-ottawa/neighbourhoods/byward-market-rideau-street"];
const hood:Source=["Ottawa Tourism — Neighbourhoods and countryside",t+"about-ottawa/neighbourhoods"];
const glebe:Source=["Ottawa Tourism — Glebe and Old Ottawa South",t+"about-ottawa/neighbourhoods/glebe-old-ottawa-south"];
const west:Source=["Ottawa Tourism — Wellington West",t+"about-ottawa/neighbourhoods/wellington-west"];
const food:Source=["Ottawa Tourism — Restaurants and culinary experiences",t+"see-and-do/ottawa-restaurants"];
const major:Source=["NCC — Major's Hill Park",n+"majors-hill-park"];
const dow:Source=["NCC — Commissioners Park and Dow's Lake",n+"commissioners-park-and-dows-lake"];
const kiweki:Source=["NCC — Kìwekì Point",n+"kiweki-point"];
const path:Source=["NCC — Capital Pathway",n+"capital-pathway/"];
const closures:Source=["NCC — Closures","https://ncc-ccn.gc.ca/closures"];
const parks:Source=["City of Ottawa — Parks",city+"recreation-and-parks/facilities/parks-and-green-space"];
const beach:Source=["City of Ottawa — Beaches",city+"recreation-and-parks/swimming/outdoor-swim-and-splash/beaches"];
const beachLoc:Source=["City of Ottawa — Beach locations",city+"recreation-and-parks/swimming/outdoor-swim-and-splash/beaches/beaches-locations-parking-and-contacts"];
const green:Source=["NCC — Hiking and walking in the Greenbelt",n+"hiking-and-walking-greenbelt"];
const mer:Source=["NCC — Mer Bleue Bog Trail",n+"mer-bleue-bog-trail"];
const farm:Source=["Agriculture and Agri-Food Canada — Central Experimental Farm","https://agriculture.canada.ca/en/contact-agriculture-and-agri-food-canada/central-experimental-farm/farm-attractions"];
const sunset:Source=["Ottawa Tourism — Where to watch sunsets",t+"ottawa-insider/where-to-watch-sunsets-in-ottawa"];
const parkG:Source=["NCC — Gatineau Park hiking",n+"hiking-and-walking-gatineau-park"];
const pink:Source=["NCC — Pink Lake",n+"pink-lake"];
const lookG:Source=["NCC — Gatineau Park scenic lookouts",n+"scenic-lookouts"];
const driveG:Source=["NCC — Driving through Gatineau Park",n+"driving-through-gatineau-park"];
const gat:Source=["Ottawa Tourism — Gatineau and Outaouais",t+"about-ottawa/neighbourhoods/gatineau-and-outaouais-region"];
const confluence:Source=["NCC — Confluence Park",n+"confluence-park"];
const camping:Source=["NCC — Camping in Gatineau Park",n+"camping-and-accommodations-in-gatineau-park"];
const ice:Source=["NCC — Skateway ice conditions",n+"skateway-ice-conditions"];
const skate:Source=["NCC — Rideau Canal Skateway",n+"rideau-canal-skateway"];
const tulip:Source=["Canadian Tulip Festival","https://tulipfestival.ca/"];
const rideau:Source=["Governor General — Rideau Hall guided tours","https://www.gg.ca/en/visit-us/rideau-hall/what-see-and-do/residence/guided-tours"];
const art:Source=["Canadian Heritage — Museums and galleries","https://www.canada.ca/en/canadian-heritage/services/museums-galleries-capital.html"];
const museums:Source=["Ottawa Tourism — Museums",t+"see-and-do/ottawa-museums"];
const nature:Source=["Canadian Museum of Nature — Plan your visit","https://nature.ca/en/visit-us/plan-your-visit/"];
const war:Source=["Canadian War Museum — Plan your visit","https://www.warmuseum.ca/plan-your-visit"];
const hist:Source=["Canadian Museum of History — Plan your visit","https://www.historymuseum.ca/plan-your-visit"];
const ingenium:Source=["Ingenium — Museums","https://ingenium.ca/en/museums/"];
const families:Source=["Ottawa Tourism — Family activities",t+"see-and-do/family-activities-ottawa"];
const free:Source=["Ottawa Tourism — Free or nearly free activities",t+"ottawa-insider/free-or-nearly-free-activities-in-spring-summer-and-fall-in-ottawa"];
const library:Source=["Ottawa Public Library — Programs and events","https://booking.biblioottawalibrary.ca/"];
const night:Source=["Ottawa Tourism — Nightlife",t+"see-and-do/nightlife-ottawa"];
const music:Source=["Ottawa Tourism — Live music",t+"ottawa-insider/best-live-music-spots-in-ottawa"];
const kanata:Source=["Ottawa Tourism — Kanata, Stittsville and Bells Corners",t+"about-ottawa/neighbourhoods/kanata-stittsville-bells-corners"];
const orleans:Source=["Ottawa Tourism — Orléans",t+"about-ottawa/neighbourhoods/orleans"];
const manotick:Source=["Ottawa Tourism — Manotick Village",t+"about-ottawa/neighbourhoods/manotick-village"];
const almonte:Source=["Mississippi Mills — Almonte Riverwalk","https://www.mississippimills.ca/explore-and-play/beaches-parks-trails/trails/almonte-riverwalk/"];
const itinerary:Source=["Ottawa Tourism — Itineraries",t+"plan-your-visit/itineraries"];
const transit:Source=["Ottawa Tourism — Getting around",t+"plan-your-visit/getting-around"];
const oc:Source=["Ottawa Tourism — OC Transpo",t+"transportation/oc-transpo"];
const sto:Source=["STO — Travelling with OC Transpo","https://www.sto.ca/en/useful-information/complemetary-services/travelling-with-oc-transpo/"];
export const ottawaGuideGroups=[
 {title:"جاهای دیدنی، تاریخ و محله‌گردی",guides:[
 guide("top-attractions","جاهای دیدنی اتاوا برای اولین گردش","پایتخت کانادا محل دیدنی بناهای ملی، کانال تاریخی، موزه‌ها و مسیرهای کنار رودخانه است.",[
 ["مرکز تاریخی","از محوطه عمومی Parliament Hill و مرکز شهر شروع کنید. تور ساختمان‌های پارلمان را جدا رزرو کنید و محدودیت‌های عمرانی و امنیتی را در نظر بگیرید."],
 ["کانال ریدو","در امتداد مسیرهای عمومی کنار کانال پیاده‌روی کنید و آب‌بندهای تاریخی نزدیک رودخانه اتاوا را ببینید."],
 ["محله و هنر","بازار ByWard، Major's Hill Park و گالری ملی را با توجه به ساعت و هزینه ورود در برنامه قرار دهید."],
 ["برنامه مناسب","اگر دو روز دارید، روز اول مرکز و روز دوم موزه یا پارک طبیعت را انتخاب کنید؛ وضعیت دسترسی را قبل از حرکت ببینید."]],[top,canal,byward,major]),
 guide("parliament-hill","پارلمان کانادا؛ بازدید از مجلس و سنا","Parliament Hill نماد پایتخت و محل نهادهای قانون‌گذاری فدرال است. محل بازدید بخش‌های مختلف با پروژه بازسازی تغییر می‌کند.",[
 ["محوطه","از فضای عمومی مجاز برای دیدن معماری و چشم‌انداز رودخانه استفاده کنید. مقررات دسترسی و تجمع‌ها ممکن است مسیرها را تغییر دهند."],
 ["مجلس و سنا","تورهای رسمی پیش‌بینی‌شده در برنامه بازدید پارلمان را بررسی کنید؛ محل ورود مجلس عوام و سنا یکسان نیست."],
 ["رزرو","بلیت رایگان برخی تورها نیز نیازمند رزرو است. مدارک، زمان حضور و محدودیت وسایل را از راهنمای رسمی بخوانید."],
 ["پیشنهاد","بازدید پارلمان را با کانال، پارک Major's Hill یا وعده غذا در محله ByWard ترکیب کنید."]],[parl,senate,tours]),
 guide("rideau-canal","کانال ریدو؛ آب‌بندها، تاریخ و پیاده‌روی","Rideau Canal یک مکان تاریخی ملی کاناداست و بخشی از مسیر آن از قلب اتاوا می‌گذرد.",[
 ["آب‌بندها","از اطراف Ottawa Locks و مسیرهای عمومی برای شناخت سازوکار و تاریخ کانال دیدن کنید. وارد مناطق عملیاتی و محدود نشوید."],
 ["گردش کنار آب","از بخش کوتاهی از مسیر عمومی و نقاط نزدیک Dow's Lake استفاده کنید. مسیر مشترک عابر و دوچرخه را رعایت کنید."],
 ["فصل سرما","در زمستان فقط زمانی روی کانال اسکیت کنید که NCC بخش مشخص را رسماً باز و ایمن اعلام کرده باشد."],
 ["زمان‌بندی","ساعات کار آب‌بندها، خدمات قایق‌سواری و مسیرهای بسته فصلی‌اند؛ برنامه جاری را کنترل کنید."]],[canal,locks,skate,path]),
 guide("byward-market","بازار بای‌وارد و خیابان ریدو","ByWard Market منطقه‌ای تاریخی در مرکز اتاوا با بازار، غذا، فروشگاه و زندگی شهری است.",[
 ["بازارگردی","در خیابان‌های عمومی بازار به غرفه‌های محصول، فروشگاه و خوراکی سر بزنید. حضور غرفه‌ها و ساعات فروش به فصل وابسته است."],
 ["غذا","برای میان‌وعده و وعده کامل، منو و هزینه نهایی را مقایسه کنید؛ قیمت و نوع غذا بین فروشندگان فرق دارد."],
 ["محله","از بازار تا پارک Major's Hill و نزدیک گالری ملی پیاده بروید. فروشگاه‌ها و مکان‌های فرهنگی را با ساعت خود تطبیق دهید."],
 ["شب","در عصرهای پررفت‌وآمد، رزرو رستوران، مسیر برگشت و ساعات حمل‌ونقل عمومی را پیش‌بینی کنید."]],[byward,major,food,night]),
 guide("rideau-hall","ریدوهال و معماری منطقه پایتخت","Rideau Hall محل اقامت رسمی فرماندار کل کاناداست و برنامه بازدید عمومی آن مجموعه‌ای از تاریخ و معماری را معرفی می‌کند.",[
 ["بازدید","از برنامه رسمی Guided Tour برای شناخت ساختمان، آثار و کارکردهای محل استفاده کنید؛ بازدید تابع برنامه کاری و مقررات امنیتی است."],
 ["محوطه","بخش‌های عمومی باغ و فضای سبز را مطابق اطلاعیه دسترسی بگردید و به محدوده‌های خصوصی و حفاظت‌شده احترام بگذارید."],
 ["معماری","بازدید از ریدوهال را می‌توان با دیدن بیرونی بناهای تاریخی مرکز شهر و موزه‌ها تکمیل کرد."],
 ["قبل از حرکت","رزرو، محل ورود، ساعت و مقررات حمل وسایل را از سایت رسمی کنترل کنید."]],[rideau,["NCC — Rideau Hall",n+"rideau-hall"],top]),
 ]},
 {title:"طبیعت، پارک‌ها، سواحل و چشم‌انداز",guides:[
 guide("parks-gardens","پارک‌ها و باغ‌های دیدنی اتاوا","پارک‌های پایتخت در مرکز شهر و کنار کانال برای گردش رایگان و تماشای طبیعت مناسب‌اند.",[
 ["Major's Hill","این پارک مرکزی برای توقف بین ByWard Market و مناطق فرهنگی و تماشای رودخانه مناسب است."],
 ["Commissioners Park","پارک نزدیک Dow's Lake با باغ‌های گل و نمایش فصلی لاله‌ها شناخته می‌شود."],
 ["Central Experimental Farm","از Arboretum و فضاهای مجاز مجموعه برای شناخت انواع درختان و گیاهان استفاده کنید. زمین‌های پژوهشی محل گردش عمومی نیستند."],
 ["پیک‌نیک","از محل‌های تعیین‌شده استفاده کنید و مقررات آتش، زباله، پارکینگ و دسترسی را بررسی کنید."]],[major,dow,farm,parks]),
 guide("viewpoints","ویوپوینت‌ها و چشم‌اندازهای رودخانه اتاوا","رودخانه اتاوا دو استان را از هم جدا می‌کند و نقاط عمومی طرفین برای دیدن پایتخت مناسب‌اند.",[
 ["Kìwekì Point","این چشم‌انداز نزدیک گالری ملی برای دیدن رودخانه و ساختمان‌های ملی مناسب است. فقط در مسیرهای باز حرکت کنید."],
 ["Major's Hill","از فضای باز پارک برای دیدن معماری و رودخانه و عکاسی روز استفاده کنید."],
 ["غروب","اطراف مسیر کنار آب یا نقاط معرفی‌شده توسط گردشگری رسمی را متناسب با جهت نور انتخاب کنید؛ دید به وضعیت آب‌وهوا وابسته است."],
 ["طرف کبک","برای چشم‌انداز متفاوت از اتاوا، Confluence Park در گتینو یا چشم‌اندازهای پارک گتینو را بررسی کنید؛ هر دو در کبک‌اند."]],[kiweki,major,sunset,confluence,lookG]),
 guide("beaches","سواحل و تفریحات آبی اتاوا","با اینکه اتاوا کنار اقیانوس نیست، ساحل‌های شهری رودخانه‌ای و امکانات فصلی تفریح آبی دارد.",[
 ["Britannia","ساحل غرب شهر را برای برنامه کنار آب و فضای عمومی در نظر بگیرید؛ فصل فعالیت خدمات را بررسی کنید."],
 ["Mooney's Bay","در جنوب مرکز شهر، از پارک و ساحل رسمی در محدوده مجاز استفاده کنید."],
 ["Petrie Island","در شرق اتاوا، مسیرها و ساحل‌های تعیین‌شده را با توجه به وضعیت آب و امکانات انتخاب کنید."],
 ["ایمنی","شنا تنها در محدوده و شرایط مجاز؛ کیفیت آب، هشدارها، ساعات نجات‌غریق و قوانین ساحل را از شهرداری ببینید."]],[beach,beachLoc,parks]),
 guide("greenbelt-hiking","هایکینگ سبک در گرین‌بلت و مر بلو","Greenbelt مجموعه‌ای از زمین‌های سبز حفاظت‌شده پیرامون اتاواست و مسیرهای متنوعی دارد.",[
 ["Mer Bleue","مسیر رسمی تالاب و بخش چوبی را مطابق علائم طی کنید؛ برای حفاظت از زیستگاه از مسیر خارج نشوید."],
 ["مسیرهای دیگر","نقشه مسیرهای Greenbelt را بررسی کنید و با فاصله و توانایی خود، گزینه‌ای کوتاه یا طولانی‌تر برگزینید."],
 ["تجهیزات","کفش مناسب، آب، شارژ گوشی و لباس متناسب همراه ببرید؛ در فصل سرد احتمال یخ و بسته‌شدن مسیر وجود دارد."],
 ["قبل از رفتن","محل پارکینگ، محدودیت حیوان همراه و اطلاعیه بسته‌شدن مسیر را کنترل کنید."]],[green,mer,closures]),
 guide("cycling-walking","پیاده‌روی و دوچرخه‌سواری کنار رودخانه","شبکه Capital Pathway شهر و مناطق اطراف را به مسیرهای عمومی کنار رود و کانال متصل می‌کند.",[
 ["انتخاب مسیر","یک بخش از مسیر کنار رودخانه یا کانال را بر اساس زمان و شیب انتخاب کنید؛ نیازی به طی کردن کل شبکه در یک روز نیست."],
 ["مسیر مشترک","در مسیرهای مشترک سرعت مناسب داشته باشید، حق تقدم و علامات را رعایت کنید و هنگام سبقت احتیاط کنید."],
 ["توقف","پارک یا نقطه دیدنی مجاز را برای استراحت و عکاسی انتخاب کنید؛ دوچرخه را در جای مناسب پارک کنید."],
 ["تغییرات","قبل از حرکت نقشه و تعطیلی‌های عمرانی را ببینید. برای شب، نور و مسیر امن و در زمستان شرایط سطح را در نظر بگیرید."]],[path,closures,canal]),
 guide("tulip-festival","جشنواره لاله‌های کانادا و گردش بهاری","جشنواره لاله‌ها از رویدادهای شناخته‌شده بهاری پایتخت است و Commissioners Park یکی از نقاط مهم تماشای گل‌هاست.",[
 ["فصل گل","تاریخ جشنواره و زمان شکوفایی واقعی را از برگزارکننده بررسی کنید؛ هوا می‌تواند زمان گل‌دهی را تغییر دهد."],
 ["گردش","مسیر بین گل‌ها و کنار Dow's Lake را پیاده طی کنید؛ ازدحام، دسترسی و مسیر رفت‌وبرگشت را در نظر بگیرید."],
 ["بلیت و برنامه","بازدید فضای عمومی را از برنامه‌های خاص، تورها و فعالیت‌هایی که ممکن است بلیت داشته باشند جدا کنید."],
 ["عکاسی","از مسیر مجاز عکس بگیرید، گل‌ها را نچینید و برای عکس گرفتن به باغچه وارد نشوید."]],[tulip,dow]),
 ]},
 {title:"محله‌ها و گردش در اطراف اتاوا",guides:[
 guide("glebe","گِلیب، لندسداون و جنوب قدیمی اتاوا","Glebe و Old Ottawa South برای گردش محله‌ای، خرید و دسترسی به کانال گزینه‌هایی متفاوت از مرکز شهر فراهم می‌کنند.",[
 ["محله‌گردی","در امتداد خیابان‌های تجاری و مسیرهای عمومی محله قدم بزنید و کافه یا فروشگاه مورد علاقه را انتخاب کنید."],
 ["Lansdowne","تقویم فعالیت‌های مجموعه Lansdowne و رویدادهای محلی را بررسی کنید؛ برخی برنامه‌ها هزینه یا بلیت دارند."],
 ["کانال","بخش نزدیک کانال را برای پیاده‌روی کوتاه به برنامه اضافه کنید."],
 ["رفت‌وآمد","با اتوبوس یا پیاده‌روی برنامه نزدیک و پیوسته بچینید؛ در زمان رویداد وضعیت پارکینگ را بررسی کنید."]],[glebe,canal,oc]),
 guide("wellington-west","ولینگتون وست و گردش محله‌ای","Wellington West با فروشگاه‌های کوچک، غذا و فضای فرهنگی برای تجربه زندگی محلی مناسب است.",[
 ["خیابان‌های محلی","در مسیرهای تجاری عمومی پیاده‌روی کنید و به معماری و فعالیت‌های محله توجه کنید."],
 ["غذا و خرید","فروشگاه و رستوران را بر اساس منو و بودجه و ساعت کاری انتخاب کنید."],
 ["ترکیب گردش","با یک توقف در پارک نزدیک یا مسیر عمومی، یک برنامه چندساعته بسازید."],
 ["برنامه","اگر از مرکز شهر می‌آیید، مسیر O-Train و اتوبوس را بررسی کنید؛ زمان رفت‌وبرگشت را از قبل بدانید."]],[west,hood,food,oc]),
 guide("kanata-stittsville","کاناتا و استیتسویل؛ گردش غرب اتاوا","غرب اتاوا مجموعه‌ای از محله‌های مسکونی، سرگرمی و فضاهای باز است که با مرکز تاریخی متفاوت‌اند.",[
 ["کاناتا","فعالیت‌های خانوادگی، خرید یا برنامه‌های تفریحی را با توجه به روز و ساعت انتخاب کنید."],
 ["استیتسویل","از محله‌های محلی و مسیرهای عمومی برای قدم‌زدن یا توقف در کافه استفاده کنید."],
 ["طبیعت غرب شهر","برای یک پیاده‌روی از مسیرهای مشخص Greenbelt و فضاهای سبز نزدیک استفاده کنید."],
 ["دسترسی","فاصله منطقه با مرکز شهر را در برنامه لحاظ کنید؛ اتوبوس و پارکینگ هر مقصد را جدا بررسی کنید."]],[kanata,green,oc]),
 guide("orleans-manotick","اورلئان و مانوتیک؛ شرق و جنوب اتاوا","Orléans در شرق و Manotick در جنوب شهر از نظر فاصله و نوع گردش متفاوت‌اند؛ بهتر است هر کدام را جدا انتخاب کنید.",[
 ["Orléans","برای فضای محلی و گردش نزدیک Petrie Island، وضعیت ساحل و مسیرهای عمومی را بررسی کنید."],
 ["Manotick","از مرکز روستا، معماری و فضای کنار آب در محدوده عمومی دیدن کنید. این منطقه برای برنامه آرام نیم‌روزه مناسب است."],
 ["هماهنگی","اگر زمان کم دارید فقط یکی را انتخاب کنید، زیرا شرق و جنوب از هم فاصله دارند."],
 ["پیش از سفر","ساعات جاذبه، مسیر حمل‌ونقل یا پارکینگ و شرایط آب‌وهوا را بررسی کنید."]],[orleans,manotick,beachLoc]),
 guide("gatineau","گتینوگردی؛ گردش طرف کبک و موزه تاریخ","گتینو در استان کبک و آن سوی رودخانه اتاوا قرار دارد. سفر به آن بخشی از گردش منطقه پایتخت است، نه گردش در انتاریو.",[
 ["موزه تاریخ کانادا","Canadian Museum of History در گتینو قرار دارد؛ مجموعه‌های مرتبط با تاریخ و فرهنگ و برنامه‌های کودکان را با توجه به باز بودن و ساعت روز بررسی کنید."],
 ["کنار رود","از Confluence Park و مسیرهای عمومی برای دیدن پایتخت از سمت کبک استفاده کنید."],
 ["زبان و مسیر","فرانسوی در گتینو زبان اصلی است؛ برای حمل‌ونقل شبکه STO و اتصال به OC Transpo را بررسی کنید."],
 ["برگشت","پل‌های بین‌استانی و مسیرهای باز را پیش از سفر ببینید؛ برای گردش در کبک راهنماهای اختصاصی استان را هم مرور کنید."]],[gat,hist,confluence,sto]),
 guide("gatineau-park","پارک گتینو؛ پینک‌لیک و ویوپوینت‌ها در کبک","Gatineau Park در استان کبک در نزدیکی اتاوا قرار دارد و برای طبیعت‌گردی مقصد یک‌روزه محبوب است.",[
 ["Pink Lake","از مسیر رسمی پیرامون دریاچه و نقاط دید عمومی استفاده کنید؛ این زیستگاه حساس است و شنا و خارج شدن از مسیر نباید انجام شود."],
 ["چشم‌اندازها","Champlain Lookout و نقاط رسمی دیگر را با توجه به باز بودن مسیر و فصل انتخاب کنید."],
 ["هایکینگ","نقشه NCC را ببینید و مسیر را متناسب با مدت، شیب و توانایی انتخاب کنید؛ در زمستان مسیرهای مجاز متفاوت می‌شوند."],
 ["رفت‌وآمد","جاده‌های پارک محدودیت‌های فصلی و زمانی دارند. پارکینگ، دسترسی، شرایط هوا و مقررات حیوان همراه را کنترل کنید."]],[parkG,pink,lookG,driveG]),
 ]},
 {title:"تفریحات فرهنگی، خانوادگی و رایگان",guides:[
 guide("national-museums","موزه‌های ملی اتاوا و گالری هنر کانادا","پایتخت و منطقه اطراف مجموعه مهمی از موزه‌های ملی هنر، تاریخ و علم را در خود جای داده‌اند.",[
 ["گالری ملی","National Gallery of Canada در نزدیکی مرکز تاریخی است. نمایشگاه‌های جاری و شرایط بلیت را از صفحه رسمی موزه کنترل کنید."],
 ["موزه جنگ و طبیعت","Canadian War Museum و Canadian Museum of Nature موضوع‌های متفاوتی دارند. برای گردش خانوادگی سن و علاقه بازدیدکننده را در نظر بگیرید."],
 ["موزه تاریخ","Canadian Museum of History در گتینو، کبک، قرار دارد؛ برای رسیدن به آن سفر بین‌استانی لازم است."],
 ["برنامه‌ریزی","برای یک روز یک یا دو موزه را برگزینید. امکان تعطیلی یا تغییر نمایشگاه و هزینه وجود دارد؛ حتماً اطلاعات بازدید روز را بخوانید."]],[art,museums,nature,war,hist]),
 guide("science-family","تفریحات خانوادگی و موزه‌های علم و فناوری","در اتاوا جاذبه‌های علمی، طبیعت و سرگرمی برای خانواده‌ها و گروه‌های سنی مختلف وجود دارد.",[
 ["موزه‌های Ingenium","از موزه‌های علوم و فناوری، هوافضا و کشاورزی بر اساس علاقه کودک بازدید کنید؛ این مراکز در نشانی‌های متفاوت‌اند."],
 ["موزه طبیعت","نمایشگاه‌های طبیعی، زمین‌شناسی و جانوران گزینه مناسب یادگیری است؛ برنامه متناسب سن و ساعت انتخاب کنید."],
 ["فضای باز","بازدید کوتاه از پارک یا مسیر کنار آب را با برنامه آموزشی ترکیب کنید و امکان استراحت را در نظر بگیرید."],
 ["قبل از رفتن","ساعات، قیمت خانوادگی، رزرو، دسترسی کالسکه و امکانات غذا را بررسی کنید."]],[ingenium,nature,families]),
 guide("free-activities","تفریحات رایگان و کم‌هزینه اتاوا","برای گردش کم‌هزینه، بازدید از فضای عمومی، محله‌ها، برنامه‌های فرهنگی و طبیعت را ترکیب کنید.",[
 ["مسیرهای رایگان","از محوطه عمومی پارلمان، پارک‌های شهری و مسیرهای کنار کانال ریدو استفاده کنید."],
 ["تور پارلمان","برخی تورهای رسمی رایگان‌اند ولی ظرفیت محدود و رزرو دارند؛ از سایت پارلمان اقدام کنید."],
 ["کتابخانه و فرهنگ","برنامه‌های رایگان یا کم‌هزینه را در کتابخانه عمومی و تقویم گردشگری شهر پیدا کنید."],
 ["بودجه","پارکینگ، حمل‌ونقل، غذا و هزینه تجهیزات را جدا لحاظ کنید. قیمت روز هر جاذبه را از ارائه‌دهنده بپرسید."]],[free,parl,library,path]),
 guide("rainy-day","روز بارانی یا برفی در اتاوا کجا برویم؟","وقتی هوا برای گردش طولانی نامناسب است، موزه‌ها، کتابخانه و برنامه‌های فرهنگی سرپوشیده انتخاب مناسبی هستند.",[
 ["موزه","موضوع مورد علاقه را انتخاب کنید و از ساعات و ظرفیت رزرو مطلع شوید؛ همه موزه‌ها در تمام روزها باز نیستند."],
 ["خانواده","برای کودکان از فعالیت‌های سرپوشیده و علمی متناسب سن استفاده کنید و بین برنامه‌ها زمان استراحت بگذارید."],
 ["کتابخانه و مرکز شهر","تقویم کتابخانه، برنامه فرهنگی یا یک کافه نزدیک ایستگاه حمل‌ونقل را انتخاب کنید."],
 ["زمستان","در هوای شدید، وضعیت اتوبوس‌، قطار سبک و شرایط جاده را بررسی کنید و در صورت خطر سفر را به زمان دیگری موکول کنید."]],[museums,families,library,oc]),
 guide("nightlife","شب‌گردی، موسیقی زنده و سرگرمی در اتاوا","مرکز اتاوا، ByWard Market و محله‌های فرهنگی برای برنامه عصرگاهی متنوع‌اند.",[
 ["موسیقی و اجرا","از تقویم اجرای زنده گردشگری رسمی، برنامه متناسب با سبک موسیقی و تاریخ انتخابی را پیدا کنید."],
 ["رستوران و محله","در محله ByWard یا محله‌های دیگر، محیط و منو را بر اساس بودجه و ساعت فعالیت مقایسه کنید."],
 ["بلیت","هزینه ورود، شرایط رزرو و محدودیت سنی و سیاست لغو را قبل از خرید بررسی کنید."],
 ["برگشت","ساعت پایانی سرویس حمل‌ونقل و مسیر امن بازگشت را از پیش کنترل کنید."]],[night,music,byward,transit]),
 ]},
 {title:"برنامه سفر، فصل‌ها و حمل‌ونقل",guides:[
 guide("winter-skating","زمستان اتاوا؛ اسکیت روی کانال ریدو و گردش برفی","Rideau Canal Skateway بسته به شرایط یخ در زمستان برای اسکیت عمومی باز می‌شود؛ باز شدن آن قطعی نیست.",[
 ["شرایط یخ","NCC وضعیت قسمت‌های باز و بسته را رسمی اعلام می‌کند. فقط در بخش‌هایی که برای اسکیت باز شده‌اند وارد شوید."],
 ["تجهیزات","لباس مناسب سرما، اسکیت و تجهیزات حفاظتی مناسب داشته باشید؛ شرایط اجاره را بررسی کنید."],
 ["گزینه دیگر","اگر کانال بسته است، از برنامه‌های فرهنگی یا مسیرهای عمومی پارک‌ها که ایمن و باز هستند استفاده کنید."],
 ["برنامه","شرایط هوا، سطح یخ، نقاط دسترسی و مسیر بازگشت را قبل از حرکت ببینید. روی یخ غیرمجاز قدم نگذارید."]],[skate,ice,top]),
 guide("one-day-itinerary","برنامه نیم‌روزه و یک‌روزه اتاوا","با برنامه محله‌ای پیوسته، می‌توانید بخش مهمی از پایتخت را در یک روز بدون رفت‌وآمد اضافی ببینید.",[
 ["نیم‌روز","گردش عمومی پارلمان، آب‌بندهای کانال و بازار ByWard را به مسیر پیاده تبدیل کنید."],
 ["یک روز","صبح پارلمان یا تور رزرو شده، ظهر بازار، بعدازظهر گالری یا پارک Major's Hill و عصر رودخانه را انتخاب کنید."],
 ["روز دوم","برای طبیعت، پارک گرین‌بلت یا گتینو در کبک را انتخاب کنید؛ گزینه سرپوشیده نیز موزه‌ها هستند."],
 ["پیش از حرکت","ساعت، هزینه، بلیت، بسته‌شدن راه و مدت حمل‌ونقل را مطابق تاریخ سفر بررسی کنید."]],[itinerary,top,parl,major]),
 guide("day-trips","سفر یک‌روزه از اتاوا؛ آلمونت و روستاهای کانال ریدو","شهرهای کوچک اطراف اتاوا برای ترکیب طبیعت، معماری و گردش کنار آب مناسب‌اند.",[
 ["Almonte","در شهرستان Mississippi Mills، Riverwalk و فضای عمومی کنار رود برای گردش آرام و عکاسی مناسب است."],
 ["کانال ریدو","فهرست آب‌بندها و مناطق تاریخی Parks Canada را مرور کنید و بر اساس فاصله و فصل مقصدی مثل Merrickville را انتخاب کنید."],
 ["گتینو و Outaouais","اگر سفر به استان کبک را ترجیح می‌دهید، گزینه‌های طبیعت و فرهنگ منطقه را جدا بررسی کنید."],
 ["برنامه سفر","این مقصدها خارج از خود اتاوا هستند. ساعت فعالیت، مسیر رفت‌وبرگشت، وضعیت جاده و امکانات را پیش از حرکت کنترل کنید."]],[almonte,canal,locks,gat]),
 guide("camping-picnic","پیک‌نیک و کمپینگ نزدیک اتاوا","پارک‌های شهری برای پیک‌نیک روزانه و اردوگاه‌های رسمی منطقه برای شب‌مانی گزینه‌های متفاوتی هستند.",[
 ["پیک‌نیک","از پارک‌های عمومی شهر و نقاط مجاز کنار آب استفاده کنید. آتش و باربیکیو فقط طبق مقررات محل مجاز است."],
 ["کمپینگ","پارک گتینو در کبک امکانات کمپینگ مشخص دارد؛ نوع جایگاه، رزرو، هزینه و شرایط فصل را از NCC ببینید."],
 ["حفاظت","زباله و غذای خود را مطابق ضوابط جمع کنید و به حیات‌وحش نزدیک نشوید یا غذا ندهید."],
 ["آمادگی","شرایط آتش‌سوزی، بارندگی، تجهیزات، زمان ورود و ظرفیت را پیش از سفر بررسی کنید؛ شب‌مانی فقط در محل مجاز."]],[parks,camping,["NCC — Vincent Massey Park",n+"vincent-massey-park"]]),
 guide("getting-around","اتاواگردی با اتوبوس، O-Train و حمل‌ونقل گتینو","OC Transpo شبکه حمل‌ونقل اتاوا در انتاریو و STO شبکه گتینو در کبک است؛ سفر بین دو شهر قواعد اتصال خود را دارد.",[
 ["اتاوا","از اتوبوس و O-Train برای دسترسی به مرکز و محله‌ها استفاده کنید. شبکه و مسیرها ممکن است تغییر کنند."],
 ["پرداخت","روش پرداخت، نوع بلیت، قیمت جاری و اعتبار انتقال را از اطلاعیه رسمی سرویس بررسی کنید؛ برای تخفیف شرایط سنی یا برنامه‌های ویژه را ببینید."],
 ["گتینو","برای سفر به کبک، مسیرهای STO، محل تعویض و پذیرش بلیت بین شبکه‌ها را از صفحه راهنمای اتصال بررسی کنید."],
 ["برگشت","ساعت آخر سرویس، مسیر دسترس‌پذیر و بسته‌شدن ایستگاه یا مسیر در تاریخ گردش را کنترل کنید."]],[oc,transit,sto]),
 ]},
];
export const allOttawaGuides=ottawaGuideGroups.flatMap(g=>g.guides);
export const getOttawaGuide=(path:string)=>allOttawaGuides.find(g=>g.articlePath===path);
export const showOttawaGuides=(s:BrowseState)=>s.city==="ottawa"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
