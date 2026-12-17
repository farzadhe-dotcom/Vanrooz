import {torontoBusinessCategories,type TorontoBusiness,type TorontoBusinessCategory} from "./toronto-businesses";
import type {ServiceCity} from "./city-services-navigation";

export const regionalBusinessesReviewedOn="2026-12-17";
type Options=readonly (readonly [string,string])[];
type Directory={region:string;cities:Options;categories:Options;businesses:TorontoBusiness[]};
const labels:Record<string,string>={Montreal:"مونترال",Laval:"لاوال",Westmount:"وست‌مونت",Dorval:"دوروال","Dollard-des-Ormeaux":"دولار دزورمو",Calgary:"کلگری",Edmonton:"ادمونتون",Ottawa:"اتاوا",Nepean:"نیپین",Kanata:"کاناتا",Vanier:"وانیه",Winnipeg:"وینیپگ",Halifax:"هلیفکس",Bedford:"بدفورد",Hamilton:"همیلتون",Burlington:"برلینگتون",Grimsby:"گریمزبی",Quebec:"کبک سیتی",Kitchener:"کیچنر",Waterloo:"واترلو",London:"لندن",Victoria:"ویکتوریا",Saanich:"سانیچ",Saskatoon:"ساسکاتون",Regina:"رجاینا",Windsor:"ویندزور",Kelowna:"کلونا"};
const descriptions:Record<TorontoBusinessCategory,string>={food:"غذاهای ایرانی یا منوی مرتبط با آشپزی ایرانی",groceries:"خواربار و محصولات غذایی ایرانی یا خاورمیانه‌ای",bakery:"نان و شیرینی",health:"خدمات سلامت؛ درباره امکان دریافت خدمات به فارسی و مجوز حرفه‌ای سؤال کنید.",beauty:"خدمات زیبایی؛ زبان خدمات را هنگام رزرو بررسی کنید.",finance:"خدمات مالی و حسابداری؛ زبان و صلاحیت حرفه‌ای را بررسی کنید.",realestate:"خدمات املاک؛ زبان فارسی و اعتبار مجوز را مستقیماً بررسی کنید.",legal:"خدمات حقوقی یا مهاجرت؛ قبل از مشاوره زبان و اعتبار مجوز را بررسی کنید.",travel:"خدمات مسافرتی",auto:"خدمات خودرو",education:"خدمات آموزشی و هنری",retail:"فروشگاه و محصولات فرهنگی",construction:"خدمات بازسازی و ساخت‌وساز"};
// Each row is based on a public listing, business site or professional profile.
// No ownership or licensing claims are inferred from personal names.
function build(region:string,province:string,rows:string):Directory{
 const businesses=rows.trim().split("\n").map(row=>{
  const [key,name,persianName,city,address,url,description]=row.split("|");
  const category=key as TorontoBusinessCategory;
  const area=address?address+", "+city:city;
  return {category,name,persianName,cities:[city],area,description:description||descriptions[category],url:url||"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(name+" "+area+" "+province+" Canada").replace(/'/g,"%27"),sourceLabel:url?"وب‌سایت یا پروفایل عمومی":"نقشه و اطلاعات عمومی",kind:torontoBusinessCategories.find(([id])=>id===category)![1]};
 });
 const cities=[...new Set(businesses.flatMap(b=>b.cities))].map(c=>[c,labels[c]||c] as const);
 return {region,businesses,cities,categories:torontoBusinessCategories.filter(([k])=>businesses.some(b=>b.category===k))};
}
export const regionalBusinessDirectories:Partial<Record<ServiceCity,Directory>>={
 montreal:build("مونترال و اطراف","QC",`
groceries|Marché Shahran|مارشه شهران|Montreal|6010 Sherbrooke St W|https://marcheshahran.com/
groceries|Supermarché Akhavan|سوپر اخوان|Montreal||https://akhavanfood.com/
groceries|Marché Saluk|مارشه سالوک|Montreal|4824 Côte-des-Neiges|https://www.eyeranian.app/business/marche-saluk-montreal-qc
groceries|Marché Bazaar|مارشه بازار|Westmount|4051 Sainte-Catherine W
groceries|Épicerie Du Bazaar|خواربار بازار|Montreal|1905 Sainte-Catherine W
groceries|Lishaam Market|فروشگاه لیشام|Dollard-des-Ormeaux||https://lishaam.ca/pages/persian-grocery-montreal
bakery|Gandom Bakery|نانوایی گندم|Montreal
bakery|Narguesse Bakery|شیرینی نرگس|Montreal
food|Maison Inja|خانه اینجا|Montreal|1458 Sherbrooke W
food|Maman Sady|مامان سادی|Montreal|1800 Ave de l'Église|https://mamansady.com/en/
food|Parfums de Perse|عطر پارس|Montreal|48 Rue McGill
food|Bonab Kabob|کباب بناب|Montreal||https://bonabkabob.com/
food|BOUS|بوس|Montreal||https://bous.ca/
food|Shali|شالی|Montreal||https://shaliresto.ca/
food|Ispahan Restaurant|رستوران اصفهان|Montreal|1777 Rue Centre|https://eyeranian.app/business/ispahan-restaurant-montreal-qc
food|Byblos Le Petit Café|کافه بیبلوس|Montreal||https://helicon-koala-35cc.squarespace.com/home-1
food|Cafe Restaurant Nab|کافه رستوران ناب|Montreal
food|Khorasan Kabab|کباب خراسان|Montreal
food|Restaurant Behesht|رستوران بهشت|Montreal
food|Caspienne|کاسپین|Montreal
food|Quartier-Perse|کوارتیر پرس|Montreal
food|Shamdooni|شمعدونی|Montreal
food|Mazzeh|مزه|Montreal
legal|Riahi Legal|ریاحی لیگل|Montreal||https://www.riahilegal.com/
legal|Soheyl M Ahmadi|سهیل احمدی|Montreal||https://www.iranianlawyer.org/lawyers/soheyl-m-ahmadi/
legal|Farshad Sadafi|فرشاد صدفی|Montreal||https://www.iranianlawyer.org/lawyers/farshad-sadafi/
legal|Shahrooz Seyed Mahmoudian|شهروز سید محمودیان|Montreal||https://www.iranianlawyer.com/lawyer/shahrooz-seyed-mahmoudian
legal|Golmehr Attaran|گلمهر عطاران|Montreal||https://www.iranianlawyer.com/lawyer/golmehr-attaran
legal|Negar Torabi|نگار ترابی|Montreal||https://www.iranianlawyer.org/lawyers/negar-torabi/
realestate|Taymaz Ansari|تایماز انصاری|Montreal||https://www.iranianagent.com/agent/taymaz-ansari
realestate|Kambiz Sobhi Afshar|کامبیز صبحی افشار|Montreal||https://www.iranianagent.com/agent/kambiz-sobhi-afshar
realestate|Shahin Sajadi|شاهین سجادی|Montreal||https://www.iranianagent.com/agent/shahin-sajadi
realestate|Shima Shirkhodaei|شیما شیرخدایی|Montreal||https://www.iranianagent.com/agent/shima-shirkhodaei
health|Centre Dentaire Birca|مرکز دندان‌پزشکی بیرکا|Laval||https://centredentairebirca.com/en/contact/
health|Centre Dentaire Jardins Dorval|مرکز دندان‌پزشکی ژاردن|Dorval||https://www.centredentairedorval.com/site/patients
health|Clinique Dentaire La Cité|کلینیک دندان‌پزشکی لا سیته|Montreal||https://www.cliniquedentairelacite.com/en/
health|Centre Dentaire Cristal|مرکز دندان‌پزشکی کریستال|Montreal||https://centredentairecristal.com/en/
health|Shahrouz Rezania – Clinique Arya|دکتر شهروز رضانیـا – آریا|Montreal||https://www.iraniandentist.org/dentist/shahrouz-rezania
health|Dr Yasaman Esfahani|دکتر یاسمن اصفهانی|Montreal||https://www.hellodent.com/site/dentist-profile/dr-yasaman-esfahani
auto|Shemiran Auto|شمیران اتو|Montreal
travel|Soltan Travel|سلطان تراول|Montreal
beauty|Madame Pomme Beauté|مادام پام|Montreal
finance|Behnam Omrani – AssurUni|بهنام عمرانی – بیمه|Montreal
finance|Behrooz Babakhani – Dominion Lending|بهروز باباخانی – وام مسکن|Montreal
`),
 calgary:build("کلگری","AB",`
groceries|Tajrish Market & Bistro|فروشگاه تجریش|Calgary|3141 5 Ave NE|https://rishe.app/%40tajrish_market
groceries|Arya Bakery & Market|نانوایی و فروشگاه آریا|Calgary|5608 1 St SE #8
groceries|Tehran Grocery|خواربار تهران|Calgary|2120 Kensington Rd NW
groceries|Caspian Bakery & Supermarket|سوپر و نانوایی کاسپین|Calgary|3404 3 Ave NW
groceries|PANAH Bakery & Halal Meat|نان و گوشت پناه|Calgary|3770 Westwinds Dr NE #318
groceries|Shaheen Grocery|خواربار شاهین|Calgary|4655 54 Ave NE #105|https://shaheengrocery.ca/home/
groceries|Atlas Specialty Supermarket|سوپرمارکت اطلس|Calgary|1000 9 Ave SW|https://www.eyeranian.app/business/atlas-specialty-supermarket-persian-cuisine-calgary-ab
food|House of Kabob|خانه کباب|Calgary|1115 Edmonton Trail NE|https://houseofkabob.ca/
food|Toranj Persian Restaurant|رستوران ترنج|Calgary|7337 Sierra Morena Blvd SW #2
food|Persian Plate|پرشین پلیت|Calgary|Sage Hill|https://www.persianplate.com/contact
food|Pardis Persian Cuisine|رستوران پردیس|Calgary
food|Shiraz Persian Cuisine|غذای ایرانی شیراز|Calgary
health|Apollo Dental|دندان‌پزشکی آپولو|Calgary||https://apollodental.com/iranian-dentist-calgary/
health|Christie Crossing Dental|دندان‌پزشکی کریستی|Calgary|40 Christie Park View SW #2100|https://christiecrossingdental.com/meet-our-team/
health|Nova Dental Care|دندان‌پزشکی نوا|Calgary|220-4620 Bow Trail SW|https://www.novadentalcare.ca/team/dr-jasmine-jashni/
health|Dental Land Family Dentistry|دندان‌پزشکی دنتال لند|Calgary||https://thedentalland.com/dentist/dr-shahrbanoo-sherry-majidi/
health|Sedona Dental|دندان‌پزشکی سدونا|Calgary||https://sedonadental.ca/doctor/dr-solmaz-farahvash/
legal|Arad Legal|آراد لیگل|Calgary||https://aradlegal.ca/
legal|Agahi Law|دفتر حقوقی آگاهی|Calgary||https://agahilaw.com/persian-lawyer-calgary.html
legal|Mani Peydayesh|مانی پیدایش|Calgary||https://www.oplawyers.ca/mani-peydayesh/
legal|Hasti Pourriahi – Field Law|هستی پوریاحی|Calgary||https://www.fieldlaw.com/bio/Hasti-Pourriahi
realestate|Mehrdad Bagheri|مهرداد باقری|Calgary||https://company.cirrealty.ca/Realtor/Mehrdad_Bagheri
realestate|Cam Naghshineh|کم نقشینه|Calgary||https://www.realtor.ca/agent/2105138/cam-naghshineh-5211-4th-street-ne-calgary-alberta-t2k6j5
realestate|Ray Keshvari|ری کشوری|Calgary||https://www.realtor.ca/agent/1502868/ray-keshvari-202-5403-crowchild-trail-nw-calgary-alberta-t3b4z1
realestate|Amir Akbari|امیر اکبری|Calgary||https://www2.cirrealty.ca/Realtor/Amir_Akbari
retail|Boft Fine Rugs|فرش بافت|Calgary||https://boftfinerugs.com/about/|فرش و قالی
retail|Caspian Rugs|فرش کاسپین|Calgary||https://caspianrugs.wixsite.com/caspianrugs|فرش
retail|Nafiss Persian Rugs|فرش نفیس|Calgary
auto|Nazari Auto Repair|تعمیرگاه نظری|Calgary
travel|Persica Tours|پرسیکا تورز|Calgary
education|Calgary Farsi School|مدرسه فارسی کلگری|Calgary
education|KOOCHAK Farsi School|مدرسه فارسی کوچک|Calgary
`),
 edmonton:build("ادمونتون","AB",`
food|Rasht Cafe|کافه رشت|Edmonton|10321 124 St|https://www.caferasht.ca/
food|Taste of Persia|طعم پرشیا|Edmonton|17620 100 Ave NW
food|POM Grand|پام گرند|Edmonton|10812 Whyte Ave NW
food|Caspian Kebabs|کباب کاسپین|Edmonton|10380 78 Ave NW
groceries|Shaheen Grocery & Bakery|سوپر و نانوایی شاهین|Edmonton|2830 Calgary Trail NW|https://shaheengrocery.ca/home/
groceries|BABA Halal Grocery & Bakery|خواربار و نانوایی بابا|Edmonton|9848 63 Ave NW|https://www.eyeranian.app/business/baba-halal-grocery-bakery-edmonton-ab
groceries|Mini Super Pars|مینی سوپر پارس|Edmonton
bakery|King of Dates Sweets & Bakery|شیرینی و نان کینگ آو دیتس|Edmonton
bakery|Persian Empire Pastry|شیرینی پرشین امپایر|Edmonton||https://www.persianempirepastry.com/
beauty|Meshki Salons|سالن مشکی|Edmonton|Windermere|https://www.meshkisalons.ca/
beauty|CH Salon|سالن سی‌اچ|Edmonton|9829 179 Ave NW|https://www.chsalon.ca/about
legal|Barhemat Law|دفتر حقوقی برهمت|Edmonton||https://www.barhematlaw.com/
legal|NextLand Canada|نکست‌لند کانادا|Edmonton||https://niyazmandihaonline.com/listing/nextland-canada-immigration-edmonton/
legal|Moustarah & Company|موسسه حقوقی موستارا|Edmonton||https://www.moustarah.com/
health|D&D Dental Clinic|دندان‌پزشکی دی‌انددی|Edmonton||https://www.dddentalclinic.ca/staff/
health|Dr Naghmeh Farsi|دکتر نغمه فارسی|Edmonton||https://www.albertadentalassociation.ca/dentist/dr-naghmeh-naghmeh-farsi/
health|Dr Elaheh Rahimi|دکتر الهه رحیمی|Edmonton||https://www.albertadentalassociation.ca/dentist/dr-elaheh-rahimi/
realestate|Mike & Saba|مایک و صبا|Edmonton||https://mikeandsaba.ca/
realestate|Nooran – Realty Edmonton|املاک نوران|Edmonton||https://realtyedmonton.ca/farsi.html
realestate|Ahmad Sai|احمد سای|Edmonton||https://findmyagent.ca/agents/ahmad-sai-edmonton
realestate|Soudabeh Mobin|سودابه مبین|Edmonton||https://www.showcase.com/p/soudabeh-mobin/171618241/
food|Lotus House of Kebab & Grocery|خانه کباب و خواربار لوتوس|Edmonton|10015 82 Ave NW|https://lotus-gallery.com/general-information|غذای ایرانی و خواربار
retail|Gorgeous Rugs|فرش گورجس|Edmonton|9850 45 Ave NW|https://www.grugs.ca/about-us/|فرش
`),
 ottawa:build("اتاوا و اطراف","ON",`
food|Tehran Persian Restaurant|رستوران تهران|Ottawa|470 Rideau St|https://cafetehran.ca/
groceries|Persian Bazar|پرشین بازار|Ottawa||https://persianbazaar.ca/en/|پلتفرم معرفی فروشگاه‌ها و سفارش
groceries|Shiraz Food Market|سوپر شیراز|Ottawa|725 Somerset St W
groceries|Arya Food Market|سوپر آریا|Ottawa|508 Gladstone Ave
food|Vasta Bread and Sandwich|نان و ساندویچ واستا|Nepean|1950 Merivale Rd #11
bakery|Ottawa Naan|نان اتاوا|Vanier|64 Beechwood Ave
bakery|Lavender Pastry|شیرینی لوندر|Ottawa||https://www.lavenders.ca/
food|Saffron Kabab|کباب زعفران|Ottawa|1729 Bank St #105|https://eyeranian.app/business/saffron-kabab-ottawa-on
food|Explosion Persian Style|رستوران اکسپلوژن|Ottawa|293 St Laurent Blvd
food|Chelochi Grill|چلوچی|Ottawa|2900 Gibford Dr #8|https://www.chelochigrill.com/
food|Persis Grill|پرسیس گریل|Ottawa
food|Paristal Restaurant|رستوران پاریستال|Ottawa
legal|Achtari Law|دفتر حقوقی اختری|Ottawa||https://www.immigrationcan.com/negar/
legal|Meysami Law|دفتر حقوقی میثمی|Ottawa||https://meysamilaw.ca/about/
legal|Gerami Law|دفتر حقوقی گرامی|Ottawa||https://geramilaw.com/contact.html
legal|Rita Asangarani|ریتا آسنگرانی|Nepean||https://www.ccla-abcc.ca/members/?id=22212442
health|O'Connor Dental – Dr Yasha Amani Andabili|دندان‌پزشکی اوکانر – دکتر یاشا|Ottawa||https://www.oconnordentalhealth.com/site/ottawa-dentists/dr-yasha-amani-andabili
health|Rideau Dental – Dr Solmaz Mohamadkhani|دندان‌پزشکی ریدو – دکتر سولماز|Ottawa|50 Rideau St #204|https://www.rideaudental.ca/site/ottawa-dentists/dr-solmaz-mohamadkhani
health|Hazeldean Family Dental Centre|مرکز دندان‌پزشکی هیزلدین|Kanata||https://hazeldeanfamilydentalcentre.com/farsi.html
health|Say Cheese Dentistry|دندان‌پزشکی سی چیز|Ottawa|1596 Walkley Rd|https://www.saycheesedentistry.ca/site/patients
health|BluSky Dental|دندان‌پزشکی بلو اسکای|Ottawa||https://www.bluskydental.ca/multilingual-dentist-ottawa/
health|Capital Dentistry|دندان‌پزشکی کپیتال|Ottawa||https://capitaldentistry.ca/
health|Family Dental Care|مرکز دندان‌پزشکی خانوادگی|Ottawa||https://www.ottawadentist.ca/how-we-can-help/
health|Permasmile|دندان‌پزشکی پرما اسمایل|Ottawa||https://permasmile.ca/meet-the-dentists-1-downtown-ottawa/
realestate|Sam Mostafavi|سام مصطفوی|Ottawa||https://www.realtor.ca/agent/1799626/sam-mostafavi-555-1000-innovation-dr-ottawa-ontario-k2k3e7
realestate|Narges Shahsavarani|نرگس شهسوارانی|Ottawa||https://www.iranianagent.com/agent/narges-shahsavarani
realestate|Farzin Hadisy|فرزین حدیسی|Ottawa||https://rankmyagent.com/farzin-hadisy
`),
 winnipeg:build("وینیپگ","MB",`
groceries|Tehran Market & Cafe|فروشگاه و کافه تهران|Winnipeg|1875 Pembina Hwy #8|https://tehrancafe.ca/|خواربار و غذاهای ایرانی
food|Next Stop Cafe|کافه نکست استاپ|Winnipeg|333 Pembina Hwy|https://eyeranian.app/business/next-stop-cafe-winnipeg-mb
groceries|Golden Products|گلدن پروداکتس|Winnipeg||https://golden-products.ca/about/|تأمین محصولات غذایی ایرانی
legal|FM Law|اف‌ام لا|Winnipeg||https://www.fmlegal.ca/people/
legal|Fridman Law|دفتر حقوقی فریدمن|Winnipeg||https://www.fridman.ca/
realestate|Kourosh Doustshenas|کوروش دوست‌شناس|Winnipeg||https://realexpert.ca/agents.html?ab=99844
realestate|Shervin Shahidian|شروین شهیدیان|Winnipeg||https://www.winnipegregionalrealestatenews.com/realtors/profiles/13725
realestate|Behnam Soltani|بهنام سلطانی|Winnipeg||https://findmyagent.ca/agents/behnam-soltani-winnipeg
health|Toddlers to Teens – Dr Hamideh Alai Towfigh|دندان‌پزشکی کودکان – دکتر حمیده|Winnipeg||https://www.toddlerstoteensdental.ca/site/children-dentist-steinbach-winnipeg-dentists/dr-hamideh-alai-towfigh
health|Greenwoods – Dr Masoud Behzadi|دندان‌پزشکی گرینوودز – دکتر مسعود بهزادی|Winnipeg||https://www.opencare.com/dentists/winnipeg-mb/dr-masoud-behzadi-24631317839d/
health|Vista Place Dental|دندان‌پزشکی ویستا پلیس|Winnipeg||https://vistaplacedental.net/about/meet-the-team/
health|Ariu Dental Centre|مرکز دندان‌پزشکی آریو|Winnipeg|1400 Main St|https://ariudental.com/owner
health|Cor-Dent|کور دنت|Winnipeg||https://www.cor-dent.com/site/patients
health|DenTouch – Maryam Kalvandi|دنتاچ – مریم کلوندی|Winnipeg|257 Osborne St #400|https://dentouch.ca/our-team/
health|Upper Fort Dental – Dr Kian Somarin|دندان‌پزشکی آپر فورت – دکتر کیان|Winnipeg|108-305 Broadway|https://upperfortdental.com/dr-kian-somarin/
health|Cathedral Dental Centre|مرکز دندان‌پزشکی کاتدرال|Winnipeg|206-1750 Main St|https://www.cathedraldentalcentre.ca/about-us
health|Dr Arash Foroughi|دکتر آرش فروغی|Winnipeg||https://www.foroughi.ca/
`),
 halifax:build("هلیفکس و بدفورد","NS",`
food|Shiraz Restaurant|رستوران شیراز|Halifax|1240 Hollis St|https://www.shirazrestaurant.ca/
food|Shandiz|شاندیز|Halifax|2595 Agricola St
food|Tiara Kebabs|کباب تیارا|Bedford|640 Brookline Dr #103
bakery|Tivaasi Iranian Bakery|شیرینی‌فروشی تیواسی|Halifax|1480 Brenton St #66|https://www.tivaasi.ca/
groceries|Saffron Market|فروشگاه زعفران|Bedford|12 Ella Ln #100
food|Kabab Land|کباب لند|Halifax|771 Bedford Hwy #5|https://eyeranian.app/business/kabab-land-restaurant-halifax-ns
food|Tehran Restaurant Bar|رستوران تهران|Halifax|805 Bedford Hwy
health|Clayton Park Dental – Dr Ali Eskandari|دندان‌پزشکی کلیتون پارک – دکتر علی اسکندری|Halifax||https://www.claytonparkdental.com/site/halifax-dentists/dr-ali-eskandari
retail|Tabrizi Rugs|فرش تبریزی|Halifax|1180 Bedford Hwy|https://tabrizi.com/ca/showroom|فرش و قالی
finance|Golden Touch Accounting|حسابداری گلدن تاچ|Halifax||https://goldentouchgroup.ca/
beauty|Nour's Hair Lounge|سالن موی نور|Halifax|1326 Lower Water St #116|https://nourshairlounge.com/about/
legal|Atosa Asadi – Cox & Palmer|آتوسا اسدی|Halifax||https://coxandpalmerlaw.com/people/atosa-asadi/
realestate|Amanée Mousavi|امانه موسوی|Halifax||https://www.royallepage.ca/en/investorsedge/agent/nova-scotia/halifax/amanee-mousavi/49499/
realestate|Nousha Saberi|نوشا صابری|Halifax||https://findmyagent.ca/agents/nousha-saberi-halifax
realestate|Mehrdad Samadzadeh|مهرداد صمدزاده|Halifax||https://findmyagent.ca/agents/mehrdad-samadzadeh-halifax
realestate|Zohra Hashemi|زهرا هاشمی|Halifax||https://findmyagent.ca/agents/zohra-hashemi-halifax
`),
 hamilton:build("همیلتون و اطراف","ON",`
food|Nannaa Persian Eatery|رستوران نانا|Hamilton|1010 King St W|https://www.nannaaeatery.com/contact
food|D60|رستوران دی ۶۰|Hamilton|144 Barton St E
groceries|Avesta Market|فروشگاه اوستا|Burlington|1401 Plains Rd E #5
food|Rayhoon Persian Eatery|ریحون|Burlington|420 Pearl St|https://www.opentable.ca/r/rayhoon-persian-eatery
food|Parsa Takeout & Grocery|تهیه غذا و خواربار پارسا|Hamilton|669 Fennell Ave E|https://muslimlink.ca/directory/hamilton/food/restaurants-catering/4612-parsa-takeout-food-grocery?city=hamilton
finance|Ghazanfar Professional Services|خدمات مالی غضنفر|Hamilton||https://ghazanfarprofessionalservices.ca/
health|Gulati Family Dentistry|دندان‌پزشکی گولاتی|Hamilton||https://www.gulatifamilydentistry.com/contact-us
health|Spinel Dental|دندان‌پزشکی اسپینل|Hamilton||https://www.spinel.dental/about
health|Palermo Orthodontics – Dr Pourang Rahimi|ارتودنسی پالرمو – دکتر پورنگ رحیمی|Hamilton||https://palermo-ortho.com/about-palermo/dr-pourang-rahimi/
health|Westdale Dental|دندان‌پزشکی وست‌دیل|Hamilton||https://westdaledental.ca/our-office/
legal|Navid Dehghani|نوید دهقانی|Hamilton||https://persiapage.com/listings/navid-dehghani-professional-corporation/
legal|Kormans|دفتر حقوقی کورمنز|Hamilton||https://www.kormans.ca/locations/hamilton
realestate|Hossein Hadian|حسین هادیان|Grimsby||https://nrcrealty.ca/agents/hossein-hadian-realtor/
realestate|Aman Khan|امان خان|Hamilton||https://findmyagent.ca/agents/aman-khan-hamilton
realestate|Matthew Adeh|متیو آده|Hamilton||https://findmyagent.ca/agents/matthew-adeh-hamilton
`),
 "quebec-city":build("کبک سیتی","QC",`
food|Shiraz Restaurant|رستوران شیراز|Quebec|601 Grande Allée E|https://www.voilaquebec.com/en/listing/Shiraz-restaurant/
food|Café Fanoos|کافه فانوس|Quebec|79 Chemin Sainte-Foy|https://www.carrefourdequebec.com/2026/04/le-cafe-fanoos-le-reve-canadien-de-deux-familles-iraniennes/|کافه معرفی‌شده در گزارش محلی درباره دو خانواده ایرانی
groceries|Nili Alimentation|مواد غذایی نیلی|Quebec|76 Rue Saint-Louis|https://voilaquebec.com/en/listing/nili-food/
food|IRANO Pizza et Grillades|ایرانو پیتزا و گریل|Quebec|2900 Chemin Saint-Louis #11|https://restoenligne.com/en/restaurants/menu/irano-pizza-et-grillades
`),
 "kitchener-waterloo":build("کیچنر و واترلو","ON",`
food|Kabob Hut|کباب هات|Waterloo|170 University Ave W|https://kabobhutcanada.com/
food|Kabob Place|کباب پلیس|Waterloo|280 Lester St #108
food|Kabob Shack|کباب شک|Waterloo|150 University Ave W #5B|https://kabobshack.ca/
groceries|Aryana Supermarket|سوپرمارکت آریانا|Kitchener|324 Highland Rd W #4
legal|Wahab Law|دفتر حقوقی وهاب|Kitchener||https://wahablaw.com/who-we-are/khaled-wahab/
legal|Kormans|دفتر حقوقی کورمنز|Kitchener||https://www.kormans.ca/locations/kitchener
realestate|Abdul Basharmal|عبدالبشرمل|Kitchener||https://www.abdulsellshomes.com/
realestate|Laleh Khajavi|لاله خواجوی|Kitchener||https://www.royallepage.ca/en/agent/ontario/kitchener/laleh-khajavi/57874/
realestate|Dennis Mehravar|دنیس مهرآور|Waterloo||https://findmyagent.ca/agents/dennis-mehravar-waterloo
realestate|Omid Shahbaz|امید شهباز|Kitchener||https://findmyagent.ca/agents/omid-shahbaz-kitchener
`),
 london:build("لندن انتاریو","ON",`
food|Kavir Restaurant|رستوران کویر|London|4B-611 Wonderland Rd N|https://kavir.ca/
food|QBOB|کیوباب|London|134 Commissioners Rd W #C|https://qbob.ca/
food|Royal Kebab|رویال کباب|London|10 Hawthorne Rd|https://www.royelkebab.com/
bakery|Taj Bakery|نانوایی تاج|London|1464 Adelaide St N|https://www.londonsalam.ca/listing/taj-bakery/
groceries|Mona Farms|مونا فارمز|London|1175 Hyde Park Rd|https://www.monafarms.ca/about-us|خواربار، میوه و گوشت؛ محصولات ایرانی و خاورمیانه‌ای
retail|Emperor Rugs Gallery|گالری فرش امپراتور|London|352 Talbot St|https://www.londonsalam.ca/listing/emperor-rugs-gallery/
auto|Green Auto|گرین اتو|London|723 Adelaide St N|https://www.londonsalam.ca/listing/green-auto/
beauty|Hair by Omid|آرایشگاه امید|London||https://www.londonsalam.ca/listing/hair-by-omid/
health|Adelaide North Dental – Dr Kashefi|دندان‌پزشکی آدلاید شمالی – دکتر کاشفی|London|1160 Adelaide St N|https://www.londonsalam.ca/listing/dr-kashefi/
health|Dr Ali Chashm Khavari|دکتر علی چشم خاوری|London||https://www.londonsalam.ca/listing/dr-ali-chashm-khavari/
health|Dr Safdari|دکتر صفدری|London||https://www.londonsalam.ca/listing/dr-safdari/
health|Dr Nabavieh|دکتر نبویه|London||https://www.londonsalam.ca/listing/dr-nabavieh/
legal|VS Law|وی‌اس لا|London||https://www.vslawpc.ca/services
realestate|Susan Tabibzadah|سوزان طبیب‌زاده|London||https://limelightrealty.ca/team/susan-tabibzadah/
realestate|Sherry Farid|شری فرید|London||https://findmyagent.ca/agents/sherry-farid-london
realestate|Reza Etaati|رضا اطاعتی|London||https://www.londonsalam.ca/listing/reza-etaati/
`),
 victoria:build("ویکتوریا و سانیچ","BC",`
food|The Persian Grill House|خانه گریل ایرانی|Victoria|110 Burnside Rd E|https://thepersiangrillhouse.com/contact-us/
food|Anar Food & Grocery|فروشگاه و تهیه غذای انار|Victoria|3949 Quadra St A|https://www.anarfood.ca/about-us/
groceries|Persian Food Market|بازار مواد غذایی ایرانی|Victoria|2666 Quadra St
food|Niloo Restaurant|رستوران نیلو|Saanich|4440 W Saanich Rd #108|https://www.niloorestaurant.com/
food|Mantu|مانتو|Victoria|1420 Quadra St #101||غذای افغانستان و منطقه
food|Yalla|یالا|Victoria|1011 Blanshard St||غذای خاورمیانه‌ای با تأثیر آشپزی ایرانی
realestate|Iman Ronaghi|ایمان رونقی|Victoria||https://pembertonholmes.com/agents/iman-ronaghi/72
realestate|Shahnaz Assadi|شهناز اسدی|Victoria||https://www.realtor.ca/agent/1993467/shahnaz-assadi-301-1321-blanshard-st-victoria-british-columbia-v8w0b6
realestate|Mehdi Eshraghi|مهدی اشراقی|Victoria||https://www.realtor.ca/agent/2225024/mehdi-eshraghi-755-humboldt-st-victoria-british-columbia-v8w1b1
legal|DOP Immigration|مهاجرت دی‌اوپی|Victoria|300-1095 McKenzie Ave|https://dopimmigration.ca/
legal|Infinity Law|دفتر حقوقی اینفینیتی|Victoria||https://www.infinity-law.com/legal-services/immigration-law
health|Dr Amin Ebrahim Soltani|دکتر امین ابراهیم سلطانی|Victoria||https://www.healthdoc.ca/listing/dr-amin-ebrahim-soltani-0e7ae1
`),
 saskatoon:build("ساسکاتون","SK",`
food|Saffron Restaurant|رستوران زعفران|Saskatoon|1013 Broadway Ave|https://saffron-restaurant.ca/
food|Botté Persian Cafe|کافه بوتِه|Saskatoon|123 Avenue B S #117|https://www.tastebotte.com/
food|AFRA Grill & Catering|افرا گریل|Saskatoon||https://afragrillcatering.com/
food|Shiraz Kabob|کباب شیراز|Saskatoon||https://www.shirazkabob.com/|فروش سیار کباب؛ محل فعلی از منبع بررسی شود.
groceries|Petra Market|فروشگاه پترا|Saskatoon|227 Pinehouse Dr
health|Marquis Dental – Dr Nazli Crump|دندان‌پزشکی مارکی – دکتر نازلی|Saskatoon||https://www.marquisdental.ca/site/our-saskatoon-dentists/dr-nazli-crump
health|NEESH Dental – Dr Parviz Yazdani|دندان‌پزشکی نیش – دکتر پرویز یزدانی|Saskatoon||https://neeshdental.com/team/dr-parviz-yazdani/
legal|Samuel Rezazadeh|ساموئل رضازاده|Saskatoon||https://commonsenselawyer.com/our-team/samuel-rezazadeh/
legal|Rouzbeh Asgari|روزبه عسگری|Saskatoon||https://sicask.ca/en/directory/rouzbeh-asgari
realestate|Idriss – Real Eazy|ادریس – املاک|Saskatoon||https://www.realeazy.ca/saskatoon-real-estate-agent
beauty|Zahra Movahedi|زهرا موحدی|Saskatoon||https://sicask.ca/en/directory/zahra-movahedi
beauty|Lucky 7 Tattoo|تاتو لاکی ۷|Saskatoon||https://sicask.ca/en/directory/lucky-7-tattoo
retail|Soheila Maison|سهیلا مزون|Saskatoon||https://sicask.ca/en/directory/soheila-maison
bakery|Arshik Cake|کیک آرشیک|Saskatoon||https://sicask.ca/en/directory/arshik-cake
finance|MGH Accounting & Tax|حسابداری و مالیات ام‌جی‌اچ|Saskatoon||https://sicask.ca/en/directory/mgh-accounting-tax
auto|Mohammadamin Farahani|محمدامین فراهانی|Saskatoon||https://sicask.ca/en/directory/mohammadamin-farahani
`),
 regina:build("رجاینا","SK",`
food|Sumac Persian Restaurant, Bakery and Grocery|سماق|Regina|708 Victoria Ave|https://sumacmarket.ca/|رستوران، نانوایی و خواربار ایرانی
food|Nik Persian|نیک پرشین|Regina|4606 Albert St|https://www.nikpersian.ca/
food|Safir Kabab|کباب سفیر|Regina
groceries|Regina Halal Market|فروشگاه حلال رجاینا|Regina|1474 11th Ave|https://reginahalalmarket.com/about/
realestate|Yasmin Zargar|یاسمین زرگر|Regina||https://remaxregina.ca/agents.html/yasmin-zargar/
legal|Tradu – Farsi Translation|ترجمه فارسی ترادو|Regina||https://tradu.ca/languages/farsi-translation-services-canada/|خدمات ترجمه فارسی؛ اعتبار ترجمه رسمی را پیش از سفارش بررسی کنید.
`),
 windsor:build("ویندزور","ON",`
food|Alborz Fine Food|البرز فاین فود|Windsor|201 W Grand Blvd|https://niyazmandihaonline.com/listing/alborz-fine-food-windsor/|غذاهای ایرانی؛ نشانی جاری را پیش از مراجعه تأیید کنید.
food|Mother's Kitchen|آشپزخانه مادر|Windsor|262 Church St
legal|Rasouli Law|دفتر حقوقی رسولی|Windsor||https://www.rasoulilaw.com/
legal|Nazli Farahmand|نازلی فرهمند|Windsor||https://www.legalaid.on.ca/lawyers/farahmand-nazli/
legal|Kormans|دفتر حقوقی کورمنز|Windsor||https://www.kormans.ca/locations/windsor
realestate|Matin Avazpour|متین عوض‌پور|Windsor||https://www.realtor.ca/agent/2245902/matin-avazpour-922-wyandotte-st-west-windsor-ontario-n9a5y2
realestate|Sam Mahzoon|سام محزون|Windsor||https://a1-ws-realtor-pr.realtor.ca/agent/2168362/sam-mahzoon-5444-tecumseh-road-east-windsor-ontario-n8t1c7
realestate|Abbas Jafarnia|عباس جعفرنیا|Windsor||https://a2-ws-realtor-pr.realtor.ca/agent/2077424/abbas-jafarnia-4747-pleasant-place-unit-100-windsor-ontario-n8y5b4
`),
 kelowna:build("کلونا","BC",`
food|North Restaurant|رستوران نورث|Kelowna||https://www.northrestaurantkelowna.ca/menus?menu=persian-delights|منوی Persian Delights
groceries|In N Out Arabic Market|فروشگاه این‌اند‌اوت|Kelowna|1620 Dickson Ave|https://www.okanagan-local.ca/biz/9806/in-n-out-arabic-market
groceries|Persepolis Market|فروشگاه پرسپولیس|Kelowna|559 Lawrence Ave
food|ZIZI Persian Food|غذای ایرانی زی‌زی|Kelowna|||غذای سیار و تهیه غذا؛ محل فعالیت را پیش از مراجعه بررسی کنید.
health|Care Dental – Dr Samira Amini|دندان‌پزشکی کر دنتال – دکتر سمیرا امینی|Kelowna||https://caredental.ca/team/dr-samira-amini/
health|Dr Payam Hemmat|دکتر پیام همت|Kelowna||https://www.healthdoc.ca/listing/dr-payam-hemmat-0c49cf
realestate|Anthony Amir Shahidi|امیر شهیدی|Kelowna||https://shahidi.ca/about/
realestate|Hamid Khajavi|حمید خواجوی|Kelowna||https://www.rew.ca/agents/171522/hamid-khajavi
`),
};
