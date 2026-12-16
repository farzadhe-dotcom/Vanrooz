import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";
export const edmontonGuidePath="/guides/edmonton";
export const edmontonGuideTitle="ادمونتون‌گردی";
export const edmontonGuideIntro="راهنمای فارسی گردش در ادمونتون، پایتخت آلبرتا؛ جاذبه‌های شهری، محله‌ها، طبیعت دره رودخانه ساسکاچوان شمالی، تفریحات و سفرهای نزدیک.";
export const edmontonGuideReviewedOn="2026-12-16";
type Section=[string,...string[]];
type Source=[string,string];
export type EdmontonGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):EdmontonGuide{
 return {id,title,articlePath:edmontonGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const c="https://www.edmonton.ca/";
const p=c+"activities_parks_recreation/parks_rivervalley/";
const top:Source=["Travel Alberta — Edmonton","https://www.travelalberta.com/places-to-go/cities-towns/edmonton"];
const character:Source=["Travel Alberta — Explore Edmonton's character","https://www.travelalberta.com/articles/character-of-edmonton"];
const downtown:Source=["City of Edmonton — Downtown",c+"attractions_events/downtown"];
const square:Source=["City of Edmonton — Churchill Square",c+"attractions_events/sir-winston-churchill-square"];
const assembly:Source=["Legislative Assembly of Alberta — Plan your visit","https://www.assembly.ab.ca/visit/plan-your-visit"];
const tours:Source=["Legislative Assembly of Alberta — Tours and programs","https://www.assembly.ab.ca/visit/tours/"];
const old:Source=["Old Strathcona Business Association — Visit","https://oldstrathcona.ca/visit/"];
const whyte:Source=["Old Strathcona Business Association — Why Whyte","https://oldstrathcona.ca/why-whyte/"];
const market:Source=["Old Strathcona Farmers' Market — FAQ","https://osfm.ca/faq"];
const lib:Source=["Edmonton Public Library — Stanley A. Milner","https://www.epl.ca/locations/eplmna/"];
const river:Source=["City of Edmonton — River Valley parks",p+"river-valley-parks"];
const trails:Source=["City of Edmonton — Trails and pathways",p+"trail-system"];
const bike:Source=["City of Edmonton — Bike maps and routes",c+"transportation/cycling_walking/bike-maps-and-routes"];
const disruptions:Source=["City of Edmonton — Current traffic disruptions",c+"transportation/current-traffic-disruptions"];
const funicular:Source=["City of Edmonton — 100 Street Funicular",p+"funicular"];
const louise:Source=["City of Edmonton — Louise McKinney Riverfront Park",p+"louise-mckinney-riverfront-park"];
const rundle:Source=["City of Edmonton — Rundle Park",p+"rundle-park"];
const hawrelak:Source=["City of Edmonton — William Hawrelak Park",p+"william-hawrelak-park"];
const hawProject:Source=["City of Edmonton — Hawrelak Park rehabilitation",c+"projects_plans/parks_recreation/hawrelak-park-rehabilitation-project"];
const terwillegar:Source=["City of Edmonton — Terwillegar Park",p+"terwillegar-park"];
const mill:Source=["City of Edmonton — Mill Creek Ravine Park",p+"mill-creek-ravine"];
const white:Source=["City of Edmonton — Whitemud Park",p+"whitemud-park"];
const muttart:Source=["City of Edmonton — Muttart Conservatory visit",c+"attractions_events/muttart_conservatory/directions-maps-parking"];
const muttartTickets:Source=["City of Edmonton — Muttart admissions","https://movelearnplay.edmonton.ca/COE/public/category/browse/MUTTARTADM?direct=true"];
const garden:Source=["University of Alberta Botanic Garden — Plan your visit","https://www.ualberta.ca/en/botanic-garden/visit/index.html"];
const gardenHours:Source=["University of Alberta Botanic Garden — Hours and location","https://www.ualberta.ca/en/botanic-garden/visit/hours-location.html"];
const fort:Source=["Fort Edmonton Park — Summer hours and admission","https://www.fortedmontonpark.ca/plan-your-visit/admission-hours"];
const fortWinter:Source=["Fort Edmonton Park — Fall and winter hours","https://www.fortedmontonpark.ca/plan-your-visit/fallandwinterhours"];
const wem:Source=["West Edmonton Mall — Attractions","https://www.wem.ca/things-to-do/attractions/"];
const wemTickets:Source=["West Edmonton Mall — Tickets and passes","https://www.wem.ca/plan-your-visit/tickets-passes/"];
const zoo:Source=["City of Edmonton — Valley Zoo",c+"attractions_events/edmonton-valley-zoo"];
const zooEvents:Source=["City of Edmonton — Zoo events",c+"attractions_events/edmonton_valley_zoo/event-days"];
const science:Source=["TELUS World of Science — Visit","https://telusworldofscienceedmonton.ca/visit/"];
const scienceTickets:Source=["TELUS World of Science — Tickets","https://telusworldofscienceedmonton.ca/tickets/"];
const museum:Source=["Royal Alberta Museum — Hours and admission","https://www.royalalbertamuseum.ca/visit/hours-admission"];
const museumEvents:Source=["Royal Alberta Museum — Events","https://www.royalalbertamuseum.ca/whats-on"];
const art:Source=["Art Gallery of Alberta — Visit","https://www.youraga.ca/visit"];
const artTickets:Source=["Art Gallery of Alberta — Hours and admissions","https://www.youraga.ca/visit/hours-and-admissions/"];
const air:Source=["Alberta Aviation Museum — Visit","https://albertaaviationmuseum.com/visit/"];
const elk:Source=["Parks Canada — Elk Island facilities and services","https://parks.canada.ca/pn-np/ab/elkisland/visit/services"];
const elkBison:Source=["Parks Canada — Bison frequently asked questions","https://parks.canada.ca/pn-np/ab/elkisland/nature/eep-sar/faq_bison"];
const elkTrail:Source=["Parks Canada — Shoreline Trail","https://parks.canada.ca/pn-np/ab/elkisland/activ/experiences/randonee-hiking/rive-du-lac-shoreline"];
const elkCamp:Source=["Parks Canada — Elk Island camping","https://parks.canada.ca/pn-np/ab/elkisland/activ/camping"];
const stAlbert:Source=["City of St. Albert — Trails","https://stalbert.ca/rec/parks/trails/"];
const lois:Source=["Alberta Parks — Lois Hole Centennial Provincial Park","https://albertaparks.ca/parks/central/lois-hole-centennial-pp/"];
const sherwood:Source=["Strathcona County — Broadmoor Lake Park","https://www.strathcona.ca/recreation-events/parks-and-trails/parks-trails-sports-venues/parks-and-playgrounds/broadmoor-lake-park/"];
const sherNature:Source=["Strathcona County — Sherwood Park Natural Area","https://www.strathcona.ca/recreation-events/parks-and-trails/sherwood-park-natural-area/"];
const leduc:Source=["City of Leduc — Telford Lake","https://www.leduc.ca/community/parks-recreation/trails/telford-lake"];
const leducTrail:Source=["City of Leduc — Trails","https://www.leduc.ca/community/parks-recreation/trails"];
const spruce:Source=["City of Spruce Grove — Jubilee Park","https://www.sprucegrove.org/community/parks-and-trails/jubilee-park/"];
const spruceTrail:Source=["City of Spruce Grove — Parks and trails","https://sprucegrove.org/community/parks-and-trails"];
const devon:Source=["Town of Devon — Voyageur Park","https://www.devon.ca/Community/Facilities-Recreation/Voyageur-Park"];
const fringe:Source=["Fringe Theatre — Festival schedules","https://www.fringetheatre.ca/festival/schedules/"];
const fringeGuides:Source=["Fringe Theatre — Festival guides","https://www.fringetheatre.ca/festival/guides/"];
const heritage:Source=["Edmonton Heritage Festival","https://www.heritagefest.ca/"];
const skate:Source=["City of Edmonton — Outdoor skating",c+"activities_parks_recreation/outdoor-ice-rinks"];
const ski:Source=["City of Edmonton — Cross-country skiing",c+"activities_parks_recreation/cross-country-skiing"];
const sled:Source=["Winter City Edmonton — Tobogganing","https://wintercityedmonton.ca/be-active/tobogganing/"];
const transit:Source=["City of Edmonton — New transit riders",c+"ets/new-transit-users"];
const fare:Source=["City of Edmonton — Transit fares",c+"ets/fares-passes"];
const centres:Source=["City of Edmonton — Transit centres",c+"ets/transit-centres"];
const camp:Source=["Alberta Parks — Online camping reservations","https://albertaparks.ca/albertaparks-ca/visit-our-parks/camping-in-alberta-parks/online-reservations/"];
export const edmontonGuideGroups=[
 {title:"جاهای دیدنی، تاریخ و محله‌گردی",guides:[
 guide("top-attractions","جاهای دیدنی ادمونتون برای اولین گردش","ادمونتون پایتخت آلبرتاست و ترکیبی از بناهای دولتی، موزه‌ها، محله‌های تاریخی و شبکه وسیع پارک‌های رودخانه دارد.",[
 ["مرکز شهر","از Sir Winston Churchill Square و فضای عمومی مرکز شهر شروع کنید؛ موزه سلطنتی آلبرتا و گالری هنر گزینه‌های فرهنگی نزدیک‌اند."],
 ["ساختمان مجلس","برای شناخت نقش ادمونتون به‌عنوان مرکز سیاسی استان، بازدید از محوطه عمومی و تور رسمی Legislature را بررسی کنید."],
 ["محله و طبیعت","Whyte Avenue و Old Strathcona برای غذا و گردش شهری و River Valley برای پیاده‌روی مناسب‌اند."],
 ["برنامه","یک روز به مرکز و جنوب رودخانه و یک روز به طبیعت یا جاذبه‌های غرب شهر اختصاص دهید. ساعات و بلیت را جداگانه بررسی کنید."]],[top,downtown,assembly,old,river]),
 guide("downtown-ice-district","داون‌تاون، چرچیل اسکوئر و منطقه آیس دیستریکت","مرکز شهر ادمونتون مجموعه‌ای از میدان‌های عمومی، فضاهای فرهنگی، ساختمان‌های اداری و جاذبه‌های مدرن است.",[
 ["Churchill Square","میدان عمومی و اطراف City Hall را پیاده بگردید؛ در زمان رویداد ممکن است بخشی از مسیرها محدود باشد."],
 ["ICE District","برای شناخت منطقه سرگرمی و ورزش در شمال مرکز، برنامه‌های روز و محل‌های عمومی باز را بررسی کنید. مسابقه و اجرا بلیت جداگانه دارند."],
 ["کتابخانه و هنر","از Stanley A. Milner Library و گالری هنر آلبرتا بر اساس ساعت و ظرفیت دیدن کنید."],
 ["برگشت","ایستگاه و مسیر LRT یا اتوبوس و ساعت بازگشت را از قبل کنترل کنید. در زمستان مسیر کوتاه‌تر انتخاب کنید."]],[downtown,square,lib,art]),
 guide("legislature","مجلس قانون‌گذاری آلبرتا و محوطه تاریخی آن","Alberta Legislature در ادمونتون محل فعالیت مجلس استانی و یکی از بناهای شاخص شهر است.",[
 ["محوطه عمومی","برای دیدن معماری و فضای باز ساختمان از بخش‌های مجاز استفاده کنید؛ محدوده‌های اداری یا امنیتی محل بازدید آزاد نیستند."],
 ["تور رسمی","نوع تور، مدت و نقاطی که در زمان بازدید قابل دسترسی هستند را از Legislative Assembly بررسی کنید."],
 ["رزرو","شرایط رزرو احتمالی، محدودیت وسایل و ساعت مراجعه را پیش از سفر بخوانید؛ نشست‌های مجلس ممکن است برنامه دسترسی را تغییر دهند."],
 ["ترکیب گردش","اگر هوا مناسب است بازدید را با پارک‌های دره رودخانه یا یک موزه در مرکز شهر تکمیل کنید."]],[assembly,tours,river]),
 guide("old-strathcona-whyte","اولد استراتکونا و خیابان وایت؛ محله‌گردی و فرهنگ","Old Strathcona در جنوب رودخانه ساسکاچوان شمالی قرار دارد و به فضای تاریخی، فروشگاه‌ها، کافه‌ها و تئاتر شناخته می‌شود.",[
 ["Whyte Avenue","در خیابان اصلی و خیابان‌های تجاری اطراف از معماری و زندگی محلی دیدن کنید."],
 ["گشت فرهنگی","از تقویم نمایش و برنامه‌های فرهنگی محله مطلع شوید. بلیت برنامه‌ها را از برگزارکننده تهیه کنید."],
 ["بازار و کافه","بازار محلی را در روز و ساعت فعالیت به برنامه اضافه کنید؛ قیمت و ساعات فروشگاه‌ها متفاوت‌اند."],
 ["رفت‌وآمد","برای گردش عصرگاهی از مسیر بازگشت و محل پارکینگ یا سرویس عمومی مطلع باشید."]],[old,whyte,market,fringe]),
 guide("farmers-market","بازارگردی و خوراکی‌های محلی ادمونتون","بازار کشاورزان Old Strathcona یکی از گزینه‌های گردش محلی است؛ برای بازارها و محصولات دیگر نیز باید فصل و ساعات فعالیت را بررسی کرد.",[
 ["بازار Old Strathcona","قبل از رفتن روز و ساعت فعالیت و فهرست فروشندگان را از بازار ببینید. حضور محصولات ممکن است فصلی باشد."],
 ["خرید","از فروشندگان درباره قیمت واحد، محصول و مواد تشکیل‌دهنده سؤال کنید؛ در صورت حساسیت غذایی اطلاعات را مستقیم بگیرید."],
 ["محله‌گردی","بازار را با گردش در Whyte Avenue و یک وعده غذا یا قهوه در محله ترکیب کنید."],
 ["دسترسی","ظرفیت پارکینگ، مسیر اتوبوس و ساعات بازگشت را با زمان بازدید تنظیم کنید."]],[market,old,whyte]),
 ]},
 {title:"پارک‌ها، طبیعت و چشم‌اندازهای رودخانه",guides:[
 guide("river-valley","دره رودخانه ادمونتون؛ راهنمای River Valley","دره North Saskatchewan River شبکه پارک‌ها، مسیر پیاده‌روی و دوچرخه‌سواری شهری ادمونتون را در بر می‌گیرد.",[
 ["انتخاب بخش","از نقشه رسمی نقاط ورودی پارک و مسیر را مشخص کنید. به جای پیمودن مسافت طولانی، مسیر رفت‌وبرگشت متناسب توان خود انتخاب کنید."],
 ["کنار آب","در مسیرهای عمومی و امن بمانید؛ جریان رودخانه ممکن است خطرناک باشد. وارد محدوده ممنوع یا شیب ناپایدار نشوید."],
 ["دوچرخه","در مسیرهای مشترک حق تقدم و علائم را رعایت کنید و پیش از سفر نقشه مسیرهای مجاز را ببینید."],
 ["فصل","آب و لباس مناسب همراه داشته باشید. وضعیت برف، یخ و بسته‌شدن مسیرها را از شهرداری کنترل کنید."]],[river,trails,bike]),
 guide("viewpoints-funicular","ویوپوینت‌های ادمونتون و فونیکولار خیابان ۱۰۰","منظره رودخانه، پل‌ها و خط آسمان از نقاط عمومی دره رودخانه و لبه مرکز شهر دیدنی است.",[
 ["100 Street Funicular","از مسیر دسترسی و سکوی عمومی این مجموعه برای تماشای دره استفاده کنید؛ وضعیت کارکرد آسانسور و فونیکولار را بررسی کنید."],
 ["Louise McKinney Riverfront Park","پارک کنار رود گزینه مناسبی برای عکاسی از چشم‌انداز و پیاده‌روی کوتاه است."],
 ["نور و فصل","زمان نزدیک غروب برای نور ملایم مناسب است؛ دید، باد و هوا روزبه‌روز تغییر می‌کند."],
 ["ایمنی","از مسیرهای تعیین‌شده خارج نشوید و برای عکاسی به لبه شیب یا محدوده بسته نزدیک نشوید."]],[funicular,louise,river]),
 guide("hawrelak-rundle","پارک‌های هاورلاک و راندل؛ گردش خانوادگی کنار رود","پارک‌های دره رودخانه برای استراحت، پیاده‌روی و امکانات تفریحی فصلی مناسب‌اند؛ دو پارک در بخش‌های متفاوت شهر هستند.",[
 ["William Hawrelak Park","اطلاعیه پروژه و وضعیت دسترسی شهرداری را پیش از رفتن بخوانید؛ باز بودن همه بخش‌ها را فرض نکنید."],
 ["Rundle Park","از فضای باز، مسیرهای پارک و امکانات فصلی بر اساس وضعیت فعلی بازدید کنید."],
 ["پیک‌نیک","در محل‌های مجاز توقف کنید؛ درباره باربیکیو و رزرو پناهگاه یا امکانات گروهی از شهرداری اطلاع بگیرید."],
 ["آمادگی","برای آب‌وهوا، سرویس بهداشتی، پارکینگ، موقعیت ورودی و زمان برگشت برنامه داشته باشید."]],[hawrelak,hawProject,rundle,river]),
 guide("mill-creek-whitemud","میل کریک و وایت‌ماد؛ مسیرهای طبیعت‌گردی","Mill Creek Ravine و Whitemud Park برای تجربه فضای درختی و پیاده‌روی نزدیک مناطق مسکونی مناسب‌اند.",[
 ["Mill Creek Ravine","از مسیرهای رسمی برای دیدن دره و پوشش طبیعی استفاده کنید؛ بعضی مسیرها شیب و پله دارند."],
 ["Whitemud Park","مسیرهای مجاز را بر اساس فاصله، سطح زمین و وضعیت فصلی انتخاب کنید؛ مقررات مناطق حفاظت‌شده را رعایت کنید."],
 ["انتخاب زمان","برای روزی با روشنایی کافی برنامه کوتاه و مسیر رفت‌وبرگشت مشخص داشته باشید."],
 ["تجهیزات","آب، کفش مناسب و نقشه همراه ببرید؛ در یخ‌بندان و بارندگی از مسیرهای خطرناک دوری کنید."]],[mill,white,trails]),
 guide("terwillegar-cycling","ترویلیگر؛ پیاده‌روی، دوچرخه و طبیعت در جنوب‌غرب ادمونتون","Terwillegar Park در شبکه دره رودخانه برای گردش فضای باز و استفاده از مسیرهای مشخص مناسب است.",[
 ["پیاده‌روی","با توجه به ورودی و مسیر مجاز، مسیر کوتاه یا گردش طولانی‌تر انتخاب کنید."],
 ["دوچرخه","مسیرهای رسمی و اتصال‌ها به شبکه شهری را از نقشه شهرداری ببینید؛ حق تقدم عابر و محدودیت سرعت را رعایت کنید."],
 ["حیوان همراه","از مناطق تعیین‌شده و مقررات کنترل حیوان پیروی کنید و به دیگر کاربران مسیر احترام بگذارید."],
 ["پیش از رفتن","آب، لباس متناسب، وضعیت راه و پارکینگ را بررسی کنید؛ نزدیک شدن به رودخانه در شرایط نامناسب خطرناک است."]],[terwillegar,bike,trails]),
 guide("muttart-gardens","گلخانه موتارت و باغ گیاه‌شناسی دانشگاه آلبرتا","Muttart Conservatory در شهر و University of Alberta Botanic Garden در خارج از مرکز شهر، دو گزینه متفاوت برای علاقه‌مندان گیاهان هستند.",[
 ["Muttart","گلخانه‌های هرمی و مجموعه‌های گیاهی را بر اساس برنامه فعلی ببینید؛ نمایش‌های ویژه ممکن است زمان‌بندی جداگانه داشته باشند."],
 ["باغ دانشگاه","باغ در نزدیکی Devon قرار دارد؛ فاصله خارج شهر و ساعات فصلی را در نظر بگیرید."],
 ["انتخاب فصل","موتارت گزینه جذاب سرپوشیده و باغ دانشگاه گزینه فضای باز در فصل فعالیت است."],
 ["بلیت و امکانات","برای هر مقصد جدا ساعات، هزینه، رزرو، دسترسی ویلچر و پارکینگ را از مجموعه رسمی کنترل کنید."]],[muttart,muttartTickets,garden,gardenHours]),
 ]},
 {title:"شهرهای اطراف ادمونتون و طبیعت نزدیک",guides:[
 guide("st-albert","سنت آلبرت‌گردی؛ مسیرهای Red Willow و پارک Lois Hole","St. Albert شهری مستقل در شمال‌غرب ادمونتون است و دسترسی به پارک‌های شهری و مناطق طبیعی دارد.",[
 ["Red Willow","نقشه و وضعیت مسیرهای شهری در سنت آلبرت را ببینید و بخش مناسبی از شبکه را برای قدم‌زدن انتخاب کنید."],
 ["Lois Hole Centennial","برای مشاهده تالاب و پرندگان به پارک استانی بروید؛ در مسیرهای تعیین‌شده بمانید و به زیستگاه آسیب نزنید."],
 ["محله","یک توقف در مرکز شهر یا پارک محلی را با برنامه طبیعت ترکیب کنید."],
 ["دسترسی","قبل از حرکت وضعیت راه، مسیرهای بسته، پارکینگ و ساعات فعالیت امکانات را بررسی کنید."]],[stAlbert,lois]),
 guide("sherwood-park","شروود پارک؛ طبیعت و فضای سبز در شرق ادمونتون","Sherwood Park در Strathcona County در شرق ادمونتون قرار دارد و برای گردش کوتاه خارج از شهر مناسب است.",[
 ["Broadmoor Lake Park","در مسیرهای عمومی و فضاهای خانوادگی پارک گردش کنید. فعالیت‌های فصلی را با اطلاعات شهرداری تطبیق دهید."],
 ["Sherwood Park Natural Area","برای پیاده‌روی طبیعت، مسیر مجاز و وضعیت دسترسی را بررسی کنید."],
 ["برنامه خانوادگی","یک مقصد طبیعت و توقف کوتاه برای غذا را انتخاب کنید تا زمان رفت‌وآمد کم شود."],
 ["آمادگی","کفش، آب، موقعیت ورودی و شرایط هوا را در نظر بگیرید؛ در منطقه طبیعی حیوانات را مزاحمت نکنید."]],[sherwood,sherNature]),
 guide("leduc-devon","لودوک و دیوون؛ دریاچه تلفورد و گردش کنار رود","Leduc و Devon شهرهای جداگانه در جنوب و جنوب‌غرب ادمونتون هستند؛ گزینه‌های طبیعت و گردش چندساعته ارائه می‌کنند.",[
 ["Leduc","Telford Lake و مسیرهای شهری برای دیدن طبیعت و پیاده‌روی مناسب‌اند؛ ورود به آب تنها در صورت مجاز بودن فعالیت انجام شود."],
 ["Devon","از فضای عمومی Voyageur Park و مسیرهای معرفی‌شده در کنار دره رودخانه استفاده کنید."],
 ["انتخاب مقصد","دو شهر در مسیرهای متفاوت‌اند؛ برای گردش کوتاه یکی را انتخاب کنید."],
 ["قبل از سفر","فاصله، خدمات فعال، پارکینگ و شرایط راه و هوا را از صفحات رسمی بررسی کنید."]],[leduc,leducTrail,devon]),
 guide("spruce-grove","اسپروس گروو؛ پارک جوبیلی و مسیرهای محلی","Spruce Grove شهری در غرب ادمونتون است و برای گردش خانوادگی در فضای سبز گزینه‌های قابل دسترس دارد.",[
 ["Jubilee Park","از مسیرها و امکانات عمومی پارک بر اساس فصل و وضعیت فعالیت استفاده کنید."],
 ["مسیرهای دیگر","از نقشه شهرداری پارک یا مسیر نزدیک مورد علاقه را پیدا کنید و مدت گردش را مطابق توان اعضای خانواده تنظیم کنید."],
 ["پیک‌نیک","محل استراحت را با توجه به مقررات و ظرفیت انتخاب کنید."],
 ["رفت‌وبرگشت","این مقصد بیرون ادمونتون است؛ مسیر جاده، پارکینگ، امکانات سرویس و ساعت برگشت را بررسی کنید."]],[spruce,spruceTrail]),
 guide("elk-island","پارک ملی الک آیلند؛ گاومیش‌ها، دریاچه و طبیعت","Elk Island National Park در شرق ادمونتون قرار دارد و به حیات‌وحش، دریاچه‌ها و مسیرهای طبیعی معروف است.",[
 ["مشاهده بایسون","از وسایل نقلیه و نقاط مجاز دید استفاده کنید و طبق فاصله و هشدار Parks Canada از گاومیش‌های وحشی دور بمانید؛ به جانور نزدیک نشوید."],
 ["Astotin Lake","از مسیرهای ساحلی و فضاهای عمومی مشخص‌شده استفاده کنید؛ فعالیت آبی و امکانات صرفاً با رعایت محدودیت‌ها."],
 ["هایکینگ","نقشه مسیرها، وضعیت بسته بودن و توانایی خود را بررسی کنید. آب، نقشه آفلاین و لباس مناسب همراه داشته باشید."],
 ["ورود","شرایط هزینه ورود، ظرفیت، ساعات و اطلاعیه پارک را بررسی کنید؛ دیدن حیات‌وحش تضمین‌شده نیست."]],[elk,elkBison,elkTrail]),
 ]},
 {title:"تفریحات خانوادگی، موزه‌ها و سرگرمی",guides:[
 guide("west-edmonton-mall","وست ادمونتون مال؛ پارک آبی و تفریحات سرپوشیده","West Edmonton Mall مجموعه بزرگی از خرید، غذا و جاذبه‌های تفریحی در غرب شهر است.",[
 ["World Waterpark","برای فعالیت آبی، شرایط بلیت، سن، قد، قوانین ایمنی و وضعیت امکانات روز را از سایت مجموعه بررسی کنید."],
 ["Galaxyland","سرگرمی‌های سرپوشیده، شرایط سنی و محدودیت‌های هر وسیله دارند؛ برنامه را با علاقه و سن خانواده تطبیق دهید."],
 ["خرید و غذا","بازدید از مراکز خرید را می‌توان جدا از جاذبه‌های بلیت‌دار برنامه‌ریزی کرد."],
 ["مدت بازدید","همه جاذبه‌ها در یک روز ضروری نیستند؛ هزینه بلیت‌ها، استراحت، جای پارک و زمان سفر به غرب شهر را لحاظ کنید."]],[wem,wemTickets]),
 guide("fort-edmonton-park","فورت ادمونتون پارک؛ تاریخ زنده و فرهنگ منطقه","Fort Edmonton Park برای شناخت تاریخ منطقه و تجربه‌های تاریخی و فرهنگی مقصد مهمی است.",[
 ["نمایشگاه‌ها و محیط تاریخی","از بخش‌های باز مجموعه دیدن کنید و برنامه‌های مرتبط با تاریخ و جامعه را مطابق تقویم انتخاب کنید."],
 ["فرهنگ بومی","برنامه‌های آموزشی و روایت‌های ارائه‌شده از سوی مجموعه را جدی بگیرید؛ بازدید احترام‌آمیز و یادگیری هدف گردش است."],
 ["فصل","برنامه معمول تابستان با برنامه‌های پاییز و زمستان تفاوت دارد؛ باز بودن همه بخش‌ها را فرض نکنید."],
 ["بلیت","ساعت و قیمت، شرایط رزرو، امکانات غذا و دسترسی را از وب‌سایت رسمی کنترل کنید."]],[fort,fortWinter]),
 guide("valley-zoo","باغ‌وحش ولی زو؛ گردش خانوادگی در ادمونتون","Edmonton Valley Zoo مجموعه شهری برای آشنایی با گونه‌ها و موضوعات حفاظت حیات‌وحش است.",[
 ["انتخاب بخش","با توجه به نقشه و ساعات فعلی مجموعه مسیر بازدید را تعیین کنید؛ قابل مشاهده بودن همه حیوانات قطعی نیست."],
 ["کودکان","برای استراحت، غذا و خدمات موردنیاز خانواده زمان در نظر بگیرید."],
 ["برنامه ویژه","فعالیت‌ها و رویدادهای فصلی را از تقویم رسمی ببینید؛ بعضی برنامه‌ها بلیت یا ثبت‌نام جدا دارند."],
 ["قبل از رفتن","ساعات، قیمت و شرایط هوا و مسیر رسیدن را بررسی کنید؛ مقررات مجموعه درباره تماس یا غذا دادن به حیوانات را رعایت کنید."]],[zoo,zooEvents]),
 guide("telus-world-of-science","مرکز علوم تلوس؛ یادگیری و سرگرمی سرپوشیده","TELUS World of Science Edmonton برای نمایشگاه‌های علمی و برنامه‌های آموزشی خانواده و کودکان مناسب است.",[
 ["نمایشگاه‌ها","برنامه جاری، موضوع و سن مناسب نمایشگاه‌ها را از راهنمای بازدید انتخاب کنید."],
 ["برنامه نمایشی","برای نمایش علمی یا فیلمی با زمان مشخص، ظرفیت و بلیت جداگانه را بررسی کنید."],
 ["روز سرد","این مرکز برای برنامه سرپوشیده در برف یا باران گزینه خوبی است؛ زمان استراحت و غذا را کنار بازدید لحاظ کنید."],
 ["آمادگی","سطح دسترسی، ساعت ورود، قیمت و مسیر حمل‌ونقل یا پارکینگ را پیش از حرکت ببینید."]],[science,scienceTickets]),
 guide("museums-galleries","موزه سلطنتی آلبرتا، هنر و هواپیمایی","ادمونتون مجموعه‌هایی برای طبیعت و تاریخ استان، هنرهای تجسمی و تاریخ هوانوردی دارد.",[
 ["Royal Alberta Museum","برای نمایشگاه‌های طبیعت و تاریخ آلبرتا از موزه سلطنتی بازدید کنید؛ بلیت و برنامه‌های جاری را ببینید."],
 ["Art Gallery of Alberta","در نزدیکی مرکز شهر، نمایشگاه‌های هنر و معماری ساختمان را از برنامه روز انتخاب کنید."],
 ["Alberta Aviation Museum","اگر به تاریخ پرواز علاقه دارید، موزه هوانوردی را به‌عنوان مقصد مستقل و با زمان سفر جداگانه برنامه‌ریزی کنید."],
 ["زمان‌بندی","در یک روز یک یا دو موزه را انتخاب کنید. ساعات، تخفیف، ظرفیت و تغییرات نمایشگاه را قبل از حرکت کنترل کنید."]],[museum,museumEvents,art,artTickets,air]),
 guide("free-rainy-day","تفریحات رایگان و کم‌هزینه؛ روزهای بارانی در ادمونتون","پارک‌ها و فضای عمومی، کتابخانه و برخی برنامه‌های فرهنگی امکان گردش با بودجه محدود و برنامه جایگزین سرپوشیده را ایجاد می‌کنند.",[
 ["رایگان در فضای باز","از مسیرهای River Valley، میدان Churchill و محوطه مجاز مجلس قانون‌گذاری استفاده کنید؛ برخی خدمات یا تورها نیازمند رزرو هستند."],
 ["کتابخانه مرکزی","Stanley A. Milner Library گزینه‌ای برای توقف سرپوشیده و برنامه‌های فرهنگی است؛ شرایط ثبت‌نام برنامه‌ها را بررسی کنید."],
 ["هوای نامساعد","در سرما یا بارش شدید، موزه یا مرکز علمی مناسب سن انتخاب کنید. بازدید از فضای خرید West Edmonton Mall را از تفریحات بلیت‌دار آن جدا بدانید."],
 ["بودجه","هزینه سفر، غذا، پارکینگ و برنامه‌های بلیت‌دار را جدا محاسبه کنید؛ درباره ساعات و تخفیف از منبع رسمی اطلاع بگیرید."]],[river,lib,tours,wem,science]),
 ]},
 {title:"جشنواره‌ها، فصل‌ها، سفر و حمل‌ونقل",guides:[
 guide("festivals-nightlife","جشنواره‌ها، تئاتر و شب‌گردی ادمونتون","ادمونتون رویدادهای فرهنگی و تئاتری مختلف دارد؛ بهتر است تاریخ گردش را با تقویم رسمی همان رویداد هماهنگ کنید.",[
 ["Fringe","جشنواره تئاتر Fringe برای انتخاب اجراهای متنوع مناسب است؛ زبان، موضوع، سن مناسب و بلیت هر اجرا را بررسی کنید."],
 ["Heritage Festival","برنامه فرهنگی و خوراکی جشنواره میراث را از سایت برگزارکننده ببینید. محل و تاریخ هر دوره ممکن است تغییر کند."],
 ["عصر محله‌ها","در Old Strathcona یا مرکز شهر، برنامه رستوران یا اجرای فرهنگی را با توجه به ساعت و هزینه انتخاب کنید."],
 ["برگشت","در روزهای پرجمعیت مسیر دسترسی، محل ورود و آخرین سرویس حمل‌ونقل و برنامه برگشت ایمن را بررسی کنید."]],[fringe,fringeGuides,heritage,old]),
 guide("winter","زمستان ادمونتون؛ اسکیت، اسکی و گردش برفی","در زمستان، ادمونتون فعالیت‌های فضای باز فصلی دارد؛ سرما و وضعیت یخ باید پیش از انتخاب فعالیت بررسی شود.",[
 ["اسکیت","تنها در پیست یا سطح یخ رسمی که باز و قابل استفاده اعلام شده اسکیت کنید؛ روی یخ طبیعی تأییدنشده نروید."],
 ["اسکی صحرانوردی","نقشه مسیرهای آماده‌شده و سطح دشواری را ببینید. تجهیزات متناسب و آموزش لازم را در نظر بگیرید."],
 ["سورتمه","از تپه‌های معرفی‌شده و مجاز استفاده کنید؛ مسیر بدون مانع و فاصله ایمن با دیگران را رعایت کنید."],
 ["آمادگی","لباس گرم لایه‌ای، کفش مناسب و بررسی هشدار هوای سرد ضروری است. در شرایط نامناسب، جاذبه سرپوشیده انتخاب کنید."]],[skate,ski,sled]),
 guide("day-trips-itinerary","برنامه یک‌روزه ادمونتون و سفرهای کوتاه اطراف","برای گردش نخست یک مسیر شهری و برای روز دوم یک برنامه بیرون ادمونتون پیشنهاد می‌شود.",[
 ["مرکز شهر","صبح میدان Churchill، گالری یا موزه، ظهر مجلس استانی و عصر مسیرهای عمومی کنار رودخانه را متناسب زمان بازدید انتخاب کنید."],
 ["جنوب رودخانه","Old Strathcona، بازار و مسیرهای مجاز دره رودخانه را با توقف غذا و استراحت ترکیب کنید."],
 ["خارج شهر","پارک ملی Elk Island، سنت آلبرت یا باغ گیاه‌شناسی دانشگاه آلبرتا گزینه‌های یک‌روزه‌اند؛ هر مقصد نشانی و زمان سفر متفاوت دارد."],
 ["برنامه جایگزین","در برف یا باران مرکز علوم و West Edmonton Mall را بررسی کنید؛ ساعات، بلیت و وضعیت جاده را قبل از سفر ببینید."]],[downtown,old,elk,garden,top]),
 guide("camping-picnic","پیک‌نیک و کمپینگ در اطراف ادمونتون","پارک‌های شهری برای استراحت روزانه و اردوگاه‌های رسمی پارک ملی یا استانی برای شب‌مانی در طبیعت مناسب هستند.",[
 ["پیک‌نیک شهری","از فضاهای تعیین‌شده در پارک‌های River Valley استفاده کنید؛ مقررات آتش، رزرو محل و زباله را بررسی کنید."],
 ["Elk Island","برای اردوگاه‌های فعال پارک ملی نوع جایگاه، خدمات، هزینه و رزرو را از Parks Canada ببینید."],
 ["پارک‌های استانی","برای کمپینگ خارج شهر از سامانه Alberta Parks استفاده کنید و فاصله و امکانات را با نیازتان مقایسه کنید."],
 ["ایمنی","شرایط منع آتش، هوا و راه‌ها را قبل از حرکت کنترل کنید؛ غذا و پسماند را مطابق ضوابط حیات‌وحش نگه دارید."]],[river,elkCamp,camp,elkBison]),
 guide("getting-around","ادمونتون‌گردی با LRT، اتوبوس و کارت Arc","Edmonton Transit Service شبکه اتوبوس و قطار سبک شهری را ارائه می‌دهد و برای گردش بین نقاط شهر گزینه کاربردی است.",[
 ["مسیر","از نقشه و راهنمای مسافران جدید برای انتخاب ایستگاه، خط و اتوبوس استفاده کنید؛ مسیرها ممکن است به دلیل تعمیر یا کار عمرانی تغییر کنند."],
 ["Arc و بلیت","روش پرداخت، قیمت جاری، شرایط تخفیف و اعتبار انتقال را در صفحه رسمی کرایه‌ها بررسی کنید."],
 ["شهرهای اطراف","برای سنت آلبرت یا دیگر شهرهای مستقل، درباره سرویس منطقه‌ای و بلیت سازگار با مسیر تحقیق کنید. یک بلیت شهری لزوماً همه سفرها را پوشش نمی‌دهد."],
 ["برگشت","زمان آخرین سرویس، دسترسی ایستگاه، مسیر پیاده و وضعیت آب‌وهوا را قبل از شروع گردش کنترل کنید."]],[transit,fare,centres]),
 ]},
];
export const allEdmontonGuides=edmontonGuideGroups.flatMap(g=>g.guides);
export const getEdmontonGuide=(path:string)=>allEdmontonGuides.find(g=>g.articlePath===path);
export const showEdmontonGuides=(s:BrowseState)=>s.city==="edmonton"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
