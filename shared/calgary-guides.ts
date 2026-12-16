import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";
export const calgaryGuidePath="/guides/calgary";
export const calgaryGuideTitle="کلگری‌گردی";
export const calgaryGuideIntro="راهنمای فارسی گردش و تفریح در کلگری و اطراف آن در آلبرتا؛ محله‌ها، جاذبه‌های فرهنگی، طبیعت، پارک‌ها و سفرهای یک‌روزه به کوه‌های راکی و شهرهای نزدیک.";
export const calgaryGuideReviewedOn="2026-12-16";
type Section=[string,...string[]];
type Source=[string,string];
export type CalgaryGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):CalgaryGuide{
 return {id,title,articlePath:calgaryGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const t="https://www.visitcalgary.com/";
const ti=t+"plan-and-stay/itineraries-and-travel-inspiration/";
const c="https://www.calgary.ca/";
const top:Source=["Tourism Calgary — Attractions",t+"things-to-do/attractions"];
const downtown:Source=["Tourism Calgary — Downtown neighbourhood guide",ti+"downtown-calgary-neighbourhood-guide"];
const stephen:Source=["Tourism Calgary — Historic Stephen Avenue",ti+"meeting-moments-on-stephen-avenue"];
const tower:Source=["Calgary Tower — Admission","https://www.calgarytower.com/admission"];
const towerHours:Source=["Calgary Tower — Hours","https://www.calgarytower.com/hours"];
const library:Source=["Calgary Public Library — Central Library","https://www.calgarylibrary.ca/read-learn-and-explore/central-library/"];
const hoods:Source=["Tourism Calgary — Neighbourhoods",t+"plan-and-stay/neighbourhoods"];
const kensington:Source=["Tourism Calgary — Kensington",ti+"kensington-neighbourhood-guide"];
const inglewood:Source=["Tourism Calgary — Inglewood",ti+"inglewood-neighbourhood-guide"];
const beltline:Source=["Tourism Calgary — Beltline",ti+"beltline-neighbourhood-guide"];
const ave:Source=["Tourism Calgary — 17th Avenue SW",ti+"17th-ave-sw-guide"];
const market:Source=["Calgary Farmers' Market — Locations","https://calgaryfarmersmarket.ca/"];
const marketSouth:Source=["Calgary Farmers' Market — South location","https://calgaryfarmersmarket.ca/cfm-south/"];
const prince:Source=["City of Calgary — Prince's Island Park",c+"parks/princes-island-park.html"];
const devon:Source=["City of Calgary — Devonian Gardens",c+"parks/devonian-gardens/info.html"];
const nose:Source=["City of Calgary — Nose Hill Park",c+"parks/nose-hill-park.html"];
const fish:Source=["Alberta Parks — Fish Creek Provincial Park","https://www.albertaparks.ca/parks/kananaskis/fish-creek-pp/"];
const bowness:Source=["City of Calgary — Bowness Park features",c+"parks/bowness-park-features.html"];
const edworthy:Source=["City of Calgary — Edworthy Park",c+"parks/edworthy-park.html"];
const fir:Source=["City of Calgary — Douglas Fir Trail",c+"parks/douglas-fir-trail.html"];
const glenmore:Source=["City of Calgary — South Glenmore Park","https://www.cocnmp.com/parks/parks/south_glenmore_park/index.html"];
const glenRules:Source=["City of Calgary — Glenmore Reservoir bylaws",c+"content/dam/www/csps/parks/documents/locations/glenmore-reservoir-bylaws.pdf"];
const bird:Source=["Environment and Climate Change Canada — Inglewood Migratory Bird Sanctuary","https://www.canada.ca/en/environment-climate-change/services/migratory-bird-sanctuaries/locations/inglewood.html"];
const maps:Source=["City of Calgary — Cycling and walking route maps",c+"bike-walk-roll/maps.html"];
const close:Source=["City of Calgary — Pathway closures",c+"bike-walk-roll/pathway-closures.html"];
const water:Source=["City of Calgary — River access",c+"parks/activities/river-access.html"];
const views:Source=["Tourism Calgary — Places to take photos",ti+"best-places-to-take-photos-in-and-around-calgary"];
const zoo:Source=["Wilder Institute/Calgary Zoo — Plan your visit","https://www.calgaryzoo.com/plan-your-visit/"];
const spark:Source=["TELUS Spark Science Centre — Plan your visit","https://www.sparkscience.ca/plan-your-visit"];
const heritage:Source=["Heritage Park — Hours of operation","https://heritagepark.ca/hours-of-operation/"];
const heritageTickets:Source=["Heritage Park — Admission","https://heritagepark.ca/admission/"];
const studio:Source=["Tourism Calgary — Studio Bell",ti+"studio-bell-guide"];
const art:Source=["Tourism Calgary — Art galleries and museums",ti+"art-galleries-and-museums"];
const glenbow:Source=["Glenbow — What to expect","https://glenbow.org/visit/what-to-expect/"];
const family:Source=["Tourism Calgary — Family-friendly attractions",ti+"calgary-attractions"];
const indoor:Source=["Tourism Calgary — Indoor attractions",ti+"indoor-attractions-in-calgary"];
const live:Source=["Tourism Calgary — Live music venues",ti+"best-live-music-venues-in-calgary"];
const night:Source=["Tourism Calgary — Nightlife",t+"things-to-do/nightlife"];
const skate:Source=["City of Calgary — Outdoor skating rinks",c+"parks/activities/outdoor-skating-rinks.html"];
const sled:Source=["City of Calgary — Tobogganing and sledding",c+"parks/activities/tobogganing.html"];
const stampede:Source=["Calgary Stampede — Guest services","https://www.calgarystampede.com/stampede/guest-services"];
const stampedeTickets:Source=["Calgary Stampede — Ticket FAQs","https://www.calgarystampede.com/ticket-faqs"];
const cochrane:Source=["Town of Cochrane — Trails and pathways","https://www.cochrane.ca/parks-recreation/trails-pathways"];
const cochraneParks:Source=["Town of Cochrane — Parks and playgrounds","https://www.cochrane.ca/parks-recreation/parks-playgrounds"];
const airdrie:Source=["City of Airdrie — Nose Creek Regional Park","https://www.airdrie.ca/index.cfm?serviceID=2161"];
const visitAirdrie:Source=["City of Airdrie — Visit Airdrie","https://www.airdrie.ca/index.cfm?serviceID=2356"];
const okotoks:Source=["Town of Okotoks — Parks and pathways","https://www.okotoks.ca/your-community/amenities/parks-pathways-playgrounds"];
const chest:Source=["City of Chestermere — Beaches","https://thecityofchestermere.ca/residentialservices/beaches/"];
const day:Source=["Travel Alberta — Day trips near Calgary","https://www.travelalberta.com/trip-ideas/road-trips-itineraries/fun-day-trips-near-calgary"];
const banff:Source=["Parks Canada — Banff National Park plan your visit","https://parks.canada.ca/pn-np/ab/banff/visit"];
const lakes:Source=["Parks Canada — Visiting Lake Louise and Moraine Lake","https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise"];
const bragg:Source=["Alberta Parks — West Bragg Creek","https://www.albertaparks.ca/parks/kananaskis/west-bragg-creek-pra/"];
const elbow:Source=["Alberta Parks — Elbow River Recreation Area","https://www.albertaparks.ca/parks/kananaskis/elbow-river-pra/"];
const pass:Source=["Government of Alberta — Kananaskis Conservation Pass","https://www.alberta.ca/kananaskis-conservation-pass"];
const drum:Source=["Royal Tyrrell Museum — Hours and admission","https://www.tyrrellmuseum.com/visit/hours_admission"];
const drumPlan:Source=["Royal Tyrrell Museum — Plan your day","https://www.tyrrellmuseum.com/visit/Plan_Your_Day"];
const camp:Source=["Alberta Parks — Reservations","https://albertaparks.ca/albertaparks-ca/visit-our-parks/camping-in-alberta-parks/online-reservations/"];
const campArea:Source=["Alberta Parks — Kananaskis camping by area","https://www.albertaparks.ca/parks/kananaskis/kananaskis-country/region-information/camping/camping-by-area/"];
const fare:Source=["Calgary Transit — Fares and passes","https://transit-prd.calgary.ca/fares---passes.html"];
const farePass:Source=["Calgary Transit — Passes","https://www.calgarytransit.com/fares---passes/passes.html"];
const ctrain:Source=["Calgary Transit — CTrain map","https://www.calgarytransit.com/content/dam/transit/rider-information/CTrain%20Map%202023.pdf"];
export const calgaryGuideGroups=[
 {title:"جاذبه‌ها، مرکز شهر و محله‌گردی",guides:[
 guide("top-attractions","جاهای دیدنی کلگری برای اولین گردش","کلگری میان دشت‌های آلبرتا و دامنه‌های راکی قرار دارد؛ جاذبه‌های شهری، فرهنگ غرب کانادا و طبیعت اطراف آن را می‌توان در چند گردش ترکیب کرد.",[
 ["مرکز شهر","زندگی شهری را در Stephen Avenue و اطراف Calgary Tower ببینید؛ ورود به سکوی برج بلیت جداگانه دارد."],
 ["کنار رود","در مسیرهای عمومی Bow River تا Prince's Island Park قدم بزنید؛ بسته‌شدن مسیرها را در نقشه شهرداری بررسی کنید."],
 ["جاذبه فرهنگی","Central Library، Studio Bell یا Heritage Park را بر اساس زمان و فصل انتخاب کنید."],
 ["برنامه پیشنهادی","یک روز به مرکز و محله‌ها و یک روز به پارک، موزه یا گردش بیرون شهر اختصاص دهید."]],[top,downtown,prince,heritage]),
 guide("downtown-tower","داون‌تاون؛ برج کلگری و خیابان استفن","مرکز کلگری ترکیبی از برج‌ها، معماری تاریخی، فضاهای عمومی و خیابان‌های پیاده‌رو دارد.",[
 ["Calgary Tower","برای تماشای خط آسمان از سکوی بازدید برج استفاده کنید؛ در روز صاف چشم‌انداز دورتر بهتر است اما دید کوه‌ها تضمین‌شده نیست."],
 ["Stephen Avenue","در امتداد خیابان تاریخی از ویترین‌ها، ساختمان‌ها و فضای عمومی دیدن کنید؛ شرایط عابرپیاده و رویدادهای خیابانی متغیرند."],
 ["بلیت و رزرو","ساعات و قیمت ورود برج را با تاریخ سفر تطبیق دهید؛ برای غذا و خرید بودجه جداگانه در نظر بگیرید."],
 ["ترکیب گردش","از مرکز به East Village یا پیاده‌راه کنار Bow River بروید؛ در هوای سرد مسیر کوتاه‌تر و توقف سرپوشیده انتخاب کنید."]],[tower,towerHours,stephen,downtown]),
 guide("east-village-library","ایست‌ویلیج، کتابخانه مرکزی و معماری مدرن","East Village در شرق مرکز شهر نزدیک مسیرهای رودخانه و جاذبه‌های فرهنگی قرار دارد.",[
 ["Central Library","از فضای عمومی کتابخانه و معماری شاخص آن دیدن کنید. برنامه‌ها یا تورها ممکن است ثبت‌نام جداگانه داشته باشند."],
 ["Studio Bell","موزه و مرکز ملی موسیقی کانادا را در برنامه فرهنگی بگذارید؛ ساعت نمایشگاه و بلیت را کنترل کنید."],
 ["کنار رود","در مسیرهای عمومی RiverWalk گردش کنید و در نقاط مجاز کنار رود برای استراحت توقف کنید."],
 ["دسترسی","مرکز شهر برای برنامه پیاده مناسب است؛ مسیر ایستگاه CTrain و وضعیت راه‌ها را از قبل بررسی کنید."]],[library,studio,downtown,maps]),
 guide("kensington-inglewood","محله‌گردی کِنسینگتون و اینگلوود","Kensington در نزدیکی کرانه شمالی Bow و Inglewood در شرق مرکز شهر، هر کدام فضای مستقل و فروشگاه‌های محلی دارند.",[
 ["Kensington","در خیابان‌های تجاری عمومی به کافه، کتاب‌فروشی و مغازه‌های محلی سر بزنید."],
 ["Inglewood","برای معماری تاریخی، هنر و غذا از محله بگردید؛ می‌توانید بازدید جداگانه از پناهگاه پرندگان را نیز در نظر بگیرید."],
 ["گردش کوتاه","اگر زمان محدود است فقط یکی از محله‌ها را انتخاب کنید؛ میان آن‌ها زمان رفت‌وآمد نیاز است."],
 ["قبل از حرکت","ساعات فروشگاه‌ها، مسیرهای پیاده و حمل‌ونقل را بررسی کنید؛ برای برنامه شبانه رزرو احتمالی را در نظر بگیرید."]],[kensington,inglewood,bird]),
 guide("beltline-markets","بلت‌لاین، خیابان هفدهم و بازارهای کلگری","Beltline و 17th Avenue SW از مناطق شناخته‌شده برای غذا، فرهنگ و خریدند؛ بازار کشاورزان نیز تجربه جداگانه‌ای ارائه می‌دهد.",[
 ["خیابان هفدهم","برای انتخاب رستوران و کافه به خیابان‌های تجاری محله سر بزنید؛ منو و ساعت را از هر مجموعه بررسی کنید."],
 ["بازار کشاورزان","Calgary Farmers' Market بیش از یک محل دارد. با توجه به فاصله و ساعات، محل غرب یا جنوب را انتخاب کنید."],
 ["خرید","محصولات فصل را بر اساس قیمت و نیاز انتخاب کنید؛ در بازار درباره مواد و حساسیت غذایی از فروشنده بپرسید."],
 ["برنامه","بازار را با گردش در محله مناسب ترکیب کنید؛ هزینه پارکینگ و سفر بین مقصدها را لحاظ کنید."]],[beltline,ave,market,marketSouth]),
 ]},
 {title:"طبیعت، پارک‌ها، رودخانه و چشم‌انداز",guides:[
 guide("princes-island","پارک پرینس آیلند و رودخانه بو","Prince's Island Park فضای سبز نزدیک مرکز کلگری برای گردش شهری در امتداد Bow River است.",[
 ["پیاده‌روی","از پل‌ها و مسیرهای عمومی پارک برای قدم‌زدن استفاده کنید و کنار رود در نقاط امن توقف کنید."],
 ["پیک‌نیک","فضای مناسب استراحت را با رعایت علائم و مقررات پارک انتخاب کنید. در روزهای رویداد احتمال محدودیت دسترسی وجود دارد."],
 ["ترکیب مسیر","پارک را با گردش در Eau Claire یا مسیرهای پیاده مرکز شهر ترکیب کنید."],
 ["ایمنی","کفش مناسب و آب همراه داشته باشید؛ جریان رودخانه و وضعیت مسیر را کنترل کنید و وارد مناطق بسته نشوید."]],[prince,maps,water]),
 guide("nose-hill","نوز هیل؛ طبیعت و ویوپوینت شمال کلگری","Nose Hill Park یکی از گسترده‌ترین فضاهای طبیعی درون شهر است و چشم‌انداز باز دشت و خط آسمان دارد.",[
 ["مسیر","از مسیرهای مشخص برای پیاده‌روی و تماشای طبیعت استفاده کنید؛ برخی بخش‌ها شیب دارند."],
 ["چشم‌انداز","در هوای صاف برای دید خط آسمان و در شرایط مناسب دورنمای کوه‌ها از نقاط عمومی بهره ببرید."],
 ["حفاظت","به چمنزار طبیعی آسیب نزنید و حیوان همراه را مطابق ضوابط همان بخش مدیریت کنید."],
 ["آمادگی","در بالای تپه باد و سرمای بیشتری ممکن است وجود داشته باشد. کفش، لباس، آب و مسیر برگشت را در نظر بگیرید."]],[nose,views]),
 guide("fish-creek","پارک استانی فیش کریک؛ پیاده‌روی و پیک‌نیک","Fish Creek Provincial Park در محدوده جنوبی کلگری گزینه‌ای مناسب برای طبیعت‌گردی نزدیک محل زندگی شهری است.",[
 ["انتخاب ورودی","پارک وسیع است؛ نقطه ورودی و طول مسیر را با توجه به مقصد انتخاب کنید تا بازگشت طولانی نشود."],
 ["پیاده‌روی و دوچرخه","از نقشه رسمی برای مسیرهای مجاز هر فعالیت استفاده کنید. در مسیر مشترک، سرعت و حق تقدم را رعایت کنید."],
 ["کنار رود و طبیعت","در محل‌های تعیین‌شده استراحت کنید و فاصله از حیات‌وحش را حفظ کنید؛ به جانداران غذا ندهید."],
 ["قبل از خروج","پارکینگ، امکانات، وضعیت مسیر، هشدارهای فصلی و مقررات پارک را از Alberta Parks بررسی کنید."]],[fish,["Alberta Parks — Fish Creek pathways and trails","https://cms.albertaparks.ca/parks/kananaskis/fish-creek-pp/information-facilities/pathways-trails/"]]),
 guide("bowness-edworthy","پارک‌های بونس و ادوورثی؛ گردش غرب کلگری","دو پارک غرب کلگری برای فضاهای باز، مسیر کنار آب و استراحت خانوادگی مناسب‌اند.",[
 ["Bowness","در مسیرهای عمومی کنار رود و تالاب پارک گردش کنید؛ فعالیت‌های تفریحی متناسب با فصل و خدمات روز هستند."],
 ["Edworthy","از مسیرها و فضاهای پیک‌نیک تعیین‌شده استفاده کنید. مسیر Douglas Fir Trail را تنها در صورت باز بودن و با کفش مناسب طی کنید."],
 ["فاصله","دو مقصد را به عنوان برنامه نیم‌روزه جدا یا یک روزه با زمان کافی در نظر بگیرید."],
 ["قبل از رفتن","از صفحه شهرداری درباره وضعیت پارک، ممنوعیت آتش، بسته بودن راه و شرایط دسترسی اطمینان بگیرید."]],[bowness,edworthy,fir,close]),
 guide("glenmore-bird-sanctuary","مخزن گلنمور و پناهگاه پرندگان اینگلوود","برای تماشای آب، مسیرهای طبیعی و پرندگان، گلنمور و پناهگاه اینگلوود انتخاب‌هایی متفاوت در شهر هستند.",[
 ["Glenmore","از مسیرها و فضای باز مجاز پیرامون مخزن و پارک‌های آن استفاده کنید؛ مقررات آب آشامیدنی را رعایت کنید و در مخزن شنا نکنید."],
 ["Inglewood Bird Sanctuary","پناهگاه برای مشاهده پرندگان و زیستگاه طبیعی است؛ از مسیرهای مشخص خارج نشوید و حیوانات را مزاحمت نکنید."],
 ["عکاسی","دوربین یا دوربین دوچشمی همراه داشته باشید، اما دیدن گونه خاصی از پرنده تضمینی نیست."],
 ["تدارک","با توجه به ساعات بازدید، فصل، محدودیت حیوان همراه و فاصله دو محل، یکی را برای هر گردش انتخاب کنید."]],[glenmore,glenRules,bird]),
 guide("viewpoints-cycling","ویوپوینت‌ها، دوچرخه‌سواری و پیاده‌روی در کلگری","کلگری برای دیدن خط آسمان، رودخانه و در روزهای صاف چشم‌انداز کوه‌ها، مسیرهای عمومی متنوعی دارد.",[
 ["نقاط تماشا","از Nose Hill و نقاط معرفی‌شده در راهنمای گردشگری مانند Crescent Heights یا Scotsman's Hill برای عکاسی از مناطق عمومی استفاده کنید."],
 ["کنار رود","مسیرهای عمومی Bow و Elbow River را بر اساس فاصله و توان انتخاب کنید. در کنار آب از نقاط امن استفاده کنید."],
 ["دوچرخه","نقشه مسیرهای شهری و محل قطع مسیر را بررسی کنید؛ چراغ، تجهیزات مناسب و سرعت ایمن داشته باشید."],
 ["قبل از حرکت","در فصل سرد یخ و باد می‌تواند شرایط را عوض کند؛ وضعیت مسیر و نور روز را از شهرداری بررسی کنید."]],[views,nose,maps,close]),
 ]},
 {title:"شهرهای اطراف کلگری و طبیعت نزدیک",guides:[
 guide("cochrane","کوکرین‌گردی؛ رودخانه بو و مسیرهای طبیعت","Cochrane شهری جدا از کلگری در غرب آن است که برای گردش نیم‌روزه و تجربه فضای محلی مناسب است.",[
 ["مسیرهای رودخانه","از شبکه مسیرهای عمومی و پارک‌های شهر برای قدم‌زدن در فضای باز استفاده کنید."],
 ["مرکز شهر","بازدید از خیابان‌های تجاری، کافه یا فروشگاه محلی را با زمان کافی برای استراحت ترکیب کنید."],
 ["خانواده","پارک دارای امکانات متناسب با سن کودک را از فهرست شهرداری انتخاب کنید."],
 ["رفت‌وبرگشت","وضعیت جاده، پارکینگ و ساعات فعالیت مقصد را بررسی کنید؛ این گردش خارج از محدوده شهر کلگری است."]],[cochrane,cochraneParks,day]),
 guide("airdrie","ایردری‌گردی؛ پارک نوز کریک و تفریحات خانوادگی","Airdrie شهری مستقل در شمال کلگری است که برای گردش کوتاه خانوادگی و آشنایی با منطقه مناسب است.",[
 ["Nose Creek Regional Park","در مسیرها و فضاهای عمومی پارک قدم بزنید و امکانات روز را از شهرداری ببینید."],
 ["فعالیت‌های محلی","برنامه‌های فرهنگی یا سرگرمی متناسب فصل را از صفحه گردشگری شهر بررسی کنید."],
 ["برنامه سبک","یک پارک و توقف کوتاه برای غذا یا خرید را در یک نیم‌روز ترکیب کنید."],
 ["دسترسی","فاصله کلگری تا ایردری را برای رفت‌وبرگشت لحاظ کنید و درباره ظرفیت و ساعت محل توقف مطمئن شوید."]],[airdrie,visitAirdrie]),
 guide("okotoks-chestermere","اوکوتوکس و چسترمیر؛ گردش در جنوب و شرق کلگری","Okotoks در جنوب و Chestermere در شرق کلگری قرار دارد؛ برای سفر کوتاه به هر مقصد از مسیر متفاوت استفاده می‌شود.",[
 ["Okotoks","در پارک‌ها، مسیرهای شهری و مرکز محلی گردش کنید؛ نقشه رسمی و امکانات موردنیاز را بررسی کنید."],
 ["Chestermere","برای ساحل و فضای عمومی کنار دریاچه، تنها از مناطق مشخص‌شده و شرایط مجاز استفاده کنید."],
 ["انتخاب مقصد","در هوای سرد مسیرهای شهری یا برنامه سرپوشیده و در فصل مناسب فضای باز را در اولویت قرار دهید."],
 ["هزینه و ایمنی","مقررات ورود و پارکینگ ساحل و شرایط کیفیت آب را کنترل کنید؛ مراقبت مستقیم از کودکان کنار آب ضروری است."]],[okotoks,chest,day]),
 guide("bragg-creek","برگ‌کریک و دره رودخانه البو؛ طبیعت‌گردی نزدیک کلگری","Bragg Creek و مسیرهای غرب آن در منطقه Kananaskis امکان گردش جنگلی و مسیرهای سبک یا دشوارتر را فراهم می‌کنند.",[
 ["West Bragg Creek","از نقشه Alberta Parks برای مسیر باز و مناسب فعالیت خود استفاده کنید؛ برخی مسیرها فصلی یا مشترک‌اند."],
 ["Elbow River","مکان‌های عمومی تفریحی نزدیک رود را برای استراحت و تماشای طبیعت انتخاب کنید؛ نزدیک آب پرجریان نروید."],
 ["مجوز","بررسی کنید مقصد و خودرو مشمول Kananaskis Conservation Pass هست یا نه؛ هزینه و معافیت را از دولت آلبرتا ببینید."],
 ["آمادگی","لباس متناسب، آب، نقشه آفلاین و اطلاع از وضعیت جاده و حیات‌وحش ضروری است؛ مسیر را متناسب توان انتخاب کنید."]],[bragg,elbow,pass]),
 guide("drumheller","درام‌هلر و موزه رویال تیرل؛ سفر به بدلنـدز","Drumheller بیرون کلگری در منطقه Badlands آلبرتا قرار دارد و به زمین‌شناسی و یافته‌های دایناسورها شناخته می‌شود.",[
 ["Royal Tyrrell Museum","برای دیدن مجموعه فسیل‌ها و یادگیری تاریخ طبیعی، ساعت و ظرفیت بلیت را از سایت موزه بررسی کنید."],
 ["طبیعت منطقه","زمانی برای مشاهده چشم‌انداز بدلنـدز از نقاط و مسیرهای عمومی در نظر بگیرید؛ از لبه صخره و زمین ناپایدار فاصله بگیرید."],
 ["خانواده","مدت بازدید و برنامه‌های مناسب سن کودکان را از راهنمای موزه انتخاب کنید."],
 ["سفر یک‌روزه","برای رانندگی رفت‌وبرگشت و توقف‌ها وقت کافی بگذارید؛ در گرما آب و پوشش مناسب و در زمستان وضعیت جاده را در نظر بگیرید."]],[drum,drumPlan,day]),
 ]},
 {title:"تفریحات خانوادگی، فرهنگی و رایگان",guides:[
 guide("zoo","باغ‌وحش کلگری؛ Wilder Institute","باغ‌وحش کلگری برای آشنایی با حفاظت حیات‌وحش و مشاهده گونه‌های مختلف، گردش خانوادگی چندساعته‌ای فراهم می‌کند.",[
 ["بازدید","از نقشه و برنامه رسمی مجموعه برای انتخاب بخش‌ها استفاده کنید؛ همه حیوانات یا نمایشگاه‌ها همیشه قابل مشاهده نیستند."],
 ["خانواده","با توجه به سن کودک و فاصله مسیرها، توقف برای غذا و استراحت در نظر بگیرید."],
 ["بلیت","نوع بلیت، شرایط رزرو و ساعت روز را از صفحه Plan your visit ببینید."],
 ["رفت‌وآمد","گزینه‌های حمل‌ونقل و پارکینگ و دسترسی کالسکه را بررسی کنید؛ مقررات مجموعه درباره غذا دادن و نزدیک شدن به جانوران را رعایت کنید."]],[zoo,["Calgary Zoo — Getting here","https://www.calgaryzoo.com/plan-your-visit/visitor-information/getting-here/"]]),
 guide("telus-spark","مرکز علوم تلوس اسپارک؛ سرگرمی آموزشی برای خانواده","TELUS Spark Science Centre برای یادگیری تعاملی علم و فناوری در کلگری مناسب است.",[
 ["انتخاب برنامه","نمایشگاه‌های جاری، فضاهای تعاملی و برنامه‌های علمی را متناسب با سن و علاقه اعضای خانواده انتخاب کنید."],
 ["زمان","برای دیدن بخش‌ها وقت کافی در نظر بگیرید. برنامه‌های خاص یا نمایش‌ها ممکن است زمان‌بندی و ظرفیت جدا داشته باشند."],
 ["بلیت","شرایط ورود، عضویت، تخفیف یا فعالیت‌های اضافه را قبل از خرید بررسی کنید."],
 ["هوای نامساعد","این گزینه را برای روز بارانی یا برفی در نظر بگیرید؛ مسیر دسترسی و امکانات غذا و استراحت را کنترل کنید."]],[spark,indoor,family]),
 guide("heritage-park","هریتیج پارک؛ تاریخ زندگی در غرب کانادا","Heritage Park مجموعه‌ای برای شناخت تاریخ و زندگی روزمره در غرب کاناداست؛ برخی بخش‌ها و فعالیت‌ها فصلی هستند.",[
 ["فضاهای تاریخی","از ساختمان‌ها و نمایشگاه‌های باز در تاریخ انتخابی دیدن کنید و درباره شیوه زندگی دوره‌های مختلف بیاموزید."],
 ["فعالیت‌ها","اگر قطار، وسیله نقلیه تاریخی یا برنامه ویژه در حال کار است، شرایط و ساعت آن را بررسی کنید."],
 ["بلیت","نوع بلیت و پوشش آن در فصل‌های مختلف فرق می‌کند؛ هزینه و ساعات رسمی را مطالعه کنید."],
 ["تدارک","بخش‌های فضای باز به هوا وابسته‌اند؛ کفش مناسب و زمان کافی برای جابه‌جایی در مجموعه در نظر بگیرید."]],[heritage,heritageTickets]),
 guide("museums-art","موزه‌ها، گالری‌ها و موسیقی کلگری","کلگری برای شناخت هنر، تاریخ محلی و موسیقی کانادا، موزه‌ها و مجموعه‌های مختلفی دارد.",[
 ["Studio Bell","مرکز ملی موسیقی کانادا برای مشاهده مجموعه‌های مرتبط با موسیقی و برنامه‌های جاری مناسب است."],
 ["Glenbow","وضعیت محل بازدید و نمایشگاه‌ها را از صفحه رسمی بررسی کنید؛ پروژه ساختمان یا محل موقت ممکن است خدمات را تغییر دهد."],
 ["گزینه‌های دیگر","از راهنمای گردشگری رسمی برای انتخاب گالری یا موزه مناسب با علاقه و روز بازدید استفاده کنید."],
 ["برنامه‌ریزی","در یک روز یک یا دو مقصد نزدیک کافی است؛ قیمت، بلیت، ساعات تعطیلی و دسترسی را پیش از حرکت ببینید."]],[art,studio,glenbow]),
 guide("free-activities","تفریحات رایگان و کم‌هزینه در کلگری","با انتخاب فضاهای عمومی، پارک‌ها و منابع فرهنگی می‌توان گردش شهری کم‌هزینه طراحی کرد.",[
 ["پارک و مسیر","در Prince's Island Park، Nose Hill یا بخش‌های عمومی مسیرهای کنار رود به پیاده‌روی بپردازید."],
 ["Devonian Gardens","باغ سرپوشیده در مرکز شهر برای توقف کوتاه مناسب است؛ ساعات و وضعیت امکانات را از شهرداری ببینید."],
 ["کتابخانه","از فضای عمومی Central Library و برنامه‌های قابل دسترس استفاده کنید؛ برخی برنامه‌ها نیاز به ثبت‌نام دارند."],
 ["بودجه","ورود رایگان به فضا به معنی رایگان بودن خدمات جانبی نیست. هزینه بلیت، پارکینگ و غذا را جدا لحاظ کنید."]],[prince,nose,devon,library]),
 guide("rainy-day-nightlife","روز بارانی و شب‌گردی؛ از سرگرمی سرپوشیده تا اجرای زنده","برای روزهای سرد و عصرها، کلگری مجموعه‌ای از موزه‌ها، فضاهای تفریحی سرپوشیده و برنامه‌های فرهنگی دارد.",[
 ["روز سرد یا بارانی","مرکز علوم، کتابخانه مرکزی، موزه یا باغ سرپوشیده Devonian را بر اساس ساعت بازدید انتخاب کنید."],
 ["خانواده","در راهنمای جاذبه‌های سرپوشیده، فعالیت متناسب سن و بودجه را بررسی کنید؛ برای برنامه ویژه رزرو کنید."],
 ["اجرای زنده","برای شب، از تقویم موسیقی و سرگرمی گردشگری کلگری استفاده کنید و نوع اجرا، محدودیت سنی و بلیت را بخوانید."],
 ["بازگشت","زمان آخر حمل‌ونقل عمومی، مسیر امن برگشت و شرایط برف یا یخ را در نظر بگیرید."]],[indoor,devon,live,night]),
 ]},
 {title:"فصل‌ها، رویدادها، سفر و حمل‌ونقل",guides:[
 guide("stampede","کلگری استمپید؛ راهنمای جشنواره و گردش تابستانی","Calgary Stampede رویدادی شناخته‌شده در فرهنگ محلی است که برنامه‌های نمایش، موسیقی، خوراک و سرگرمی متنوع دارد.",[
 ["تاریخ","تاریخ و تقویم رسمی دوره مورد نظر را بررسی کنید؛ برنامه بخش‌های مختلف یکسان نیست."],
 ["بلیت","ورود عمومی، اجراهای ویژه و برخی برنامه‌ها ممکن است بلیت جداگانه داشته باشند. شرایط قیمت، ظرفیت و لغو را بخوانید."],
 ["آمادگی","در روزهای شلوغ برای صف، پیاده‌روی، غذا و استراحت برنامه داشته باشید و محل دسترسی و خدمات مهمانان را بررسی کنید."],
 ["رفت‌وبرگشت","مسیر حمل‌ونقل و پارکینگ را از برگزارکننده و Calgary Transit کنترل کنید؛ برای سفر شبانه برنامه بازگشت داشته باشید."]],[stampede,stampedeTickets,fare]),
 guide("winter","زمستان کلگری؛ اسکیت، سورتمه و تفریحات برفی","کلگری در زمستان تفریحات فصلی و جایگزین‌های سرپوشیده متعددی دارد؛ شرایط هوا می‌تواند ناگهان عوض شود.",[
 ["اسکیت","تنها در پیست‌های رسمی که باز بودن آن‌ها اعلام شده اسکیت کنید؛ روی آب یا یخ تأییدنشده وارد نشوید."],
 ["سورتمه","از تپه‌های مجاز شهرداری استفاده کنید و تجهیزات و شرایط سطح و فاصله ایمن را رعایت کنید."],
 ["گردش کوتاه","با لباس متناسب، دستکش و کفش ضدلغزش از مسیرهای باز شهری استفاده کنید؛ در سرمای شدید گزینه سرپوشیده انتخاب کنید."],
 ["قبل از حرکت","وضعیت پیست، هشدارهای هوا و ساعت روشنایی و وضعیت راه را بررسی کنید."]],[skate,sled,indoor]),
 guide("banff-canmore","سفر یک‌روزه از کلگری؛ بنف، کنمور و دریاچه‌های راکی","Banff و Canmore خارج از کلگری و در منطقه کوهستانی راکی آلبرتا هستند؛ برای گردش کوتاه، یک یا دو مقصد نزدیک را انتخاب کنید.",[
 ["Banff","از راهنمای Parks Canada برای انتخاب مسیر عمومی، مرکز شهر و جاذبه‌های متناسب با فصل استفاده کنید؛ ورود پارک ملی ممکن است هزینه داشته باشد."],
 ["Canmore","برای گردش محله‌ای، طبیعت یا توقف در مسیر کوهستان برنامه مستقل داشته باشید. فاصله از کلگری و شرایط راه را لحاظ کنید."],
 ["Lake Louise و Moraine Lake","شرایط دسترسی این دو دریاچه متفاوت است؛ جابه‌جایی Moraine Lake محدودیت خودرو شخصی دارد و رزرو وسیله مجاز ممکن است ضروری باشد."],
 ["برنامه ایمن","در فصل سرد وضعیت جاده کوهستانی، روشنایی روز و پیش‌بینی هوا را بررسی کنید. برای مسیر دشوار از راهنما و تجهیزات مناسب استفاده کنید."]],[banff,lakes,day]),
 guide("camping-picnic","پیک‌نیک و کمپینگ اطراف کلگری","برای یک گردش کوتاه، پارک‌های شهری و برای شب‌مانی، اردوگاه‌های رسمی منطقه گزینه‌های متفاوتی هستند.",[
 ["پیک‌نیک شهری","پارک Bowness یا Edworthy و فضاهای مجاز دیگر را انتخاب کنید؛ مقررات آتش، ظرفیت و زباله را رعایت کنید."],
 ["کمپینگ Kananaskis","محل، نوع جایگاه، خدمات و فصل کار اردوگاه را از Alberta Parks بررسی و در صورت نیاز رزرو کنید."],
 ["مجوز و هزینه","هزینه شب‌مانی از مجوز حفاظت Kananaskis و سایر هزینه‌های احتمالی جداست؛ پوشش و استثناهای مجوز را بررسی کنید."],
 ["تجهیزات","آب، پوشش مناسب و وسایل ایمن همراه داشته باشید. غذا و پسماند را مطابق دستور محافظت از حیات‌وحش نگهداری کنید."]],[camp,campArea,pass,bowness]),
 guide("one-day-getting-around","برنامه یک‌روزه کلگری و حمل‌ونقل با CTrain","برای گردش مرکز و محله‌های نزدیک، حمل‌ونقل عمومی و پیاده‌روی به کاهش زمان رفت‌وآمد کمک می‌کند.",[
 ["نیم‌روز","از Stephen Avenue و برج کلگری شروع کنید و یک توقف در Devonian Gardens یا مسیرهای عمومی مرکز شهر داشته باشید."],
 ["یک روز","صبح مرکز، ظهر East Village و کتابخانه، عصر مسیر کنار رود یا یک محله فرهنگی را انتخاب کنید؛ در هوای بد جایگزین سرپوشیده داشته باشید."],
 ["CTrain و اتوبوس","نوع بلیت و اعتبار انتقال و وضعیت محدوده احتمالی رایگان مرکز شهر را از Calgary Transit بررسی کنید؛ برای کل مسیر سفر، بلیت مناسب داشته باشید."],
 ["برگشت","مسیر و ساعت سرویس روز را کنترل کنید. خدمات و خطوط ممکن است تغییر کنند؛ هزینه پارکینگ، غذا و بلیت را جدا لحاظ کنید."]],[downtown,library,fare,farePass,ctrain]),
 ]},
];
export const allCalgaryGuides=calgaryGuideGroups.flatMap(g=>g.guides);
export const getCalgaryGuide=(path:string)=>allCalgaryGuides.find(g=>g.articlePath===path);
export const showCalgaryGuides=(s:BrowseState)=>s.city==="calgary"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
