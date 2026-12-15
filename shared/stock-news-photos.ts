// Manually verified Commons photographs, 2026-12-15. Each downloaded JPEG was
// checked for a successful response and image bytes; source, author and licence
// accompany the locally hosted image. Never represent an archive photo as
// documentary evidence of the story.
import type {Article, ImageAsset} from "./schema";
export const stockNewsPhotos = {
  "pool": {
    "url": "https://parsivancouver.com/photos/news-stock/pool.jpg",
    "alt": "نمای آرشیوی استخر سرپوشیده؛ نه استخر موضوع خبر",
    "creator": "Cis gz",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:CIS_Indoor_Swimming_Pool.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "rescue": {
    "url": "https://parsivancouver.com/photos/news-stock/rescue.jpg",
    "alt": "قایق امداد گارد ساحلی کانادا در آب‌های ویکتوریا (۲۰۲۴)؛ عکس آرشیوی",
    "creator": "Gordon Leggett",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:2024-12-18_01_CCGS_CAPE_SUTIL_-_IMO_4519944_off_Ogden_Point_BC_CAN.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "housingToronto": {
    "url": "https://parsivancouver.com/photos/news-stock/housingToronto.jpg",
    "alt": "ساختمان مسکونی در تورنتو (۲۰۱۸)؛ نه پروژه مسکونی خبر",
    "creator": "Jason Zhang",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:195_Bonis_Avenue_apartment_building.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "housingBC": {
    "url": "https://parsivancouver.com/photos/news-stock/housingBC.jpg",
    "alt": "ساختمان مسکونی در ونکوور (۲۰۲۵)؛ نه پروژه خبر",
    "creator": "Canadian2006",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:1460_Nelson_St_Vancouver_a.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "construction": {
    "url": "https://parsivancouver.com/photos/news-stock/construction.jpg",
    "alt": "جرثقیل کارگاه ساخت‌وساز در ویکتوریا (۲۰۱۸)؛ نه محل پروژه خبر",
    "creator": "Michal Klajban",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_crane_at_construction_site_at_Superior_St,_Victoria,_British_Columbia.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "weather": {
    "url": "https://parsivancouver.com/photos/news-stock/weather.jpg",
    "alt": "خیابان برفی ادمونتون؛ عکس آرشیوی، نه وضعیت کنونی آب‌وهوا",
    "creator": "Joli Rumi",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_snow_covered_street_in_Edmonton_city_during_winter,_Canada.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "labour": {
    "url": "https://parsivancouver.com/photos/news-stock/labour.jpg",
    "alt": "کارگران در یک کارگاه ساختمانی؛ تصویر موضوعی و نه افراد حاضر در خبر",
    "creator": "Pauloleong2002",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Workers_at_building_under_construction.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "cinema": {
    "url": "https://parsivancouver.com/photos/news-stock/cinema.jpg",
    "alt": "دوربین فیلم‌برداری سینمایی؛ عکس موضوعی و نه تصویر فیلم خبر",
    "creator": "Bubba73 (Jud McCranie)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panavision_movie_camera.JPG",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "cinema2": {
    "url": "https://parsivancouver.com/photos/news-stock/cinema2.jpg",
    "alt": "دستگاه نمایش فیلم؛ عکس موضوعی و نه فیلم خبر",
    "creator": "P.J.L Laurens",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Movie_projector.JPG",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "navy": {
    "url": "https://parsivancouver.com/photos/news-stock/navy.jpg",
    "alt": "ناو رجاینا هنگام ورود به پرل هاربر در ژوئن ۲۰۲۶؛ عکس آرشیوی، نه تصویر رویداد جاری",
    "creator": "U.S. Navy photo by Mass Communication Specialist 2nd Class Analice Baker",
    "licence": "Public domain",
    "licenceUrl": "https://commons.wikimedia.org/wiki/File:260623-N-DP708-1001_Royal_Canadian_Navy_HMCS_Regina_(FFH_334)_arrives_at_Pearl_Harbor-Hickam_for_RIMPAC_2026.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:260623-N-DP708-1001_Royal_Canadian_Navy_HMCS_Regina_(FFH_334)_arrives_at_Pearl_Harbor-Hickam_for_RIMPAC_2026.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "farm": {
    "url": "https://parsivancouver.com/photos/news-stock/farm.jpg",
    "alt": "کشت سبزیجات در گلخانه؛ عکس موضوعی و نه محل طرح خبر",
    "creator": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vegetable_planting_in_a_greenhouse_during_cool_weather_in_a_rural_area_of_the_countryside.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "prison": {
    "url": "https://parsivancouver.com/photos/news-stock/prison.jpg",
    "alt": "نمای بنای تاریخی زندان در مونترال؛ نه زندان یا شخص موضوع خبر",
    "creator": "Chicoutimi",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Piedducourant.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "port": {
    "url": "https://parsivancouver.com/photos/news-stock/port.jpg",
    "alt": "بندر صیادی در نوا اسکوشیا (۲۰۱۸)؛ عکس موضوعی، نه بندر خبر",
    "creator": "Mykola Swarnyk",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Peggy%27s_Cove_Village_Nova_Scotia.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "forest": {
    "url": "https://parsivancouver.com/photos/news-stock/forest.jpg",
    "alt": "جنگل نزدیک تامپسون منیتوبا (۲۰۱۶)؛ تصویر آرشیوی، نه محل دقیق خبر",
    "creator": "TheTrueNorthStrongAndFree1",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Boreal_Forest.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "river": {
    "url": "https://parsivancouver.com/photos/news-stock/river.jpg",
    "alt": "جنگل کنار رودخانه بروکن‌هد در منیتوبا (۲۰۱۶)؛ نه محل دقیق خبر",
    "creator": "Felspar13",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:River-bottom_forest_Brokenhead_River_MB_5_June_2016.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "plane": {
    "url": "https://parsivancouver.com/photos/news-stock/plane.jpg",
    "alt": "هواپیما در آشیانه؛ عکس موضوعی و نه شرکت یا سرمایه‌گذاری خبر",
    "creator": "Digitura",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Plane_in_hangar.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "factory": {
    "url": "https://parsivancouver.com/photos/news-stock/factory.jpg",
    "alt": "تجهیزات خط تولید صنعتی (۲۰۲۶)؛ عکس موضوعی، نه کارخانه خبر",
    "creator": "Shixart1985",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mechanical_equipment_works_on_a_production_line_in_a_factory.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "dairy": {
    "url": "https://parsivancouver.com/photos/news-stock/dairy.jpg",
    "alt": "نمای آرشیوی کارخانه فرآوری لبنیات در نیوزیلند (۲۰۲۲)؛ نه کارخانه خبر",
    "creator": "GeoEvan (www.polgeonow.com)",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Westland_Milk_Products_dairy_processing_plant.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "government": {
    "url": "https://parsivancouver.com/photos/news-stock/government.jpg",
    "alt": "ساختمان پارلمان کانادا (۲۰۲۵)؛ تصویر آرشیوی، نه محل جلسه یا اعلامیه خبر",
    "creator": "Salwa Farwaneh",
    "licence": "CC0",
    "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Parliament_Hill_Ottawa_Ontario_Canada.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "richmond": {
    "url": "https://parsivancouver.com/photos/news-stock/richmond.jpg",
    "alt": "نمای آرشیوی ریچموند (۲۰۲۶)؛ نه محل پروژه خبر",
    "creator": "Quintin Soloviev",
    "licence": "CC BY 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Richmond,_British_Columbia.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "dental": {
    "url": "https://parsivancouver.com/photos/news-stock/dental.jpg",
    "alt": "صندلی دندان‌پزشکی؛ عکس موضوعی، نه مرکز موضوع خبر",
    "creator": "IrfanDP",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dental_chair_in_a_dentist_clinic.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "bridge": {
    "url": "https://parsivancouver.com/photos/news-stock/bridge.jpg",
    "alt": "پل شماره ۲ ریچموند؛ عکس آرشیوی و نه پل موضوع خبر",
    "creator": "Arnold C (User:Buchanan-Hermit)",
    "licence": "Attribution",
    "licenceUrl": "https://commons.wikimedia.org/wiki/File:No-2-road-bridge.jpg",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:No-2-road-bridge.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "energy": {
    "url": "https://parsivancouver.com/photos/news-stock/energy.jpg",
    "alt": "خط انتقال برق؛ عکس موضوعی، نه محل پروژه خبر",
    "creator": "Wikpedia account100",
    "licence": "CC BY-SA 4.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Electricity_Powerline.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "court": {
    "url": "https://parsivancouver.com/photos/news-stock/court.jpg",
    "alt": "ساختمان دیوان عالی کانادا (۲۰۱۰)؛ عکس موضوعی و نه محل پرونده خبر",
    "creator": "D. Gordon E. Robertson",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Supreme_Court_of_Canada,_Ottawa.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "health": {
    "url": "https://parsivancouver.com/photos/news-stock/health.jpg",
    "alt": "مرکز خدمات درمانی سوری (۲۰۱۲)؛ تصویر آرشیوی و نه افراد یا مرکز موضوع خبر",
    "creator": "Leoboudv",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jim_Pattison_Outpatient_Care_%26_Surgery_Centre_2012.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "water": {
    "url": "https://parsivancouver.com/photos/news-stock/water.jpg",
    "alt": "تأسیسات تصفیه آب ساسکاتون (۲۰۰۸)؛ عکس موضوعی و نه محل پروژه خبر",
    "creator": "SriMesh",
    "licence": "CC BY-SA 3.0",
    "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:WaterTreatmentPlant.jpg",
    "related": true,
    "changes": "نسخه موضوعی یا آرشیوی در اندازه نمایشی؛ برش قاب، بدون تغییر محتوای عکس"
  },
  "vancouver": {
    "url": "https://parsivancouver.com/photos/vancouver.jpg",
    "alt": "نمای آرشیوی کول هاربر ونکوور (۲۰۰۴)؛ نه محل دقیق خبر",
    "creator": "Andrew Raun",
    "licence": "CC BY 2.0",
    "licenceUrl": "https://creativecommons.org/licenses/by/2.0/",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Coal_harbour_vancouver.jpg",
    "related": true,
    "changes": "نسخه آرشیوی؛ برش نمایشی متناسب با قاب"
  }
} satisfies Record<string,ImageAsset>;

type StockKey = keyof typeof stockNewsPhotos;
export const stockNewsPhotoUrls = new Set(Object.values(stockNewsPhotos).map(photo=>photo.url));
// Editorially chosen matches for stories that had no generated image on Dec 15.
// Specific archive subjects take precedence over general topical matches.
const reviewedStoryPhotos: Record<string,StockKey> = {
 "2026-12-15-2724dca72cdb03958a":"pool",
 "2026-12-15-414c3c0c6ab4630651":"rescue",
 "2026-12-15-450518bcd7a1a68917":"housingToronto",
 "2026-12-15-4e241bbb2caf852aa1":"construction",
 "2026-12-15-66f815936331d29923":"weather",
 "2026-12-15-6d5ee36519acf7cbb1":"labour",
 "2026-12-15-759d9b0c40612b936f":"cinema2",
 "2026-12-15-7a5550f4d72dd8875a":"navy",
 "2026-12-15-7bd70f052b70af48cf":"farm",
 "2026-12-15-84cf7d2f1578580a9d":"prison",
 "2026-12-15-8a6dfd50f0d74b14ce":"housingBC",
 "2026-12-15-8c2d182c36cd450558":"port",
 "2026-12-15-99d05424ef586027a7":"navy",
 "2026-12-15-9b57e9497f8c47867c":"housingToronto",
 "2026-12-15-b0a5be6b21f4d14868":"cinema",
 "2026-12-15-b24b99193a9c1889b8":"river",
 "2026-12-15-b6196679b49b4dd7fb":"plane",
 "2026-12-15-bec0f92f7655f3bd19":"dairy",
 "2026-12-15-c751ff938b4124d91b":"construction",
 "2026-12-15-c8b0e991c438ce26ba":"government",
 "2026-12-15-ca0f27a74cd9fa33cd":"richmond",
 "2026-12-15-dd27a02cac001b67d3":"port",
 "2026-12-15-e2e9a92fb75c207583":"government",
 "2026-12-15-eb38f4d5569bd0754c":"cinema2",
 "2026-12-15-efa09df7e6c38ef2b9":"dental",
 "2026-12-15-f5b3da58a55e947306":"bridge",
 "2026-12-15-fb16b3512a2ddde528":"construction",
};
const normalize=(s:string)=>s.replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/‌/g," ");
const subjectRules: [RegExp,StockKey][] = [
 [/دندان|dental/i,"dental"],
 [/استخر|شنا|swimming pool/i,"pool"],
 [/گارد ساحلی|امداد دریایی|coast guard/i,"rescue"],
 [/کشتی سازی|ناو |نیروی دریایی|navy|shipbuilding/i,"navy"],
 [/بندر|شیلات|صیاد|fisher|harbou?r/i,"port"],
 [/هواپیما|هوافضا|فرودگاه|aviation|aerospace/i,"plane"],
 [/فیلم|سینما|مستند|cinema|film/i,"cinema"],
 [/زندان|زندانی|بازداشتگاه|correctional|prison/i,"prison"],
 [/دعاوی|دادگاه|محکمه|قضایی|court/i,"court"],
 [/سیل ریور|حوضه آبریز|watershed/i,"river"],
 [/محیط زیست|جنگل|حفاظت از طبیعت|boreal|forest/i,"forest"],
 [/هواشناسی|برف|یخبندان|طوفان|weather|snow/i,"weather"],
 [/پل |پل‌ها|bridge/i,"bridge"],
 [/تصفیه آب|آب رسانی|زیرساخت آب|water treatment/i,"water"],
 [/انرژی|شبکه برق|انتقال برق|electricity|energy/i,"energy"],
 [/لبنیات|میلک فود|dairy/i,"dairy"],
 [/کشاورزی|گلخانه|agriculture|farming/i,"farm"],
 [/فرآوری|فراوری|کارخانه|تولید صنعتی|processing|manufactur/i,"factory"],
 [/مسکن|اجاره|آپارتمان|خانه ارزان|housing|rental/i,"housingToronto"],
 [/سلامت|بهداشت|پزشک|بیمارستان|درمان|health|hospital/i,"health"],
 [/نیروی کار|آموزش شغلی|ایمنی شغلی|کارگر|اشتغال|labou?r|employment/i,"labour"],
 [/زیرساخت|ساخت و ساز|ساخت وساز|عمران|infrastructure|construction/i,"construction"],
 [/موسیقی|فرهنگ|تئاتر|هنر|culture|theatre/i,"cinema2"],
 [/اقتصاد|سرمایه گذاری|صنعت|کسب وکار|economy|investment/i,"factory"],
];
export function stockNewsPhoto(article: Pick<Article,"id"|"headline"|"intro"|"category"|"section">): ImageAsset {
 const chosen=reviewedStoryPhotos[article.id];
 if(chosen)return stockNewsPhotos[chosen];
 // Prefer the headline, then editorial category and introduction; avoid generic
 // categories overriding the specific subject of the article.
 for(const field of [article.headline,article.category,article.intro]){
  const match=subjectRules.find(([pattern])=>pattern.test(normalize(field)));
  if(match){
   let key=match[1];
   if(key==="housingToronto"&&article.section==="vancouver")key="housingBC";
   return stockNewsPhotos[key];
  }
 }
 return stockNewsPhotos[article.section==="vancouver"?"vancouver":"government"];
}
