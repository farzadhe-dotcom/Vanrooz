import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";
export const torontoGuidePath="/guides/toronto";
export const torontoGuideTitle="تورنتوگردی";
export const torontoGuideIntro="راهنمای فارسی گردش و تفریح در تورنتو بزرگ (GTA)؛ جاذبه‌ها، محله‌گردی، طبیعت، تفریحات رایگان و سفرهای یک‌روزه.";
export const torontoGuideReviewedOn="2026-12-15";
type Section=[string,...string[]];
type Source=[string,string];
export type TorontoGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):TorontoGuide{
 return {id,title,articlePath:torontoGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const attractions:Source=["Destination Toronto — Must-see attractions","https://www.destinationtoronto.com/things-to-do/attractions/must-see-attractions/"];
const cn:Source=["CN Tower — Plan your visit","https://www.cntower.ca/plan-your-visit"];
const square:Source=["City of Toronto — Nathan Phillips Square","https://www.toronto.ca/services-payments/venues-facilities-bookings/booking-city-facilities/city-squares/nathan-phillips-square/"];
const island:Source=["City of Toronto — Toronto Island ferries","https://www.toronto.ca/explore-enjoy/toronto-island-ferries/"];
const ferry:Source=["City of Toronto — Ferry routes and schedules","https://www.toronto.ca/explore-enjoy/toronto-island-ferries/ferry-routes-schedules/"];
const sugar:Source=["Waterfront Toronto — Canada's Sugar Beach","https://www.waterfrontoronto.ca/our-projects/canadas-sugar-beach"];
const promenade:Source=["Waterfront Toronto — Water's Edge Promenade","https://www.waterfrontoronto.ca/our-projects/waters-edge-promenade-boardwalk-east"];
const highPark:Source=["City of Toronto — High Park","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/high-park/"];
const gardens:Source=["City of Toronto — Feature garden parks","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/gardens-and-horticulture/public-gardens/feature-garden-parks/"];
const beaches:Source=["City of Toronto — Beaches","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/beaches/"];
const bluffs:Source=["City of Toronto — Scarborough Bluffs","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/beaches-gardens-attractions/scarborough-bluffs/"];
const rouge:Source=["Parks Canada — Rouge National Urban Park","https://parks.canada.ca/pn-np/on/rouge/visit.aspx"];
const rougeTrails:Source=["Parks Canada — Rouge hiking trails","https://parks.canada.ca/pn-np/on/rouge/activ/sentiers-trails"];
const trails:Source=["City of Toronto — Trails","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/parks-and-recreation-facilities/trails/"];
const views:Source=["Destination Toronto — Scenic views","https://www.destinationtoronto.com/leisure-blog/post/views-of-toronto"];
const riverdale:Source=["City of Toronto — Riverdale Park East improvements","https://www.toronto.ca/city-government/planning-development/construction-new-facilities/park-facility-projects/riverdale-park-east-top-of-bank-improvements/"];
const kensington:Source=["Destination Toronto — Guide to Kensington Market","https://www.destinationtoronto.com/leisure-blog/post/guide-to-kensington-market"];
const westside:Source=["Destination Toronto — Westside neighbourhoods","https://www.destinationtoronto.com/neighbourhoods/westside/"];
const distillery:Source=["Destination Toronto — Distillery Historic District","https://www.destinationtoronto.com/neighbourhoods/old-town/distillery-historic-district/"];
const market:Source=["St. Lawrence Market — Hours and parking","https://www.stlawrencemarket.com/pages/hours_parking"];
const rom:Source=["Royal Ontario Museum — Visitor information","https://www.rom.on.ca/visit/visitor-information"];
const ago:Source=["Art Gallery of Ontario — Visit","https://ago.ca/visit/hours-location-admission"];
const cityMuseums:Source=["City of Toronto — Toronto History Museums","https://www.toronto.ca/explore-enjoy/history-art-culture/museums/"];
const aquarium:Source=["Ripley's Aquarium of Canada — Tickets","https://www.ripleys.com/attractions/ripleys-aquarium-of-canada/events/timed-tickets"];
const zoo:Source=["Toronto Zoo — Plan your visit","https://www.torontozoo.com/plan"];
const wonderland:Source=["Canada's Wonderland — Daily tickets","https://www.sixflags.com/canadaswonderland/daily-tickets"];
const ttc:Source=["TTC — Fares and passes","https://www.ttc.ca/Fares-and-Passes"];
const go:Source=["GO Transit — Visiting Toronto","https://www.gotransit.com/en/partners-and-promotions/promo-visit-the-city-of-toronto-with-go-transit"];
const free:Source=["Destination Toronto — Free things to do","https://www.destinationtoronto.com/things-to-do/free-things-to-do"];
const rain:Source=["Destination Toronto — Rainy day activities","https://www.destinationtoronto.com/leisure-blog/post/rainy-day-activities"];
const nightlife:Source=["Destination Toronto — Entertainment and nightlife","https://www.destinationtoronto.com/things-to-do/entertainment-and-nightlife"];
const skating:Source=["City of Toronto — Public leisure skating","https://www.toronto.ca/explore-enjoy/parks-recreation/program-activities/ice-snow-activities/public-leisure-skating/"];
const cherry:Source=["City of Toronto — Cherry blossoms","https://www.toronto.ca/explore-enjoy/festivals-events/cherry-blossoms/"];
const credit:Source=["City of Mississauga — Port Credit Memorial Park","https://www.mississauga.ca/events-and-attractions/parks/port-credit-memorial-park/"];
const darling:Source=["City of Mississauga — Jack Darling Memorial Park","https://www.mississauga.ca/events-and-attractions/parks/jack-darling-memorial-park/"];
const rattray:Source=["Credit Valley Conservation — Rattray Marsh","https://cvc.ca/discover-our-parks/rattray-marsh/"];
const gage:Source=["City of Brampton — Gage Park","https://www.brampton.ca/EN/residents/parks/Pages/Gage-Park.aspx"];
const heart:Source=["TRCA — Heart Lake Conservation Park","https://trca.ca/parks/heart-lake-conservation-area/"];
const mcmichael:Source=["McMichael Canadian Art Collection — Visit","https://mcmichael.com/visit/"];
const vaughanTrail:Source=["City of Vaughan — William Granger Greenway","https://www.vaughan.ca/explore-vaughan/great-walks-vaughan/william-granger-greenway-nature-walk"];
const unionville:Source=["Visit Markham — Main Street Unionville","https://visitmarkham.ca/things-to-do/shopping-neighbourhoods/day-guide-main-street-unionville/"];
const markhamMuseum:Source=["City of Markham — Markham Museum","https://www.markham.ca/arts-culture-library/markham-museum"];
const mill:Source=["Richmond Hill — Mill Pond Park","https://www.richmondhill.ca/parks-recreation-culture/parks-and-trails/parks-showcase/mill-pond-park/"];
const oakville:Source=["Town of Oakville — Destination parks","https://www.oakville.ca/parks-recreation-culture/parks-gardens-trails/parks/destination-parks/"];
const burlington:Source=["City of Burlington — Downtown waterfront","https://www.burlington.ca/arts-culture-and-events/downtown-burlington/downtown-waterfront/"];
const bronte:Source=["Ontario Parks — Bronte Creek Provincial Park","https://www.ontarioparks.ca/park/Brontecreek"];
const pickering:Source=["City of Pickering — Waterfront Trail","https://www.pickering.ca/parks-recreation-culture/waterfront/waterfront-trail/"];
const ajax:Source=["Town of Ajax — Waterfront and beaches","https://ajax.ca/explore/parks-recreation/beaches-waterfronts-conservation/"];
const whitby:Source=["Town of Whitby — The great outdoors","https://www.whitby.ca/explore-and-enjoy/whitby-tourism/see-and-do/the-great-outdoors/"];
const niagara:Source=["Niagara Parks — Hours of operation","https://www.niagaraparks.com/visitor-information/hours-of-operation/"];
const ham:Source=["Tourism Hamilton — Waterfalls guide","https://tourismhamilton.com/hamilton-waterfalls-guide/"];
export const torontoGuideGroups=[
 {title:"جاهای دیدنی و محله‌گردی",guides:[
  guide("top-attractions","جاهای دیدنی تورنتو برای اولین گردش","برای آشنایی اولیه با تورنتو، ترکیب مرکز شهر، خط آسمان معروف، دریاچه انتاریو و محله‌های تاریخی برنامه متنوعی می‌سازد.",[
   ["منطقه مرکزی","از Nathan Phillips Square و نشان TORONTO شروع کنید. برای دیدن برج CN و ناحیه سرگرمی به سمت جنوب مرکز شهر بروید؛ صعود به برج بلیت جداگانه دارد."],
   ["کنار آب","در امتداد مسیرهای عمومی ساحل Lake Ontario قدم بزنید. اگر زمان کافی دارید، با کشتی به Toronto Islands بروید و از سمت مقابل دریاچه نماهای شهر را تماشا کنید."],
   ["محله و فرهنگ","Distillery District برای معماری تاریخی، St. Lawrence Market برای بازارگردی و Kensington Market برای تجربه محله‌ای متفاوت مناسب‌اند. ساعات بازارها را از قبل ببینید."],
   ["پیشنهاد سفر","روز اول مرکز و ساحل و روز دیگر جزایر یا موزه‌ها را انتخاب کنید. برای قیمت بلیت، بسته شدن مسیر و حمل‌ونقل از صفحات رسمی استفاده کنید."]
  ],[attractions,cn,island,market,distillery]),
  guide("downtown-cn-tower","داون‌تاون، برج CN و میدان نیتن فیلیپس","مرکز شهر تورنتو محل بسیاری از شاخص‌ترین ساختمان‌ها و فضاهای عمومی شهر است و با حمل‌ونقل عمومی قابل دسترسی است.",[
   ["برج CN","CN Tower سکوی دید و تجربه‌های بلیت‌دار مختلف دارد. نوع بلیت، ساعت باز بودن بخش‌ها و وضعیت هوا را پیش از خرید چک کنید؛ دید از برج در هوای مه‌آلود محدود می‌شود."],
   ["میدان شهر","Nathan Phillips Square در کنار City Hall محل نشان معروف TORONTO و برنامه‌های عمومی فصلی است. برای عکاسی و استراحت می‌توانید از فضای عمومی استفاده کنید."],
   ["گردش پیاده","از محدوده Downtown Yonge به سمت Entertainment District و Union Station قدم بزنید؛ مسیر مناسب را با توجه به آب‌وهوا و ازدحام انتخاب کنید."],
   ["دسترسی","کرایه TTC و هزینه ورود به جاذبه‌ها جداگانه است. زمان آخرین سرویس و ساعت فعالیت مقصد را بررسی کنید."]
  ],[cn,square,["Destination Toronto — Downtown Yonge","https://www.destinationtoronto.com/neighbourhoods/city-centre/downtown-yonge/"],ttc]),
  guide("harbourfront","گردش در ساحل تورنتو؛ هاربرفرانت و شوگر بیچ","ساحل مرکزی دریاچه انتاریو فضای مناسبی برای پیاده‌روی، دیدن آب و استراحت نزدیک مرکز شهر است.",[
   ["مسیر ساحلی","در بخش‌های عمومی Water’s Edge Promenade و اسکله‌های مجاز کنار دریاچه قدم بزنید. شرایط پروژه‌های عمرانی و مسیر جایگزین را از تابلوها و منابع رسمی بررسی کنید."],
   ["Sugar Beach","این ساحل شهری طراحی‌شده با چترهای رنگی برای نشستن و عکاسی است، نه ساحل شنا. برای شنا فقط از سواحل مجاز و شرایط ایمن استفاده کنید."],
   ["برنامه فرهنگی","محدوده Harbourfront در میزبان برنامه‌های فصلی و فعالیت‌های فرهنگی است. رویدادها و هزینه‌ها را جداگانه از برگزارکننده بررسی کنید."],
   ["رفت‌وآمد","از Union Station و سرویس‌های TTC برای رسیدن به بخش‌های مختلف ساحل استفاده کنید؛ نزدیک آب باد و سرما ممکن است بیشتر باشد."]
  ],[sugar,promenade,ttc]),
  guide("historic-neighbourhoods","تورنتوی تاریخی؛ دیستیلری، کنزینگتون و چایناتاون","محله‌های تورنتو بازتاب تاریخ مهاجران، سبک معماری و فرهنگ‌های متنوع‌اند؛ هرکدام تجربه متفاوتی از شهر ارائه می‌دهند.",[
   ["Distillery Historic District","کوچه‌ها و بناهای آجری تاریخی، فروشگاه‌ها و گالری‌ها را ببینید. برنامه‌های ویژه مانند بازار زمستانی ممکن است ساعات یا بلیت خاص داشته باشند."],
   ["Kensington Market و Chinatown","کنزینگتون محله‌ای پر از فروشگاه‌های مستقل و خوراک متنوع است؛ چایناتاون نیز بازارها و کسب‌وکارهای آسیایی دارد. به ترافیک و حریم محلی احترام بگذارید."],
   ["Queen West","برای هنر شهری، فروشگاه‌ها و کافه‌ها بخشی از Queen Street West را انتخاب کنید، نه اینکه همه محله‌ها را در یک برنامه کوتاه فشرده کنید."],
   ["برنامه گردش","در روزهای شلوغ پیاده‌روی یا TTC را در نظر بگیرید. برای خرید یا غذا بودجه جداگانه بگذارید؛ ساعات فعالیت کسب‌وکارها متفاوت است."]
  ],[distillery,kensington,westside,ttc]),
  guide("markets","بازارگردی و خیابان‌های مناسب غذا در تورنتو","تورنتو با محله‌های چندفرهنگی و بازارهای محلی، برای کشف خوراک و صنایع‌دستی انتخاب‌های گسترده دارد.",[
   ["St. Lawrence Market","بازار تاریخی برای دیدن غرفه‌های غذا و محصولات تازه مناسب است. ساعات South Market و Farmers Market یکسان نیستند؛ پیش از حرکت آن‌ها را بررسی کنید."],
   ["Kensington Market","در این محله می‌توان خوراک و فروشگاه‌های مستقل متنوع را تجربه کرد. برای پیدا کردن گزینه مناسب، منوها و قیمت‌ها را همان روز مقایسه کنید."],
   ["چایناتاون و سایر محله‌ها","در چایناتاون بازار و غذاهای آسیایی را بررسی کنید. این برنامه را با بازدید آرام از خیابان‌ها و تماشای معماری ترکیب کنید."],
   ["نکته کاربردی","هزینه مالیات و انعام، آلرژی غذایی و شرایط رژیم غذایی را از فروشنده بپرسید. ساعت، ظرفیت و قیمت هیچ فروشگاهی ثابت فرض نشود."]
  ],[market,kensington,westside,["Destination Toronto — Food experiences","https://www.destinationtoronto.com/toronto-food-guide/food-experiences/"]]),
 ]},
 {title:"طبیعت، ساحل و چشم‌انداز",guides:[
  guide("toronto-islands","جزایر تورنتو؛ گردش در سنتر آیلند و واردز آیلند","Toronto Islands مجموعه‌ای نزدیک مرکز شهر است که برای تماشای خط آسمان، پیاده‌روی و گردش کنار آب مناسب است.",[
   ["رفتن به جزایر","کشتی‌های شهری از Jack Layton Ferry Terminal به مقصدهای مختلف جزایر حرکت می‌کنند. مسیرها و تعداد حرکت در فصل‌های مختلف فرق دارند؛ ساعت برگشت را از قبل بررسی کنید."],
   ["Centre و Ward’s Island","Centre Island در فصل مناسب امکانات تفریحی دارد؛ Ward’s Island نیز فضای متفاوت‌تر و مسیرهای پیاده‌روی ارائه می‌کند. امکانات در تمام طول سال تضمین‌شده نیستند."],
   ["ساحل و تماشا","از نقاط عمومی جزایر نمای برج CN و شهر را ببینید. جزرومد دریایی در اینجا مطرح نیست اما باد، موج و دمای دریاچه اهمیت دارد؛ فقط در محل و شرایط مجاز شنا کنید."],
   ["آمادگی","بلیت کشتی، فاصله میان مقصدها، خدمات خوراک و دسترسی ویلچر یا کالسکه را پیش از رفتن کنترل کنید. برای هوای سرد لباس مناسب همراه ببرید."]
  ],[island,ferry,beaches,views]),
  guide("parks-gardens","های پارک، باغ‌های تورنتو و طبیعت درون شهر","پارک‌های شهری تورنتو مکان مناسبی برای قدم‌زدن، استراحت و مشاهده طبیعت هستند؛ انتخاب مسیر به توان و فصل بستگی دارد.",[
   ["High Park","مسیرهای جنگلی، باغ‌ها و فضای سبز این پارک برای گردش کوتاه مناسب‌اند. در بهار شکوفه‌های گیلاس بازدیدکنندگان زیادی جذب می‌کنند؛ زمان گل‌دهی هر سال متغیر است."],
   ["Edwards Gardens","از باغ‌های عمومی تورنتو برای دیدن گیاهان و محوطه‌های طراحی‌شده بازدید کنید. امکانات، ساعت و شرایط رویدادهای جداگانه در صفحه رسمی اعلام می‌شود."],
   ["مسیرهای طبیعی","اگر پارک‌های ساحلی را ترجیح می‌دهید، بخشی از مسیر کناره Lake Ontario را انتخاب کنید؛ در دره‌ها از مسیرهای رسمی خارج نشوید."],
   ["برنامه‌ریزی","دسترسی با TTC، نوع سطح مسیر، مقررات دوچرخه و سگ و محدودیت ورود خودرو به پارک را از شهرداری بررسی کنید."]
  ],[highPark,gardens,cherry,trails]),
  guide("beaches","ساحل‌های تورنتو؛ وودباین، جزایر و اسکربرو","تورنتو در کنار Lake Ontario ساحل‌های شهری متنوعی دارد؛ پیاده‌روی کنار آب و گردش ساحلی در فصل‌های مختلف با رعایت ایمنی امکان‌پذیر است.",[
   ["Woodbine Beach","محدوده Beaches و Woodbine برای گردش کنار دریاچه و عکاسی مناسب است. فصل شنا و وضعیت نجات‌غریق را از شهرداری بررسی کنید."],
   ["جزایر تورنتو","ساحل‌های جزایر با کشتی قابل دسترسی‌اند. بسته به فصل، بعضی سرویس‌ها محدودند؛ مسیر دسترسی و برنامه کشتی را قبل از رفتن ببینید."],
   ["Bluffer’s Park","ساحل و فضای عمومی پایین صخره‌های Scarborough Bluffs گزینه‌ای برای دیدن طبیعت است. از حصارها و مناطق خطرناک نزدیک لبه صخره دور بمانید."],
   ["ایمنی و هزینه","کیفیت آب، هوا و وضعیت موج، تابلوهای شنا و مقررات پارکینگ را بررسی کنید. Sugar Beach برای شنا طراحی نشده است."]
  ],[beaches,bluffs,island,sugar]),
  guide("viewpoints","ویوپوینت‌ها و مکان‌های تماشای خط آسمان تورنتو","برای عکاسی از تورنتو، دید از ساحل، پارک و سکوی مرتفع تجربه‌های متفاوتی ایجاد می‌کند.",[
   ["Toronto Islands","از نقاط عمومی جزایر می‌توان برج CN و مجموعه ساختمان‌های مرکز شهر را در سوی دیگر آب دید. زمان کشتی برگشت و شرایط باد را بررسی کنید."],
   ["Riverdale Park East","بخش‌های مجاز پارک به دلیل ارتفاع و دید به مرکز شهر معروف‌اند. از مسیرهای رسمی استفاده کنید و اگر قسمت‌هایی در حال بازسازی هستند وارد نشوید."],
   ["CN Tower و ساحل","برای چشم‌انداز مرتفع و بلیت‌دار، برج CN را در هوای مناسب انتخاب کنید. برای منظره زمینی، مسیر ساحلی عمومی گزینه ساده‌تری است."],
   ["عکاسی هنگام غروب","ساعت غروب، هوا و امکان بازگشت در روشنایی را بسنجید. به محوطه‌های خصوصی یا مناطق ممنوع نزدیک آب وارد نشوید."]
  ],[views,riverdale,cn,island]),
  guide("scarborough-bluffs","اسکربرو بلافز؛ گردش کنار صخره‌ها و ساحل","صخره‌های Scarborough Bluffs در شرق شهر منظره متفاوتی از ساحل انتاریو دارند. گردش باید فقط در پارک‌ها و مسیرهای مجاز انجام شود.",[
   ["Bluffer's Park","محدوده ساحلی پایین صخره‌ها برای دیدن منظره از مسیرهای مجاز مناسب است. وضعیت پارک و پارکینگ را از شهرداری بررسی کنید."],
   ["صخره‌ها خطرناک‌اند","لبه‌ها و شیب‌های بلافز در معرض فرسایش و ریزش هستند؛ از حصارها عبور نکنید و برای عکس گرفتن به بخش‌های ممنوعه نزدیک نشوید."],
   ["گردش ساحلی","برای پیک‌نیک، استراحت یا شنا، فقط در مکان‌های مجاز و شرایط مناسب برنامه‌ریزی کنید. امکان شنا در تمام فصل‌ها وجود ندارد."],
   ["قبل از حرکت","هشدارهای مربوط به بسته بودن مسیر، ظرفیت توقف خودرو، وضعیت آب و هوا را بخوانید. در روزهای شلوغ مقصد جایگزین در نظر بگیرید."]
  ],[bluffs,beaches,["City of Toronto — Bluffer’s Park and Beach","https://www.toronto.ca/explore-enjoy/parks-recreation/places-spaces/parks-and-recreation-facilities/location/?id=2&title=Bluffer%27s-Park-and-Beach"]]),
  guide("hiking-walking","پیاده‌روی، هایکینگ سبک و مسیرهای طبیعی تورنتو","در تورنتو بزرگ می‌توان از مسیرهای عمومی کنار آب تا جنگل‌ها و دره‌های پارک شهری ملی روژ گزینه‌های مختلف پیدا کرد.",[
   ["Rouge National Urban Park","این پارک شهری ملی مسیرهایی میان جنگل، تالاب، مزارع و طبیعت دارد. برای مسیر مناسب، درجه دشواری، طول و وضعیت دسترسی را از Parks Canada بررسی کنید."],
   ["دره‌ها و مسیرهای شهری","نقشه مسیرهای رسمی شهر تورنتو را برای بخش‌های نزدیک محل گردش مطالعه کنید. در مسیرهای مشترک به پیاده‌ها و دوچرخه‌سواران توجه کنید."],
   ["آمادگی","پیش‌بینی هوا، کفش مناسب، نقشه، آب و زمان برگشت را در نظر بگیرید. پس از باران، برف یا یخبندان ممکن است مسیرها نامناسب یا بسته باشند."],
   ["حفاظت و ایمنی","روی مسیرهای تعیین‌شده بمانید، به حیات وحش نزدیک نشوید و زباله‌ها را با خود ببرید. برای مسیر طولانی برنامه سفر را به همراه یا فرد مطمئن اطلاع دهید."]
  ],[rouge,rougeTrails,trails,["Parks Canada — Hiking safety in Rouge","https://www.parks.canada.ca/pn-np/on/rouge/securite-safety/terrestre-land/randonnee-hiking"]]),
 ]},
 {title:"گردش در شهرهای تورنتو بزرگ",guides:[
  guide("mississauga","میسیساگاگردی؛ پورت کردیت، جک دارلینگ و راتری مارش","در غرب تورنتو، میسیساگا مسیرهای کنار دریاچه و مناطق طبیعی حفاظت‌شده برای گردش سبک دارد.",[
   ["Port Credit","در Memorial Park و محدوده کنار رود Credit از مناظر شهری و فضای عمومی استفاده کنید. پروژه‌های عمرانی و دسترسی مسیرها را از شهرداری بررسی کنید."],
   ["Jack Darling Memorial Park","این پارک ساحلی دارای فضای پیک‌نیک و تفریح است؛ به وضعیت فصل، مقررات پارکینگ، سگ و کیفیت آب توجه کنید."],
   ["Rattray Marsh","تالاب حفاظت‌شده مسیرهای طبیعت‌گردی دارد. برای حفظ زیستگاه، بر مسیرها و پیاده‌راه‌های رسمی بمانید و به پرندگان نزدیک نشوید."],
   ["پیشنهاد گردش","با توجه به زمان و قوانین مرکز، یک محدوده را به گردش نیم‌روزه اختصاص دهید. اگر قصد ترکیب مقصدها را دارید، زمان رفت‌وآمد را از قبل بسنجید."]
  ],[credit,darling,rattray]),
  guide("brampton","برامپتون‌گردی؛ گیج پارک و هارت لیک","برامپتون گزینه‌های فضای باز و پارک‌های شهری و حفاظت‌شده برای خانواده‌ها و دوستداران طبیعت دارد.",[
   ["Gage Park","پارک مرکزی برامپتون برای گردش کوتاه در شهر، دیدن فضای سبز و فعالیت‌های فصلی مناسب است. برنامه‌ها و امکانات ویژه ممکن است تغییر کنند."],
   ["Heart Lake Conservation Park","این منطقه حفاظت‌شده فعالیت‌های طبیعت‌محور فصلی دارد. وضعیت بازگشایی، هزینه، شرایط فعالیت و رزرو احتمالی را قبل از رفتن از TRCA بررسی کنید."],
   ["پارک‌های شهری","از فهرست پارک‌های شهر برای انتخاب زمین بازی یا مسیر پیاده‌روی مناسب سن و توان خانواده کمک بگیرید."],
   ["برنامه‌ریزی","اگر پارک حفاظت‌شده بسته بود، پارک شهری باز و مناسب هوا انتخاب کنید. ورود رایگان به همه مناطق طبیعی را فرض نکنید."]
  ],[gage,heart,["City of Brampton — Parks and conservation areas","https://www1.brampton.ca/EN/Arts-Culture-Tourism/Experience-Brampton/Activities-and-Attractions/Pages/Parks-and-Conservation-Areas.aspx"]]),
  guide("vaughan-kleinburg","وان و کلاینبرگ؛ واندرلند، هنر کانادایی و طبیعت","در شمال‌غرب تورنتو، شهر Vaughan و محله Kleinburg ترکیبی از تفریح، هنر و مسیرهای طبیعی دارند.",[
   ["Canada's Wonderland","پارک تفریحی در وان برنامه‌های فصلی و بازی‌های متنوع دارد. روزهای فعالیت، محدودیت قد و سن، نوع بلیت و هزینه پارکینگ را از وب‌سایت مجموعه بررسی کنید."],
   ["McMichael Canadian Art Collection","در Kleinburg می‌توانید مجموعه هنری کانادایی را ببینید. ساعت بازدید و بلیت و برنامه نمایشگاه را از گالری بررسی کنید."],
   ["مسیرهای طبیعی","William Granger Greenway برای آشنایی با مسیرهای طبیعی منطقه گزینه‌ای دیگر است؛ وضعیت مسیر، دسترسی و شیب را از نقشه رسمی ببینید."],
   ["انتخاب برنامه","یک روز پارک تفریحی زمان بیشتری نیاز دارد؛ برای گردش آرام و هنری، Kleinburg را جداگانه انتخاب کنید. برنامه‌ها در زمستان و تابستان فرق دارند."]
  ],[wonderland,mcmichael,vaughanTrail]),
  guide("markham-richmond-hill","مارکام و ریچموندهیل؛ یونیون‌ویل، تاریخ و میل پاند","این دو شهر در شمال تورنتو با محله‌های تاریخی، پارک‌ها و فضاهای عمومی گزینه‌های گردش نیم‌روزه دارند.",[
   ["Main Street Unionville","از معماری و فروشگاه‌های محلی در محله تاریخی Unionville دیدن کنید و در صورت باز بودن مسیرها اطراف Toogood Pond قدم بزنید."],
   ["Markham Museum","برای آشنایی با تاریخ محلی از موزه شهر دیدن کنید؛ برنامه‌های خانوادگی، ساعت و نرخ ورود را از سایت رسمی بررسی کنید."],
   ["Mill Pond Park","پارک Mill Pond در Richmond Hill برای گردش آرام مناسب است. درباره پروژه‌های بازسازی، شرایط مسیر و محدودیت‌های فصل از شهرداری استعلام بگیرید."],
   ["گردش محلی","هزینه خرید و غذا جدا از گردش عمومی محله است. برنامه رفت‌وآمد و پارکینگ را پیش از حرکت مشخص کنید."]
  ],[unionville,markhamMuseum,mill]),
  guide("oakville-burlington","اوک‌ویل و برلینگتون؛ گردش ساحلی در هالتون","شهرهای Oakville و Burlington در منطقه Halton در غرب GTA قرار دارند و پارک‌ها و پیاده‌راه‌های ساحلی دارند.",[
   ["Oakville","Bronte Heritage Waterfront Park و سایر پارک‌های عمومی کنار دریاچه برای گردش و استراحت مناسب‌اند. امکانات هر پارک را از شهرداری ببینید."],
   ["Burlington","در محدوده Downtown Waterfront و Spencer Smith Park می‌توان در فضای عمومی قدم زد و منظره دریاچه را تماشا کرد. ساعات و وضعیت اسکله‌ها را بررسی کنید."],
   ["Bronte Creek","پارک استانی Bronte Creek انتخاب جداگانه‌ای برای طبیعت و پیک‌نیک یا کمپینگ است؛ مقررات ورود و رزرو را از Ontario Parks بخوانید."],
   ["پیشنهاد برنامه","یکی از دو محدوده ساحلی را برای گردش نیم‌روزه انتخاب کنید. اگر قصد رفتن به پارک استانی دارید، برای آن زمان و هزینه مناسب در نظر بگیرید."]
  ],[oakville,burlington,bronte]),
  guide("durham-waterfront","پیکرینگ، آژاکس و ویتبی؛ ساحل شرقی تورنتو بزرگ","در ناحیه Durham، مسیرهای ساحلی Lake Ontario و پارک‌های شهری فرصت گردش نزدیک طبیعت را فراهم می‌کنند.",[
   ["Pickering","از صفحه رسمی Waterfront Trail، مسیرهای مناسب و ورودی‌های مجاز ساحل را پیدا کنید. Frenchman’s Bay از محدوده‌های شناخته‌شده در ساحل شهر است."],
   ["Ajax","ساحل آژاکس در امتداد جنوب شهر برای پیاده‌روی و تماشای دریاچه مناسب است. پارکینگ، دسترسی و مقررات استفاده از ساحل را بررسی کنید."],
   ["Whitby","از راهنمای گشت فضای باز شهر برای انتخاب مسیرهای کنار آب و مناطق طبیعی استفاده کنید. در مناطق حفاظت‌شده به تابلوها توجه کنید."],
   ["رفت‌وآمد","با برنامه‌ریز GO Transit و سامانه‌های محلی دسترسی را بررسی کنید. اگر با خودرو می‌روید، وضعیت پارکینگ و شرایط هوا را در نظر بگیرید."]
  ],[pickering,ajax,whitby,go]),
 ]},
 {title:"تفریحات خانوادگی، رایگان و فرهنگی",guides:[
  guide("free-activities","تفریحات رایگان و کم‌هزینه در تورنتو بزرگ","با انتخاب پارک، محله‌گردی و برنامه‌های عمومی می‌توان بدون خرید بلیت جاذبه‌های گران، یک روز گردش خوب در تورنتو داشت.",[
   ["فضاهای عمومی","Nathan Phillips Square، مسیرهای کنار دریاچه و High Park نمونه گردش‌های شهری کم‌هزینه هستند. در Distillery و Kensington می‌توانید در فضای عمومی قدم بزنید؛ برنامه‌های خصوصی ممکن است پولی باشند."],
   ["تاریخ و فرهنگ","موزه‌های تاریخی تحت مدیریت شهرداری تورنتو ورود عمومی رایگان دارند. برخی رویدادها و تورهای ویژه ممکن است شرایط یا بلیت جداگانه داشته باشند."],
   ["شهرهای اطراف","Gage Park در برامپتون و پارک‌های عمومی ساحلی میسیساگا، اوک‌ویل و برلینگتون را بررسی کنید. ورود به منطقه حفاظت‌شده و پارکینگ ممکن است هزینه داشته باشد."],
   ["کنترل هزینه","کرایه حمل‌ونقل عمومی، غذا و پارکینگ را پیش از خروج حساب کنید. برای تورنتو آیلند هزینه کشتی جدا از ورود به فضاهای عمومی است."]
  ],[free,cityMuseums,highPark,island,gage]),
  guide("family-kids","تفریحات خانوادگی و گردش با کودکان در تورنتو","برای انتخاب یک برنامه خانوادگی به سن کودک، زمان، شرایط هوا، دسترسی و بودجه توجه کنید.",[
   ["فعالیت آموزشی","Royal Ontario Museum برای موضوعات تاریخی و طبیعی و Ripley’s Aquarium برای دیدن محیط‌های آبی گزینه‌هایی متفاوت‌اند؛ ساعت، بلیت و نمایشگاه‌های فعال را از مرکز بررسی کنید."],
   ["فعالیت در طبیعت","Toronto Zoo مجموعه‌ای بزرگ با بخش‌های مختلف دارد؛ برای خانواده دارای کودک کوچک، مسیر و زمان بازدید، استراحت و بسته بودن بعضی بخش‌ها را در نظر بگیرید."],
   ["گزینه‌های تفریحی دیگر","Canada's Wonderland در وان مجموعه بلیت‌دار و فصلی است و بعضی بازی‌ها محدودیت سن یا قد دارند. پارک‌های عمومی برای برنامه کوتاه‌تر یا کم‌هزینه مناسب‌اند."],
   ["نکته عملی","زمان کافی برای غذا و استراحت و در هوای نامناسب گزینه سرپوشیده داشته باشید. نزدیک آب یا در جمعیت شلوغ، مراقبت مستقیم از کودکان اهمیت دارد."]
  ],[rom,aquarium,zoo,wonderland,highPark]),
  guide("rainy-day","روز بارانی یا برفی در تورنتو کجا برویم؟","اگر هوا برای پیاده‌روی طولانی یا گردش ساحلی مناسب نباشد، تورنتو گزینه‌های سرپوشیده متنوعی دارد.",[
   ["هنر و موزه","AGO و ROM را برای گردش چندساعته بررسی کنید. نمایشگاه فعال، برنامه بازدید و نرخ بلیت از قبل قابل بررسی است."],
   ["آکواریوم و بازار","Ripley’s Aquarium گزینه سرپوشیده نزدیک CN Tower است. St. Lawrence Market در روزهای باز بودن برای خوراک‌گردی و خرید مناسب است."],
   ["گردش شهری کوتاه","در مرکز شهر، مقصدهایی با دسترسی نزدیک به TTC انتخاب کنید. در برف شدید یا یخبندان، برنامه‌های دور و طولانی را به زمان مناسب‌تر موکول کنید."],
   ["آمادگی","کفش مناسب، پوشش گرم یا ضدآب و برنامه بازگشت را در نظر بگیرید. هزینه و در صورت لزوم رزرو را فقط از منبع رسمی بررسی کنید."]
  ],[rain,ago,rom,aquarium,market,ttc]),
  guide("museums-art","موزه‌ها و گالری‌های هنری تورنتو","تورنتو با موزه‌های فرهنگی، هنرهای تجسمی و مکان‌های تاریخی برای انواع مخاطبان و بودجه‌ها گزینه‌هایی دارد.",[
   ["Royal Ontario Museum","ROM مجموعه‌هایی مرتبط با تاریخ، فرهنگ، طبیعت و جهان دارد. پیش از خرید بلیت، نمایشگاه فعال و بخش‌های موقتاً بسته را بررسی کنید."],
   ["Art Gallery of Ontario","AGO مجموعه هنرهای کانادایی و بین‌المللی و نمایشگاه‌های دوره‌ای دارد. شرایط بازدید و طرح‌های بلیت یا تخفیف را از صفحه رسمی گالری ببینید."],
   ["تاریخ محلی","موزه‌های تاریخی شهر مانند Fort York موضوع‌های متفاوتی دارند؛ ورود عمومی بسیاری از برنامه‌ها رایگان است، ولی برخی رویدادها هزینه دارند."],
   ["بازدید خارج مرکز","McMichael در Kleinburg مجموعه هنر کانادایی دارد؛ برای علاقه‌مندان هنر می‌تواند برنامه نیم‌روزه مستقلی باشد. به قواعد عکاسی و دسترسی توجه کنید."]
  ],[rom,ago,cityMuseums,mcmichael,["Destination Toronto — Museums","https://www.destinationtoronto.com/things-to-do/museums"]]),
  guide("nightlife","شب‌گردی، تئاتر و سرگرمی‌های عصرگاهی تورنتو","تفریحات شبانه تورنتو از فرهنگ و موسیقی زنده تا برنامه‌های خانوادگی فصلی و قدم‌زدن در محله‌های روشن شهری متفاوت است.",[
   ["Entertainment District","این محله در مرکز شهر مقصد برنامه‌های تئاتر، موسیقی، سینما و سرگرمی است. نوع اجرا، برنامه و بلیت را از برگزارکننده بررسی کنید."],
   ["Distillery و محله‌گردی","در ساعات مجاز می‌توان فضای تاریخی این محله یا محدوده‌های پررفت‌وآمد شهر را دید. برخی برنامه‌ها و بازارهای فصلی ورودی جداگانه دارند."],
   ["انتخاب مناسب","برنامه مناسب سن، علایق و بودجه خود را انتخاب کنید. شرایط ورود بعضی برنامه‌ها محدودیت سنی دارد؛ رزرو را قبل از حرکت تأیید کنید."],
   ["برنامه بازگشت","ساعت آخرین سرویس TTC یا GO و مسیر امن رفت‌وبرگشت را بررسی کنید؛ در ساعت دیرهنگام از مناطق دورافتاده یا مسیر تاریک کنار آب پرهیز کنید."]
  ],[nightlife,["Destination Toronto — Entertainment District","https://www.destinationtoronto.com/neighbourhoods/city-centre/entertainment-district/"],distillery,ttc]),
  guide("seasonal-activities","تفریحات فصلی؛ شکوفه‌های بهاری، تابستان و زمستان تورنتو","جاذبه‌ها و تفریحات تورنتو با تغییر دما و فصل متفاوت می‌شوند؛ بسیاری از برنامه‌های باز و بسته بودن تاریخ متغیر دارند.",[
   ["بهار","در High Park و نقاط معرفی‌شده شهرداری می‌توان شکوفه‌های گیلاس را در زمان گل‌دهی تماشا کرد. زمان دقیق را از اطلاعیه‌های رسمی همان فصل بررسی کنید."],
   ["تابستان و پاییز","سواحل و Toronto Islands برای گردش تابستانی مناسب‌اند؛ در پاییز از پارک‌های شهری و مسیرهای طبیعی دیدن کنید. ساعت کشتی و حضور نجات‌غریق فصلی است."],
   ["زمستان","بعضی پیست‌های اسکیت عمومی مانند Nathan Phillips Square در شرایط مناسب فعالیت دارند. برنامه پیست، نیاز به تجهیزات و ساعات باز بودن را از شهرداری بررسی کنید؛ روی آب‌های یخ‌زده بدون تأیید رسمی اسکیت نکنید."],
   ["برنامه جایگزین","در هوای بسیار سرد یا هشدار جوی، موزه‌ها، گالری‌ها و جاذبه‌های سرپوشیده گزینه امن‌تری هستند. برنامه‌های فصلی را از منبع رسمی روز تأیید کنید."]
  ],[cherry,highPark,beaches,ferry,skating]),
 ]},
 {title:"برنامه سفر، کمپینگ و گردش یک‌روزه",guides:[
  guide("one-day-itinerary","برنامه‌های نیم‌روزه و یک‌روزه تورنتو","برای دیدن چند مقصد در یک روز، جاذبه‌های نزدیک هم را ترکیب کنید و زمان اضافی برای رفت‌وآمد و استراحت در نظر بگیرید.",[
   ["برنامه مرکز شهر","صبح Nathan Phillips Square و مرکز، بعد از آن محدوده CN Tower و مسیر ساحلی؛ در صورت تمایل برای برج یا آکواریوم بلیت جدا تهیه کنید."],
   ["برنامه فرهنگی","می‌توانید St. Lawrence Market و Distillery District را در یک گردش با توجه به ساعت و مسافت ترکیب کنید. بازدید از ROM یا AGO به زمان بیشتری نیاز دارد و بهتر است برنامه مستقل باشد."],
   ["برنامه طبیعت","Toronto Islands را یک مقصد مستقل قرار دهید؛ برای برنامه کوتاه‌تر High Park یا پارک‌های ساحلی انتخاب مناسبی است."],
   ["رفت‌وآمد","زمان و کرایه واقعی را از برنامه‌ریز TTC و GO کنترل کنید. ساعت ورود، ظرفیت و هزینه جاذبه‌ها را قبل از حرکت تأیید کنید."]
  ],[square,cn,market,distillery,island,ttc,go]),
  guide("day-trips","سفر یک‌روزه از تورنتو؛ نیاگارا و همیلتون","برای گردش خارج از GTA، آبشار نیاگارا و همیلتون دو مقصد شناخته‌شده در جنوب انتاریو هستند؛ مسیر رفت‌وبرگشت به مبدا و شرایط ترافیک وابسته است.",[
   ["Niagara Falls","از مسیرها و نقاط تماشای عمومی Niagara Parks منظره آبشار را ببینید. جاذبه‌هایی مانند قایق‌سواری یا White Water Walk بلیت و زمان فعالیت جداگانه دارند."],
   ["Niagara-on-the-Lake","محله تاریخی این شهر برای گردش آرام و تماشای معماری مناسب است. می‌توانید در صورت داشتن زمان کافی آن را با برنامه نیاگارا ترکیب کنید."],
   ["Hamilton","آبشارها و مناطق حفاظت‌شده همیلتون در محیط‌های طبیعی حساس‌اند؛ برای انتخاب مسیر مجاز، رزرو احتمالی و محدودیت‌های دسترسی منابع گردشگری و Conservation Authority را بررسی کنید."],
   ["ایمنی و سفر","برای رفتن از تورنتو برنامه جاده یا حمل‌ونقل عمومی را بررسی کنید، از نقاط غیرمجاز کنار آبشار و لبه صخره دور بمانید، و زمان برگشت را متناسب با فصل در نظر بگیرید."]
  ],[niagara,["Niagara Falls Tourism — Niagara-on-the-Lake","https://www.niagarafallstourism.com/niagara-region/niagara-on-the-lake/"],ham,["Hamilton Conservation Authority — Spencer Gorge","https://conservationhamilton.ca/conservation-areas/spencer-gorge/"]]),
  guide("camping-picnic","پیک‌نیک و کمپینگ اطراف تورنتو بزرگ","برای تفریح در طبیعت گزینه‌های پارک شهری، منطقه حفاظت‌شده و پارک استانی وجود دارد؛ رزرو، هزینه و قوانین در هر محل فرق می‌کند.",[
   ["پیک‌نیک شهری","High Park و پارک‌های ساحلی عمومی مانند Jack Darling مقصدهای مناسبی برای استراحت و پیک‌نیک در محل مجاز هستند. مقررات باربیکیو، آتش و رزرو مکان را بررسی کنید."],
   ["Bronte Creek","این پارک استانی در منطقه هالتون امکانات روزگردی و کمپینگ دارد؛ تاریخ باز بودن کمپ، امکان رزرو و نوع محل را از Ontario Parks کنترل کنید."],
   ["Albion Hills","منطقه حفاظت‌شده Albion Hills زیر نظر TRCA برای فعالیت‌های فضای باز و برخی امکانات کمپینگ قابل بررسی است. ورود، فعالیت و رزرو شرایط فصلی دارند."],
   ["حفاظت و آمادگی","آب، پوشش مناسب، چراغ و لوازم سفر را متناسب با فصل آماده کنید؛ زباله را جمع‌آوری کرده و از آتش فقط در محل و زمان مجاز استفاده کنید. کمپ شبانه را بدون مجوز یا رزرو لازم برنامه‌ریزی نکنید."]
  ],[highPark,darling,bronte,["Ontario Parks — Bronte Creek camping","https://www.ontarioparks.ca/park/Brontecreek/camping"],["TRCA — Albion Hills Conservation Park","https://trca.ca/parks/albion-hills-conservation-area/"]]),
  guide("getting-around","تورنتوگردی با حمل‌ونقل عمومی؛ TTC، GO و PRESTO","برای گردش داخل شهر تورنتو مترو، تراموا و اتوبوس TTC کاربردی هستند و برای رفتن به شهرهای اطراف می‌توان شبکه منطقه‌ای GO و سامانه‌های شهری را بررسی کرد.",[
   ["داخل تورنتو","TTC برای بسیاری از مسیرهای شهری گزینه مناسب است. نحوه پرداخت با PRESTO، کارت بانکی و گزینه‌های بلیت را از صفحه رسمی مطابقت دهید."],
   ["سفر منطقه‌ای","GO Transit برای بسیاری از سفرها میان شهرهای GTA خدمات قطار یا اتوبوس دارد. قیمت و زمان ممکن است به مبدا، مقصد و نوع بلیت وابسته باشد."],
   ["ترکیب مسیرها","در سفر ترکیبی، شرایط انتقال و تخفیف‌های قابل اعمال را از اپراتورها بررسی کنید. کشتی Toronto Islands سامانه و بلیت جداگانه دارد."],
   ["برنامه‌ریزی","ساعت آخرین سرویس، تغییرات تعمیراتی و فاصله پیاده از ایستگاه را قبل از حرکت کنترل کنید. برای کالسکه یا ویلچر، اطلاعات دسترسی ایستگاه و مقصد را بررسی کنید."]
  ],[ttc,go,island,ferry]),
 ]},
];
export const allTorontoGuides=torontoGuideGroups.flatMap(g=>g.guides);
export const getTorontoGuide=(path:string)=>allTorontoGuides.find(g=>g.articlePath===path);
export const showTorontoGuides=(s:BrowseState)=>s.city==="toronto"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
