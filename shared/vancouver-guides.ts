import type {BrowseState} from "./browse";
import type {LifeGuideContent} from "./life-guide-content";

export const vancouverGuidePath="/guides/vancouver";
export const vancouverGuideTitle="ونکوورگردی";
export const vancouverGuideIntro="راهنمای فارسی گردش و تفریح در ونکوور و شهرهای اطراف؛ جاهای دیدنی، طبیعت، تفریحات خانوادگی، گزینه‌های رایگان و سفرهای کوتاه.";
export const vancouverGuideReviewedOn="2026-12-15";
type Section=[string,...string[]];
type Source=[string,string];
export type VancouverGuide={id:string;title:string;articlePath:string;content:LifeGuideContent};
function guide(id:string,title:string,intro:string,sections:Section[],sources:Source[]):VancouverGuide{
 return {id,title,articlePath:vancouverGuidePath+"/"+id,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const stanley:Source=["City of Vancouver — Stanley Park","https://vancouver.ca/Parks-Recreation-Culture/Stanley-Park.aspx"];
const seawall:Source=["City of Vancouver — Seawall","https://vancouver.ca/parks-recreation-culture/seawall.aspx"];
const beaches:Source=["City of Vancouver — Beaches","https://vancouver.ca/parks-recreation-culture/beaches.aspx"];
const queen:Source=["City of Vancouver — Queen Elizabeth Park","https://vancouver.ca/parks-recreation-culture/queen-elizabeth-park.aspx"];
const granville:Source=["Granville Island — Public Market","https://granvilleisland.com/directory/granville-island-public-market"];
const granvilleAccess:Source=["Granville Island — Directions and parking","https://granvilleisland.com/directions-and-parking"];
const views:Source=["Destination Vancouver — Scenic viewpoints","https://www.destinationvancouver.com/inspirations/city/10-best-scenic-viewpoints-in-vancouver"];
const westParks:Source=["District of West Vancouver — Parks and trails","https://westvancouver.ca/parks-recreation/parks-trails"];
const lighthouse:Source=["District of West Vancouver — Lighthouse Park trails","https://www.westvancouver.ca/parks-recreation/parks-trails/lighthouse-park-trails"];
const whytecliff:Source=["District of West Vancouver — Whytecliff Park","https://westvancouver.ca/parks-recreation/parks-trails/whytecliff-park"];
const burnabyMountain:Source=["City of Burnaby — Burnaby Mountain","https://www.burnaby.ca/explore-outdoors/parks/burnaby-mountain-conservation-area"];
const deerLake:Source=["City of Burnaby — Deer Lake Park","https://www.burnaby.ca/explore-outdoors/parks/deer-lake-park"];
const village:Source=["Burnaby Village Museum — Hours and rates","https://www.burnabyvillagemuseum.ca/EN/main/visit/hours-rates.html"];
const shipyards:Source=["City of North Vancouver — Shipyard Commons","https://www.cnv.org/Parks-Recreation/The-Shipyards/Shipyard-Commons"];
const lynn:Source=["North Shore Tourism — Lynn Canyon Suspension Bridge","https://www.vancouversnorthshore.com/attractions/lynn-canyon-suspension-bridge/"];
const lynnMap:Source=["District of North Vancouver — Lynn Canyon park map","https://docs.dnv.org/documents/lynn-canyon-map.pdf"];
const cypress:Source=["BC Parks — Cypress Park","https://bcparks.ca/cypress-park/"];
const safety:Source=["BC AdventureSmart — Outdoor preparation","https://www.adventuresmart.ca/"];
const dayPass:Source=["BC Parks — Day-use passes","https://bcparks.ca/reserve/day-use/"];
const transit:Source=["TransLink — Visiting Vancouver","https://www.translink.ca/rider-guide/visiting-vancouver"];
const moa:Source=["Museum of Anthropology — Visiting information","https://moa.ubc.ca/faq/is-the-museum-open-right-now/"];
const gallery:Source=["Vancouver Art Gallery — Visit","https://www.vanartgallery.bc.ca/visit/"];
const science:Source=["Science World — Plan your visit","https://www.scienceworld.ca/your-visit/"];
const aquarium:Source=["Vancouver Aquarium — Official tickets","https://www.vanaqua.org/visit/tickets"];
const garden:Source=["City of Vancouver — VanDusen Botanical Garden","https://vancouver.ca/parks-recreation-culture/vandusen-botanical-garden.aspx"];
const bloedel:Source=["City of Vancouver — Bloedel Conservatory","https://vancouver.ca/parks-recreation-culture/bloedel-conservatory.aspx"];
const rocky:Source=["City of Port Moody — Rocky Point Park","https://www.portmoody.ca/parks-recreation-and-environment/parks/rocky-point-park/"];
const shoreline:Source=["City of Port Moody — Shoreline Trail","https://www.portmoody.ca/parks-recreation-and-environment/trails-and-paths/shoreline-trail/"];
const lafarge:Source=["City of Coquitlam — Town Centre Park","https://www.coquitlam.ca/Facilities/Facility/Details/Town-Centre-Park-84"];
const pier:Source=["City of White Rock — Pier and promenade","https://www.whiterockcity.ca/401/Pier-Promenade"];
const crescent:Source=["City of Surrey — Crescent Beach","https://www.surrey.ca/parks-recreation/parks/crescent-beach"];
const blackie:Source=["City of Surrey — Blackie Spit Park","https://www.surrey.ca/parks-recreation/parks/blackie-spit-park"];
const britannia:Source=["City of Richmond — Britannia Shipyard Park","https://www.richmond.ca/parks-recreation/parks/parksearch/park.aspx?ID=34"];
const steveston:Source=["City of Richmond — Steveston trails","https://richmond.ca/parks-recreation/parks-trails-cycling/trails-map/steveston.htm"];
const newwest:Source=["City of New Westminster — Westminster Pier Park","https://www.newwestcity.ca/parks-recreation/parks/westminster-pier-park"];
const langley:Source=["Parks Canada — Fort Langley National Historic Site","https://parks.canada.ca/lhn-nhs/bc/langley"];
const free:Source=["Destination Vancouver — Free things to do","https://www.destinationvancouver.com/inspirations/city/25-free-things-to-do"];
const tourismArts:Source=["Destination Vancouver — Galleries and museums","https://www.destinationvancouver.com/inspirations/galleries-and-museums"];
const rain:Source=["Destination Vancouver — Fall and indoor activities","https://www.destinationvancouver.com/inspirations/events/top-10-fall-activities"];
const pacific:Source=["Metro Vancouver — Pacific Spirit Regional Park map","https://metrovancouver.org/services/regional-parks/Documents/pacific-spirit-regional-park-map.pdf"];
const camp:Source=["BC Parks — Camping","https://bcparks.ca/plan-your-trip/things-to-do/camping/"];
const golden:Source=["BC Parks — Golden Ears Park","https://bcparks.ca/golden-ears-park/"];
const porteau:Source=["BC Parks — Porteau Cove Park","https://bcparks.ca/porteau-cove-park/"];
export const vancouverGuideGroups=[
 {title:"جاهای دیدنی و محله‌گردی",guides:[
  guide("top-attractions","جاهای دیدنی ونکوور برای اولین گردش","اگر برای نخستین بار ونکوور را می‌گردید، ترکیب ساحل، پارک شهری، محله‌های تاریخی و بازارهای محلی تصویری متنوع از شهر به شما می‌دهد.",[
   ["دیدنی‌های مرکز شهر","از Coal Harbour و مسیر ساحلی نزدیک Canada Place شروع کنید. منظره بندر و کوه‌ها، دسترسی به مرکز شهر و مسیرهای پیاده‌روی، این محدوده را برای شروع مناسب می‌کند. Gastown با خیابان‌های تاریخی و معماری قدیمی، گزینه‌ای دیگر برای قدم‌زدن است."],
   ["طبیعت در شهر","Stanley Park را برای جنگل و Seawall انتخاب کنید؛ در سمت دیگر شهر Queen Elizabeth Park باغ‌های زیبا و چشم‌انداز مرتفع دارد. برای غروب، English Bay یا Kitsilano را در نظر بگیرید."],
   ["بازار و محله","در Granville Island می‌توانید بازار عمومی و کارگاه‌های هنری را ببینید و کنار آب استراحت کنید. برای بازدید آرام، این برنامه را بین دو روز تقسیم کنید."],
   ["پیشنهاد برنامه","یک روز را به مرکز شهر و Stanley Park، و روز دیگر را به Granville Island، Kitsilano و Queen Elizabeth Park اختصاص دهید. ساعت فعالیت و وضعیت مسیرها را قبل از حرکت بررسی کنید."]
  ],[stanley,queen,granville,views]),
  guide("stanley-park","راهنمای کامل استنلی پارک و سی‌وال","استنلی پارک یکی از مهم‌ترین فضاهای سبز ونکوور است و برای پیاده‌روی، دوچرخه‌سواری، عکاسی و گردش خانوادگی انتخاب‌های متنوع دارد.",[
   ["چه چیزهایی ببینیم؟","مسیر ساحلی Seawall چشم‌انداز آب و شهر را نشان می‌دهد. برای دیدن جنگل، مسیرهای داخلی و نقاط دیدنی مانند Prospect Point و محدوده توتم‌پل‌ها را در نقشه رسمی پارک پیدا کنید."],
   ["پیاده یا دوچرخه؟","با توجه به توان و زمان خود بخشی از مسیر را انتخاب کنید. در مسیرهای مشخص، جدایی حرکت پیاده و دوچرخه را رعایت کنید؛ جهت حرکت و محدودیت‌های بسته شدن مسیر روی نقشه رسمی مشخص می‌شود."],
   ["گردش با خانواده","کنار ساحل یا محوطه‌های مجاز پارک استراحت کنید. آکواریوم در محدوده پارک است و بلیت جداگانه دارد. حضور در پارک به معنای رایگان بودن همه امکانات نیست."],
   ["قبل از حرکت","وضعیت Seawall، آب‌وهوا، پارکینگ و مسیرهای جایگزین را بررسی کنید؛ کفش راحت، آب و پوشش متناسب با فصل همراه داشته باشید."]
  ],[stanley,seawall,aquarium]),
  guide("downtown-neighbourhoods","مرکز شهر، گس‌تاون، چایناتاون و کول‌هاربر","در یک گردش شهری می‌توان بخش‌های تاریخی، معماری مدرن و زندگی کنار آب ونکوور را دید.",[
   ["Coal Harbour و ساحل مرکز شهر","از مسیرهای پیاده کنار بندر برای تماشای کوه، قایق‌ها و نمای شهر استفاده کنید. ادامه مسیر در امتداد ساحل به بخش‌هایی از Seawall می‌رسد."],
   ["Gastown و Chinatown","گس‌تاون به معماری تاریخی و ساعت بخار مشهور است. در چایناتاون می‌توان با تاریخ جامعه چینی و فروشگاه‌ها و غذاهای متنوع آشنا شد. به ساعات کاری کسب‌وکارها و شرایط مسیر توجه کنید."],
   ["گردش آرام و مسئولانه","به جای برنامه فشرده، برای توقف در کافه یا مشاهده معماری زمان بگذارید. به حریم ساکنان و مکان‌های تاریخی و فرهنگی احترام بگذارید."],
   ["دسترسی","با SkyTrain و اتوبوس به مرکز شهر برسید؛ مسافت پیاده‌روی بین محله‌ها و دسترسی ویلچر را در نقشه و اطلاعات TransLink بررسی کنید."]
  ],[["Destination Vancouver — Gastown","https://www.destinationvancouver.com/neighbourhoods/gastown"],["Destination Vancouver — Chinatown","https://www.destinationvancouver.com/neighbourhoods/chinatown"],["Destination Vancouver — Coal Harbour","https://www.destinationvancouver.com/inspirations/city/vancouver-neighbourhoods-coal-harbour"],transit]),
  guide("granville-island","گرنویل آیلند؛ بازار، هنر و گردش کنار آب","گرنویل آیلند مقصدی مناسب برای گردش چندساعته است؛ بازار مواد غذایی، فروشگاه‌های هنری و فضاهای نزدیک False Creek در کنار هم قرار دارند.",[
   ["بازار عمومی","Public Market برای تماشای غرفه‌های غذا، میوه، نان و محصولات محلی مناسب است. می‌توانید بدون خرید وارد محدوده‌های عمومی شوید؛ خرید غذا هزینه جدا دارد."],
   ["هنر و گردش","از فروشگاه‌های صنایع‌دستی و کارگاه‌های هنرمندان دیدن کنید و زمان آزاد برای قدم‌زدن کنار اسکله بگذارید. برای برنامه‌های تئاتر و رویدادها تقویم برگزارکنندگان را جداگانه ببینید."],
   ["چطور برویم؟","اتوبوس، پیاده‌روی و قایق‌های محلی از راه‌های دسترسی‌اند. اگر خودرو دارید، مقررات و هزینه پارکینگ را از صفحه رسمی بررسی کنید."],
   ["پیشنهاد خانواده","قبل از مراجعه ساعت بازار و قسمت‌های موردنظر را ببینید. در روزهای تعطیل ممکن است ازدحام زیاد باشد؛ برای یک گردش کوتاه‌تر زمان کم‌رفت‌وآمد را انتخاب کنید."]
  ],[granville,granvilleAccess,transit]),
  guide("gardens","باغ‌های دیدنی ونکوور؛ کویین الیزابت، ون‌دوسن و بلودل","برای دوستداران گل و گیاه، باغ‌های ونکوور در فصل‌های مختلف تجربه‌های متفاوتی دارند.",[
   ["Queen Elizabeth Park","این پارک شهری از باغ‌های طراحی‌شده و محوطه‌های مرتفع برخوردار است. بخش‌های عمومی پارک را از جاذبه‌های بلیت‌دار مانند Bloedel Conservatory جدا در نظر بگیرید."],
   ["VanDusen Botanical Garden","باغ گیاه‌شناسی ون‌دوسن مجموعه‌ای از گیاهان و مسیرهای طراحی‌شده دارد؛ تقویم گل‌دهی و برنامه‌های فصلی برای انتخاب زمان بازدید مفید است."],
   ["Bloedel Conservatory","گلخانه سرپوشیده در Queen Elizabeth Park گزینه مناسبی برای روزهای بارانی است. ساعت و قیمت بلیت گلخانه را از شهرداری بررسی کنید."],
   ["قبل از بازدید","برای عکاسی از گل‌ها، به مسیرهای مجاز و تابلوها احترام بگذارید. بلیت، دسترسی، پارکینگ و زمان مناسب بازدید بسته به فصل فرق دارد."]
  ],[queen,garden,bloedel,["City of Vancouver — VanDusen bloom calendar","https://vancouver.ca/parks-recreation-culture/vandusen-bloom-calendar.aspx"]]),
 ]},
 {title:"طبیعت، ساحل و چشم‌انداز",guides:[
  guide("beaches","ساحل‌های ونکوور؛ از انگلیش‌بی تا اسپنیش‌بنکس","ساحل‌های ونکوور فقط برای شنا نیستند؛ پیاده‌روی کنار آب، پیک‌نیک و تماشای غروب در فصل‌های مختلف امکان‌پذیر است.",[
   ["نزدیک مرکز شهر","English Bay برای قدم‌زدن نزدیک West End و مسیر ساحلی مناسب است. Second Beach و Third Beach در محدوده Stanley Park قرار دارند؛ وضعیت دسترسی را از شهرداری بررسی کنید."],
   ["غرب شهر","Kitsilano Beach نمای شهر و کوه دارد. Jericho و Spanish Banks فضای ساحلی گسترده‌تر و چشم‌انداز خلیج دارند؛ برای پیک‌نیک و عکاسی گزینه‌های خوبی هستند."],
   ["ایمنی کنار آب","فقط در شرایط مناسب و در بخش‌های مجاز شنا کنید؛ کیفیت آب، جزرومد، تابلوهای ایمنی و حضور نجات‌غریق فصلی را بررسی کنید. در هوای سرد یا باد شدید به آب نزدیک نشوید."],
   ["آمادگی","برای هر ساحل وضعیت پارکینگ، دستشویی، مقررات حیوانات خانگی و امکانات فصلی را از صفحه رسمی همان ساحل ببینید."]
  ],[beaches,["City of Vancouver — Kitsilano Beach","https://vancouver.ca/parks-recreation-culture/kitsilano-beach.aspx"],["City of Vancouver — Spanish Bank Beach","https://vancouver.ca/parks-recreation-culture/spanish-bank-beach.aspx"]]),
  guide("viewpoints","ویوپوینت‌ها و بهترین مکان‌های تماشای شهر و غروب","در مترو ونکوور هم نقاط مرتفع شهری و هم پارک‌های کنار آب برای دیدن منظره کوه، دریا و خط آسمان شهر وجود دارند.",[
   ["داخل ونکوور","Queen Elizabeth Park برای منظر شهری از ارتفاع، Prospect Point در Stanley Park برای چشم‌انداز تنگه و پل، و Jericho Beach برای نمای آب و کوه مناسب‌اند."],
   ["شمال و غرب","کنار آب در Shipyards و Ambleside منظره‌ای از مرکز شهر یا ورودی خلیج دیده می‌شود. Lighthouse Park مسیرها و نقاط منظره‌دار دارد؛ فقط از مسیرها و نقاط رسمی بازدید کنید."],
   ["برنابی و اطراف","Burnaby Mountain یکی از گزینه‌های مرتفع در شرق ونکوور است. مسیر شیب‌دار، باد و وضعیت پارکینگ یا بسته بودن مسیر را پیش از حرکت بررسی کنید."],
   ["برنامه عکاسی","با نور و پیش‌بینی هوا برنامه‌ریزی کنید و زمان برگشت قبل از تاریکی را در نظر بگیرید. برای منظره بهتر نباید از حصارها یا محدوده مجاز عبور کرد."]
  ],[views,queen,burnabyMountain,westParks,shipyards]),
  guide("west-vancouver","گردش در وست ونکوور؛ لایت‌هاوس، وایت‌کلیف و امبلساید","ساحل، جنگل و مسیرهای پیاده‌روی وست ونکوور برای گردش‌های آرام و طبیعت‌گردی کوتاه مناسب‌اند.",[
   ["Lighthouse Park","جنگل و مسیرهای سنگی منتهی به نقاط منظره‌دار اطراف فانوس دریایی را ببینید. ورود به همه قسمت‌های ساحلی یا محوطه فانوس مجاز نیست؛ مسیر رسمی را دنبال کنید."],
   ["Whytecliff Park","پارک ساحلی با منظره آب و صخره‌ها؛ برای تماشا از خشکی مناسب است. جزرومد می‌تواند دسترسی به بخش‌های ساحلی را تغییر دهد؛ از رفتن به بخش‌های خطرناک در آب یا روی صخره پرهیز کنید."],
   ["Ambleside و Dundarave","مسیر ساحلی این محدوده برای پیاده‌روی سبک، نشستن کنار آب و گردش خانوادگی مناسب است؛ می‌توانید توقف‌های کوتاه جداگانه برنامه‌ریزی کنید."],
   ["دسترسی و هزینه","در پارک‌های مقصد ممکن است پارکینگ پولی، محدودیت زمانی یا تغییر دسترسی وجود داشته باشد. ساعت پارک و قوانین رسمی شهرداری را ببینید."]
  ],[westParks,lighthouse,whytecliff,["West Vancouver — Destination parks parking","https://www.westvancouver.ca/parks-recreation/parks-trails/destination-parks-pay-parking"]]),
  guide("north-vancouver","نورث ونکوور؛ لین‌کنیون، شیپ‌یاردز و کوهستان","برای ترکیب گردش شهری و طبیعت، نورث ونکوور گزینه‌های کنار آب و پارک‌های جنگلی دارد.",[
   ["Lynn Canyon","پل معلق و مسیرهای جنگلی پارک از جاذبه‌های شناخته‌شده‌اند. مسیرهای اطراف دره در بارندگی و یخبندان ممکن است لغزنده یا بسته شوند؛ از محدوده‌های مسدود یا نزدیک جریان پرقدرت آب دور بمانید."],
   ["Shipyards و Lonsdale","از SeaBus برای رسیدن به ساحل نورث ونکوور استفاده کنید. فضای عمومی Shipyard Commons، پیاده‌راه کنار آب و منظره Downtown برای گردش سبک مناسب‌اند. امکانات فصلی مانند اسکیت به وضعیت و ساعات اعلام‌شده بستگی دارند."],
   ["جاذبه‌های بلیت‌دار","Grouse Mountain و Capilano Suspension Bridge Park دو مجموعه جداگانه با هزینه و شرایط بازدید متفاوت هستند. قبل از خرید، فعالیت‌های فعال و مسیر دسترسی را بررسی کنید."],
   ["برنامه پیشنهادی","Lynn Canyon و Shipyards را در یک روز با توجه به شرایط هوا و مسیر حمل‌ونقل ترکیب کنید؛ برای جاذبه‌های کوهستانی زمان جدا بگذارید."]
  ],[lynn,lynnMap,shipyards,["Grouse Mountain — Plan your visit","https://www.grousemountain.com/plan-your-visit"],["Capilano Suspension Bridge Park — Tickets and hours","https://www.capbridge.com/tickets-and-hours/"],transit]),
  guide("short-walks","مسیرهای پیاده‌روی سبک و طبیعت‌گردی نزدیک شهر","برای کسانی که دنبال گردش کوتاه بدون کوه‌پیمایی سخت هستند، مسیرهای ساحلی، پارک‌ها و جنگل‌های شهری مترو ونکوور انتخاب‌های متنوع دارند.",[
   ["مسیرهای ساحلی","Seawall، پیاده‌راه Ambleside و مسیر Shoreline در Port Moody گزینه‌های کنار آب هستند. بخش مناسب با توان بدنی خود را انتخاب کنید و وضعیت سطح مسیر را بررسی کنید."],
   ["جنگل و دریاچه","در Pacific Spirit Regional Park از نقشه مسیرهای رسمی برای انتخاب گردش کوتاه استفاده کنید. Deer Lake در Burnaby نیز برای پیاده‌روی آرام و تماشای پیرامون دریاچه مناسب است."],
   ["چطور انتخاب کنیم؟","از روی نقشه شیب، طول، نوع سطح مسیر، زمان رفت و برگشت و امکانات را بسنجید. همه مسیرها برای کالسکه یا ویلچر مناسب نیستند."],
   ["آمادگی ساده","کفش مناسب، تلفن شارژشده، آب و لباس متناسب با هوا همراه داشته باشید. از مسیر مشخص خارج نشوید و زمان بازگشت را پیش از تاریکی در نظر بگیرید."]
  ],[seawall,westParks,shoreline,pacific,deerLake]),
  guide("hiking","راهنمای هایکینگ و مسیرهای کوهستانی اطراف ونکوور","نورث‌شور و پارک‌های استانی اطراف شهر مسیرهایی با سطح دشواری متفاوت دارند. برنامه کوه‌پیمایی باید با فصل و توانایی گروه سازگار باشد.",[
   ["انتخاب مسیر","Cypress Park نمونه‌ای از پارک‌های کوهستانی نزدیک شهر است. مسیرهای کوتاه و دشوار را از نقشه رسمی تشخیص دهید؛ مسیر زمستانی ممکن است به مهارت و تجهیزات متفاوت نیاز داشته باشد."],
   ["قبل از خروج","پیش‌بینی هوا، هشدارهای پارک، وضعیت مسیر و نیاز به day-use pass را از BC Parks بررسی کنید. زمان برگشت و برنامه سفر را به فرد مطمئن اطلاع دهید."],
   ["تجهیزات و ایمنی","نقشه، آب، خوراک، پوشش مناسب، چراغ، کمک‌های اولیه و تجهیزات متناسب با فصل همراه داشته باشید. اگر شرایط یا مهارت کافی نیست، مسیر ساده‌تر یا گردش شهری انتخاب کنید."],
   ["مسیر رسمی","در مناطق برفی یا شیب‌دار، وضعیت خطر و توصیه‌های رسمی را بررسی کنید. در صورت بسته بودن مسیر، از مسیر دیگر مجاز استفاده کنید و به طبیعت یا حیات‌وحش آسیب نرسانید."]
  ],[cypress,dayPass,safety,["BC Parks — Hiking and skiing in Cypress","https://bcparks.ca/cypress-park/hike-ski/"]]),
 ]},
 {title:"گردش در شهرهای مترو ونکوور",guides:[
  guide("burnaby","برنابی‌گردی؛ برنابی مانتین، دیرلیک و موزه روستایی","برنابی در شرق ونکوور قرار دارد و برای طبیعت‌گردی سبک، چشم‌انداز و آشنایی با تاریخ محلی مقصد خوبی است.",[
   ["Burnaby Mountain","در بخش‌های مجاز منطقه حفاظت‌شده می‌توان نمای شهر و طبیعت را دید. مسیرهای جنگلی شیب و درجه دشواری متفاوت دارند؛ نقشه و اطلاعیه بسته بودن مسیر را بررسی کنید."],
   ["Deer Lake","مسیرهای نزدیک دریاچه و محوطه‌های سبز برای یک گردش آرام مناسب‌اند. برای حفظ محیط طبیعی، در مسیر رسمی حرکت کنید."],
   ["Burnaby Village Museum","موزه روستایی فضای تاریخی و برنامه‌های فصلی دارد. ورود در بسیاری از دوره‌ها رایگان است، ولی بعضی رویدادها و امکانات هزینه دارند؛ روزهای باز بودن و نرخ‌ها را بررسی کنید."],
   ["پیشنهاد گردش","از Deer Lake و موزه در یک برنامه چندساعته دیدن کنید. برای Burnaby Mountain زمان جداگانه و مناسب روشنایی روز در نظر بگیرید."]
  ],[burnabyMountain,deerLake,village]),
  guide("richmond","ریچموندگردی؛ استیونستون، ساحل و تاریخ ماهیگیری","استیونستون در جنوب‌غربی ریچموند، با بندر، پیاده‌راه و آثار میراث صنعتی و دریایی، برای گردش نیم‌روزه مناسب است.",[
   ["استیونستون","کنار آب و مسیرهای محله قدم بزنید؛ فضای بندر و فروشگاه‌های محلی با تاریخ ماهیگیری ارتباط دارد. وقت کافی برای تماشای منظره و استراحت کنار اسکله بگذارید."],
   ["Britannia Shipyards","این سایت تاریخی ساختمان‌ها و آثار مرتبط با فعالیت دریایی منطقه را حفظ می‌کند. ساعت بازدید ساختمان‌ها و برنامه‌های تفسیری را از شهرداری ریچموند بررسی کنید."],
   ["مسیرهای کنار رود","از نقشه رسمی مسیرهای استیونستون برای پیدا کردن پیاده‌راه‌ها و اتصال آن‌ها استفاده کنید؛ نزدیک آب و مناطق حفاظت‌شده به علائم توجه کنید."],
   ["خوراک و دسترسی","برای غذا یا خرید محلی بودجه جداگانه در نظر بگیرید. حمل‌ونقل عمومی و پارکینگ را پیش از حرکت بررسی کنید؛ ممکن است برخی خدمات فصلی باشند."]
  ],[britannia,steveston,["Parks Canada — Gulf of Georgia Cannery designation","https://www.parks.canada.ca/culture/designation/lieu-site/gulf-of-georgia"],transit]),
  guide("coquitlam-port-moody","کوکیتلام و پورت مودی؛ لافارج لیک و راکی پوینت","در شرق مترو ونکوور، پارک‌های نزدیک دریاچه و Burrard Inlet امکان گردش شهری و طبیعت‌گردی سبک را کنار هم فراهم می‌کنند.",[
   ["Lafarge Lake","Town Centre Park در کوکیتلام فضای سبز، امکانات تفریحی و مسیر پیرامون دریاچه دارد. برنامه نورپردازی فصلی Lights at Lafarge را از صفحه رسمی شهر بررسی کنید."],
   ["Rocky Point Park","پارک ساحلی پورت مودی دارای اسکله، فضای تفریحی و اتصال به مسیرهای پیاده‌روی است. برای گردش خانوادگی می‌توان از فضای عمومی آن استفاده کرد."],
   ["Shoreline Trail","مسیر ساحلی از نزدیکی Rocky Point به سمت Old Orchard Park امتداد دارد؛ وضعیت سطح، مناسب بودن برای کالسکه و شرایط مسیر را از نقشه شهر ببینید."],
   ["رفت‌وآمد","با شبکه SkyTrain و اتوبوس می‌توان به بخش‌های مختلف این شهرها رسید. مقصد، ساعت بازگشت و فاصله پیاده از ایستگاه را با برنامه‌ریز TransLink کنترل کنید."]
  ],[lafarge,rocky,shoreline,["City of Coquitlam — Lights at Lafarge","https://www.coquitlam.ca/784/Lights-at-Lafarge"],transit]),
  guide("surrey-white-rock","سوری و وایت‌راک؛ ساحل، اسکله و پرنده‌نگری","در جنوب مترو ونکوور، Crescent Beach و White Rock برای گردش ساحلی و Blackie Spit برای مشاهده طبیعت مناسب‌اند.",[
   ["Crescent Beach","محله ساحلی در South Surrey برای قدم‌زدن و دیدن منظره آب مناسب است. در روزهای شلوغ پیدا کردن پارکینگ ممکن است زمان بگیرد."],
   ["Blackie Spit","این پارک زیستگاه پرندگان و فضای طبیعی حساس دارد. از مسیرهای مجاز استفاده کنید و فاصله مناسب از حیات‌وحش را نگه دارید؛ مقررات سگ‌ها و مناطق حفاظت‌شده را بخوانید."],
   ["White Rock","اسکله و پیاده‌راه ساحلی بخش مهمی از گردش شهری وایت‌راک‌اند. وضعیت اسکله، جزرومد، پارکینگ و شرایط دسترسی را از شهرداری بررسی کنید."],
   ["چطور برنامه‌ریزی کنیم؟","اگر زمان محدود دارید یکی از دو محدوده Crescent Beach/Blackie Spit یا ساحل White Rock را انتخاب کنید. خوراک، پارکینگ و خدمات تجاری ممکن است هزینه داشته باشند."]
  ],[crescent,blackie,pier]),
  guide("new-westminster","نیو وست‌مینستر؛ گردش کنار فریزر ریور","نیو وست‌مینستر یکی از شهرهای تاریخی منطقه است؛ مسیرهای کنار Fraser River و پارک‌های ساحلی آن برای گردش سبک مناسب‌اند.",[
   ["Westminster Pier Park","از پارک کنار رود برای دیدن منظره فریزر و استراحت استفاده کنید. امکانات و دسترسی ممکن است در اثر پروژه‌های شهری تغییر کند."],
   ["Waterfront Esplanade","مسیر پیاده‌روی کنار رود برای ترکیب توقف‌های کوتاه و تماشای محیط شهری مفید است. دسترسی به بخش‌های مختلف را از نقشه رسمی شهرداری بررسی کنید."],
   ["گردش محلی","در محدوده مرکز شهر زمان برای کافه‌ها و فروشگاه‌ها بگذارید؛ ساعات فعالیت فروشگاه‌ها ممکن است متفاوت باشد."],
   ["دسترسی آسان","از SkyTrain و مسیرهای محلی برای رفتن به محدوده ساحل استفاده کنید؛ برای افراد دارای محدودیت حرکتی، ورودی قابل‌دسترسی را بررسی کنید."]
  ],[newwest,["City of New Westminster — Waterfront Esplanade","https://www.newwestcity.ca/parks-recreation/parks/waterfront-esplanade"],transit]),
  guide("fort-langley","فورت لنگلی؛ تاریخ، گردش شهری و مسیرهای کنار رود","فورت لنگلی در منطقه لنگلی مقصدی برای آشنایی با تاریخ منطقه و گردش آرام در محله‌ای کوچک است.",[
   ["سایت تاریخی ملی","Fort Langley National Historic Site تحت مدیریت Parks Canada است. برنامه‌های تفسیری، ساختمان‌ها و ساعت بازدید را از صفحه رسمی بررسی کنید."],
   ["محله‌گردی","برای قدم‌زدن در بخش تجاری و دیدن معماری و فروشگاه‌های محلی وقت بگذارید. بازدید از محله با ورود به سایت تاریخی یکسان نیست و ممکن است برای سایت بلیت لازم باشد."],
   ["حاشیه رود","از فضای عمومی و مسیرهای مجاز نزدیک رود استفاده کنید. در صورت بارندگی شدید، سطح مسیر و هشدارها را بررسی کنید."],
   ["برنامه سفر","بر اساس محل حرکت، زمان رانندگی یا حمل‌ونقل عمومی و امکان پارکینگ را از قبل بسنجید. قبل از رفتن به سایت تاریخی، شرایط بلیت و برنامه روز را ببینید."]
  ],[langley,["Parks Canada — Fort Langley parking","https://parks.canada.ca/lhn-nhs/bc/langley/visit/services/stationnement-parking"],transit]),
 ]},
 {title:"برنامه‌های خانوادگی، رایگان و فرهنگی",guides:[
  guide("free-activities","تفریحات رایگان و کم‌هزینه در مترو ونکوور","برای یک روز خوب در ونکوور لازم نیست حتماً بلیت جاذبه‌های گران را بخرید. با انتخاب فضای عمومی و برنامه‌های شهری می‌توانید هزینه را مدیریت کنید.",[
   ["فضاهای عمومی","پیاده‌روی Seawall، مسیرهای عمومی Stanley Park، باغ‌های عمومی Queen Elizabeth Park، و قدم‌زدن در Granville Island بدون خرید از گزینه‌های گردش کم‌هزینه‌اند."],
   ["شهرهای اطراف","Shipyards در نورث ونکوور، Rocky Point در پورت مودی و پارک‌های عمومی برنابی گزینه‌های دیگری هستند؛ امکانات یا رویدادهای خاص در بعضی زمان‌ها هزینه دارند."],
   ["فرهنگ و رویداد","Burnaby Village Museum معمولاً ورود رایگان در فصل بازدید دارد، به‌جز برخی رویدادها. در صفحه رویدادهای پارسی ونکوور یا سایت برگزارکننده، برنامه رایگان مناسبت‌ها را بررسی کنید."],
   ["مدیریت هزینه","برای رفت‌وآمد چندمرحله‌ای هزینه حمل‌ونقل عمومی، پارکینگ، غذا و بلیت احتمالی را قبل از حرکت محاسبه کنید. رایگان بودن ورود به یک پارک به معنای رایگان بودن همه خدمات آن نیست."]
  ],[free,stanley,shipyards,village,transit]),
  guide("family-kids","بهترین تفریحات خانوادگی و کودکان","انتخاب سرگرمی خانواده به سن کودک، بودجه و شرایط هوا بستگی دارد. ونکوور ترکیبی از آموزش، طبیعت و محیط‌های بازی دارد.",[
   ["فضای باز","پارک Stanley، Queen Elizabeth و Rocky Point گزینه‌هایی برای گردش کوتاه و زمانی در فضای باز هستند. نزدیک آب مراقبت مستمر از کودکان و رعایت علائم ضروری است."],
   ["فعالیت آموزشی","Science World نمایشگاه‌های تعاملی علمی دارد؛ آکواریوم ونکوور تجربه آشنایی با حیات دریایی را فراهم می‌کند. هر دو بلیت و ساعات بازدید خاص دارند."],
   ["برنامه‌های کم‌هزینه","در فصل باز بودن، Burnaby Village Museum را بررسی کنید. Shipyards نیز فضای عمومی و امکانات فصلی دارد. قوانین سنی، رزرو و ظرفیت هر برنامه را جداگانه ببینید."],
   ["پیشنهاد عملی","مدت فعالیت را با سن کودک هماهنگ کنید، زمان غذا و استراحت در نظر بگیرید و در هوای بارانی یک گزینه سرپوشیده جایگزین داشته باشید."]
  ],[science,aquarium,village,rocky,shipyards]),
  guide("rainy-day","روز بارانی در ونکوور کجا برویم؟","هوای بارانی بخش عادی زندگی در ساحل غربی کاناداست؛ با برنامه‌ریزی می‌توان از جاذبه‌های سرپوشیده و گردش کوتاه شهری استفاده کرد.",[
   ["موزه و گالری","Vancouver Art Gallery، Museum of Anthropology و Science World مجموعه‌های متفاوت هنری، فرهنگی و علمی دارند. پیش از رفتن، نمایشگاه‌ها، ساعت، بلیت و امکانات را ببینید."],
   ["بازار و گلخانه","Granville Island Public Market برای گردش کوتاه و خوراک مناسب است. Bloedel Conservatory در Queen Elizabeth Park محیط سرپوشیده برای دیدن گیاهان و پرندگان دارد."],
   ["برنامه سبک","بین دو مقصد نزدیک زمان آزاد بگذارید و با TransLink مسیر را بررسی کنید. اگر قصد پارک جنگلی دارید، در باران سنگین و هشدارهای جوی گزینه سرپوشیده انتخاب کنید."],
   ["قبل از خروج","چتر یا پوشش ضدآب، کفش مناسب و زمان بازگشت را در نظر بگیرید. قیمت و حضور در برنامه‌های ویژه را در صفحه رسمی مقصد کنترل کنید."]
  ],[rain,gallery,moa,science,bloedel,granville]),
  guide("museums-art","موزه‌ها، گالری‌ها و هنر در ونکوور","هنر و تاریخ منطقه را می‌توان در موزه‌های تخصصی، گالری‌ها و مکان‌های تاریخی دنبال کرد.",[
   ["Vancouver Art Gallery","گالری مرکز شهر نمایشگاه‌هایی از هنر کانادایی و بین‌المللی ارائه می‌دهد. تقویم نمایشگاه و شرایط بلیت‌ یا برنامه‌های رایگان ویژه را بررسی کنید."],
   ["Museum of Anthropology","موزه دانشگاه UBC به فرهنگ‌ها، آثار هنری و جوامع مختلف از جمله فرهنگ‌های بومی ساحل شمال‌غربی می‌پردازد. هنگام بازدید به قواعد عکاسی و اطلاعات فرهنگی آثار احترام بگذارید."],
   ["تاریخ محلی و علم","Burnaby Village Museum، سایت تاریخی Fort Langley و Science World هرکدام موضوع متفاوتی دارند. برای علاقه یا سن مخاطب انتخاب کنید."],
   ["نکته برنامه‌ریزی","یک بازدید عمیق بهتر از چند بازدید شتاب‌زده است. زمان نمایشگاه، رزرو، هزینه و شرایط دسترسی را قبل از مراجعه از منبع رسمی ببینید."]
  ],[tourismArts,gallery,moa,village,langley,science]),
  guide("food-markets","بازارگردی و محله‌های مناسب غذا و کافه","به جای تمرکز فقط بر رستوران‌های خاص، در ونکوور می‌توان محله‌های خوراک‌گردی با فرهنگ‌های متنوع را شناخت.",[
   ["Granville Island","بازار عمومی برای محصولات غذایی و خوراک آماده مناسب است. قبل از رفتن ساعت بازار را بررسی کنید و از قیمت‌ها در همان روز اطلاع بگیرید."],
   ["Commercial Drive و Chinatown","Commercial Drive محله‌ای با ریشه‌های ایتالیایی و جامعه متنوع است؛ چایناتاون نیز فرهنگ خوراک و فروشگاه‌های خاص خود را دارد. با قدم‌زدن در هر محله می‌توانید گزینه‌های مختلف را مقایسه کنید."],
   ["ریچموند","برای تجربه خوراک در ریچموند می‌توان محله‌های تجاری و بازارهای فصلی را بررسی کرد. Richmond Night Market برنامه‌ای فصلی است و هزینه ورود و فعال بودن آن باید از برگزارکننده تأیید شود."],
   ["بودجه و انتخاب","منو و قیمت پیش از مالیات و انعام را ببینید؛ برای نیازهای غذایی یا آلرژی مستقیماً از کسب‌وکار سؤال کنید. ساعت و منو ممکن است تغییر کند."]
  ],[granville,["Destination Vancouver — Commercial Drive","https://www.destinationvancouver.com/neighbourhoods/commercial-drive"],["Destination Vancouver — Chinatown","https://www.destinationvancouver.com/neighbourhoods/chinatown"],["Destination Vancouver — Richmond Night Market guide","https://www.destinationvancouver.com/inspirations/food-and-drink/a-guide-to-the-richmond-night-market"]]),
  guide("evening","شب‌گردی و سرگرمی‌های عصرگاهی در مترو ونکوور","برای بیرون رفتن عصر و شب، می‌توانید از گردش ساده کنار آب تا تئاتر، موسیقی و برنامه‌های فرهنگی انتخاب کنید.",[
   ["گردش عصرگاهی","در ساعات باز بودن و مسیرهای روشن و امن، Shipyards، Coal Harbour و محدوده‌های ساحلی یا محله‌های پررفت‌وآمد گزینه‌هایی برای قدم‌زدن و غذا هستند."],
   ["برنامه فرهنگی","برای تئاتر، کنسرت و نمایشگاه‌های عصرگاهی، به تقویم مرکز فرهنگی و صفحه رویدادهای پیش روی پارسی ونکوور مراجعه کنید. پیش از حرکت، ساعت و بلیت را در سایت رسمی برگزارکننده تأیید کنید."],
   ["محله‌های شبانه","Granville Street و سایر محله‌های مرکز شهر برای سرگرمی شبانه شناخته می‌شوند. شرایط سنی ورود و نوع برنامه ممکن است متفاوت باشد."],
   ["بازگشت","ساعت آخرین حرکت اتوبوس یا SkyTrain و گزینه بازگشت را پیشاپیش بررسی کنید. برای رفتن به مکان‌های دورافتاده بعد از تاریکی برنامه جداگانه داشته باشید."]
  ],[["Destination Vancouver — Nightlife","https://www.destinationvancouver.com/inspirations/nightlife"],["Destination Vancouver — Granville Street","https://www.destinationvancouver.com/neighbourhoods/granville-street"],shipyards,transit]),
 ]},
 {title:"برنامه‌ریزی سفر و گردش یک‌روزه",guides:[
  guide("one-day-itinerary","برنامه‌های پیشنهادی گردش نیم‌روزه و یک‌روزه","برای گردش یک‌روزه در مترو ونکوور، مقصدهای نزدیک به هم را انتخاب کنید تا بیشتر وقت را در جاذبه‌ها بگذرانید.",[
   ["برنامه شهری","صبح Coal Harbour و بخشی از Seawall، سپس گردش در مرکز شهر. اگر زمان و انرژی دارید، Gastown را اضافه کنید. برای برنامه‌ای سبک‌تر فقط یک محله کافی است."],
   ["برنامه طبیعت و خانواده","Queen Elizabeth Park و Bloedel Conservatory را ترکیب کنید، یا Deer Lake و Burnaby Village Museum را در روز باز بودن موزه ببینید. هر کدام برنامه مستقل خوبی است."],
   ["برنامه ساحلی","در نورث ونکوور، Shipyards و گردش کوتاه در محله؛ در جنوب، White Rock و پیاده‌راه کنار ساحل یا Crescent Beach را انتخاب کنید. لزومی ندارد مقصدهای دور را در یک روز فشرده کنید."],
   ["رفت‌وآمد","زمان مسیر را بر اساس مبدا و روز سفر بسنجید. برای سفر چند ایستگاهی، DayPass را با کرایه‌های جداگانه مقایسه کنید؛ هزینه‌های ورود به جاذبه‌ها جدا هستند."]
  ],[seawall,queen,village,shipyards,pier,transit]),
  guide("day-trips","سفرهای یک‌روزه از ونکوور؛ بوون آیلند، اسکومیش و مسیر سی‌تو‌اسکای","اگر می‌خواهید از مترو ونکوور به طبیعت اطراف بروید، Bowen Island در منطقه مترو و Squamish در خارج آن، نمونه‌های سفر کوتاه هستند.",[
   ["Bowen Island","از Horseshoe Bay با مسیر کشتی BC Ferries به جزیره بروید. زمان حرکت و ظرفیت را پیش از خروج بررسی کنید؛ برنامه بازگشت را به آخرین سرویس موکول نکنید."],
   ["Sea to Sky Highway و Squamish","مسیر شمالی از کنار Howe Sound عبور می‌کند. فقط در محل‌های رسمی توقف کنید. در اسکومیش جاذبه‌هایی مانند Sea to Sky Gondola و مسیرهای طبیعت وجود دارند؛ فعالیت و قیمت را از مقصد تأیید کنید."],
   ["Porteau Cove","این پارک استانی در امتداد مسیر Sea to Sky قرار دارد. برای توقف و تماشای آب، ساعات دسترسی، ظرفیت و شرایط پارک را بررسی کنید؛ کمپینگ نیازمند بررسی جداگانه است."],
   ["قبل از سفر","وضعیت جاده، هوا، تجهیزات زمستانی موردنیاز و سرویس کشتی را بررسی کنید. در شرایط نامناسب، مقصد نزدیک‌تر و امن‌تر انتخاب کنید."]
  ],[["BC Ferries — Horseshoe Bay to Bowen Island","https://www.bcferries.com/current-conditions/HSB-BOW"],["Tourism Squamish — Sea to Sky Highway","https://www.exploresquamish.com/things-to-do/activities-adventures/sea-to-sky-highway/"],["Tourism Squamish — Sea to Sky Gondola","https://www.exploresquamish.com/things-to-do/activities-adventures/sea-to-sky-gondola/"],porteau]),
  guide("camping-picnic","پیک‌نیک، کمپینگ و طبیعت‌گردی اطراف مترو ونکوور","برای تفریح در طبیعت، انتخاب محل پیک‌نیک شهری با کمپینگ شبانه در پارک استانی متفاوت است؛ مقررات هر محل را جداگانه بررسی کنید.",[
   ["پیک‌نیک کوتاه","فضاهای عمومی پارک‌های شهری مانند Deer Lake یا ساحل‌های ونکوور می‌توانند برای نشستن و استراحت مناسب باشند. مقررات باربیکیو، آتش و رزرو مکان را از مدیریت پارک بپرسید."],
   ["کمپینگ","Golden Ears و Porteau Cove نمونه‌هایی از پارک‌های استانی دارای امکانات کمپینگ هستند. رزرو محل مشخص، زمان ورود، محدوده کمپ و ظرفیت را از BC Parks کنترل کنید."],
   ["ایمنی و حفاظت","شرایط آتش‌سوزی، هشدارهای پارک و مقررات آتش را پیش از سفر بررسی کنید. غذا و زباله را مطابق مقررات نگه دارید تا حیات‌وحش جذب نشود؛ محیط طبیعی را پاکیزه ترک کنید."],
   ["آماده‌سازی","برای شرایط فصل، آب، پوشش، وسایل روشنایی و نقشه آماده کنید. اگر رزرو یا دسترسی تأیید نشده، برای اقامت شبانه در محل غیرمجاز برنامه‌ریزی نکنید."]
  ],[deerLake,beaches,camp,golden,porteau]),
  guide("getting-around","ونکوورگردی با حمل‌ونقل عمومی؛ اسکای‌ترین، سی‌باس و اتوبوس","گردش بدون خودرو در بسیاری از نقاط ونکوور و شهرهای اطراف با شبکه TransLink امکان‌پذیر است، ولی بعضی پارک‌های دورتر نیازمند برنامه‌ریزی اضافه‌اند.",[
   ["روش پرداخت","Compass Card، بلیت و DayPass گزینه‌هایی برای سفرند. قواعد منطقه‌بندی، انتقال و مدت اعتبار را از منبع رسمی بررسی کنید و برای تعداد سفرهای روزانه انتخاب کنید."],
   ["مسیرهای کاربردی","برای مرکز شهر و بسیاری از مقصدهای شرقی از SkyTrain و اتوبوس استفاده کنید. SeaBus مرکز شهر را به ساحل نورث ونکوور متصل می‌کند."],
   ["دسترسی به جاذبه‌ها","نام دقیق مقصد و زمان مراجعه را در برنامه‌ریز سفر وارد کنید؛ مسیر آخرین ایستگاه تا مقصد، شیب و دسترسی کالسکه یا ویلچر را بررسی کنید."],
   ["نکات آخر","برنامه تعطیلات، تغییر مسیر و آخرین سرویس را بررسی کنید. برای سفرهای خارج از منطقه مانند Squamish، روش حمل‌ونقل و بلیت جداگانه لازم است."]
  ],[transit,seawall,granvilleAccess]),
 ]},
];
export const allVancouverGuides=vancouverGuideGroups.flatMap(g=>g.guides);
export const getVancouverGuide=(path:string)=>allVancouverGuides.find(g=>g.articlePath===path);
export const showVancouverGuides=(s:BrowseState)=>s.city==="vancouver"&&(s.topic==="all"||s.topic==="news")&&!s.day&&!s.q&&s.page===1;
