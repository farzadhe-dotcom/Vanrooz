import {quebecGuides} from "./quebec-guides";
import type {GuideTopic} from "./guide-navigation";
import type {LifeGuideContent} from "./life-guide-content";

export const provinceNames={bc:"بریتیش کلمبیا",on:"انتاریو",ab:"آلبرتا",qc:"کبک"} as const;
type Province=keyof typeof provinceNames;
type Scope=Province|"national"|"regional";
export const provincialReviewedOn="2026-12-15";
export type ProvincialGuide={id:string;title:string;articlePath:string;topic:GuideTopic;province:Province;content:LifeGuideContent};
type Section=[string,...string[]];
type Source=[string,string];
function article(topic:GuideTopic,province:Province,slug:string,title:string,intro:string,sections:Section[],sources:Source[]):ProvincialGuide{
 const id=province+"-"+slug;
 return {id,title:title+" در "+provinceNames[province],articlePath:"/guides/"+topic+"/"+id,topic,province,content:{intro,sections:sections.map(([heading,...items])=>({heading,items})),sources:sources.map(([label,url])=>({label,url}))}};
}
const ircc="https://www.canada.ca/en/immigration-refugees-citizenship/services/immigrate-canada/provincial-nominees.html";
const business="https://www.canada.ca/en/services/business/start.html";
const gst="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html";
export const provincialGuides:ProvincialGuide[]=[
 article("immigration","bc","skilled-worker","نامزدی استانی نیروی کار (BC PNP)","بریتیش کلمبیا نیروی کار واجد شرایط را از طریق برنامه نامزدی استانی انتخاب می‌کند. نامزدی استان با صدور اقامت دائم فدرال متفاوت است.",[
 ["مسیرهای نیروی کار","مسیر Skilled Worker و Health Authority را با شرایط شغل، کارفرما، سابقه و زبان خود مقایسه کنید. هر پیشنهاد شغلی الزاماً واجد شرایط نیست."],
 ["مراحل اقدام","ابتدا راهنمای جاری برنامه را بخوانید و کد شغلی NOC و شرایط کارفرما را بررسی کنید. در مسیر نیازمند ثبت علاقه‌مندی، ثبت‌نام کنید و فقط در صورت دعوت درخواست کامل بفرستید."],
 ["پس از نامزدی","طبق نوع نامزدی، درخواست اقامت دائم را نزد IRCC ارائه کنید. سهمیه و اولویت دعوت‌ها تغییر می‌کند؛ نامزدی به‌تنهایی مجوز کار یا تضمین اقامت نیست."]],[["WelcomeBC — For workers","https://www.welcomebc.ca/immigrate-to-b-c/for-workers"],["Invitations to apply","https://www.welcomebc.ca/immigrate-to-b-c/about-the-bc-provincial-nominee-program/invitations-to-apply"],["IRCC — Provincial nominees",ircc]]),
 article("immigration","on","oinp","برنامه نامزدی استانی (OINP) و نیروی کار","در انتاریو برنامه OINP دستخوش بازطراحی شده است. متقاضیان باید وضعیت مسیرها را از صفحه رسمی روز بررسی کنند، نه فهرست‌های قدیمی اینترنتی.",[
 ["مسیر نیروی کار","مسیر Ontario Workforce Priority از مسیرهای جاری معرفی‌شده در صفحه OINP است. در شاخه‌های نیازمند پیشنهاد کار، شرایط شغل، کارفرما و سابقه متقاضی اهمیت دارد؛ برای پزشکان خوداشتغال ضوابط متفاوت است."],
 ["درخواست و دعوت‌نامه","در صورت نیاز، کارفرما اطلاعات موقعیت شغلی را در پرتال ثبت می‌کند. ثبت علاقه‌مندی و دریافت دعوت طبق مقررات روز انجام می‌شود. دعوت‌های هدفمند ممکن است بر اساس حرفه یا زبان محدود باشند."],
 ["مسیر کارآفرینی و وضعیت پرونده","جریان قدیمی کارآفرینی OINP برای درخواست جدید باز نیست؛ وضعیت هر برنامه جدید احتمالی را در فهرست رسمی بررسی کنید. ثبت شرکت یا خرید کسب‌وکار به‌تنهایی اقامت دائم نمی‌دهد. بعد از نامزدی معتبر، مرحله فدرال جداگانه است."]],[["Ontario — OINP","https://www.ontario.ca/page/ontario-immigrant-nominee-program-oinp"],["Ontario Workforce Priority stream","https://www.ontario.ca/page/ontario-workforce-priority-stream"],["2026 program updates","https://www.ontario.ca/page/2026-ontario-immigrant-nominee-program-updates"],["IRCC — Provincial nominees",ircc]]),
 article("immigration","ab","aaip-workers","برنامه نامزدی استانی نیروی کار (AAIP)","آلبرتا از برنامه Alberta Advantage Immigration Program برای نامزدی متقاضیان واجد شرایط استفاده می‌کند.",[
 ["انتخاب جریان مناسب","مسیرهای کارکنان شامل Alberta Opportunity، Rural Renewal، Tourism and Hospitality و Alberta Express Entry با مسیرهای هدفمند است. شرایط حضور در استان، پیشنهاد کار، حرفه و سابقه هر جریان را جداگانه بررسی کنید."],
 ["مراحل اقدام","کد NOC، وضعیت مجوز کار، مدارک زبان و کارفرما را کنترل کنید. برای جریان‌های مشمول Worker EOI، ثبت علاقه‌مندی قبل از دعوت لازم است. در مسیر روستایی ممکن است حمایت جامعه تعیین‌شده نیز لازم باشد."],
 ["نامزدی و اقامت دائم","زمان بررسی و تعداد دعوت‌ها ثابت نیست. پس از نامزدی، درخواست فدرال لازم است؛ تا زمان دریافت مجوز مناسب، شرایط اقامت و کار قانونی را حفظ کنید."]],[["AAIP — Application streams","https://www.alberta.ca/aaip-application-streams"],["AAIP — Processing information","https://www.alberta.ca/aaip-processing-information"],["IRCC — Provincial nominees",ircc]]),
 article("immigration","ab","entrepreneurs","مهاجرت کارآفرینی (AAIP)","برنامه‌های کارآفرینی آلبرتا برای گروه‌های مختلف صاحبان کسب‌وکار طراحی شده‌اند؛ سرمایه به‌تنهایی شرط کافی نیست.",[
 ["مسیرها","چهار جریان Rural Entrepreneur، Graduate Entrepreneur، Farm و Foreign Graduate Entrepreneur را بررسی کنید. هر کدام شرایط متفاوتی درباره تجربه، تحصیلات، سرمایه و محل فعالیت دارند."],
 ["مسیر روستایی","برای Rural Entrepreneur، جامعه مشارکت‌کننده را شناسایی کنید؛ طرح کسب‌وکار را با نیازهای جامعه تطبیق دهید و مراحل بازدید و دریافت حمایت را طبق راهنمای استان طی کنید."],
 ["قبل از سرمایه‌گذاری","هزینه‌ها، الزامات راه‌اندازی و تعهدات عملکردی را بررسی کنید. پیش از تصمیم غیرقابل بازگشت یا پرداخت وجه، شرایط رسمی و در صورت نیاز نظر متخصص مجاز را بگیرید. اقامت دائم مرحله فدرال جداگانه دارد."]],[["AAIP — Application streams","https://www.alberta.ca/aaip-application-streams"],["Rural Entrepreneur Stream — How to apply","https://www.alberta.ca/aaip-rural-entrepreneur-stream-how-to-apply"],["AAIP updates","https://www.alberta.ca/aaip-updates"]]),

 article("life","on","settlement","خدمات تازه‌واردان و کلاس زبان","برای شروع زندگی در انتاریو، مراکز خدمات مهاجران در یافتن مسکن، کاریابی و آشنایی با خدمات و آموزش زبان کمک می‌کنند.",[
 ["از کجا شروع کنیم؟","در صفحه خدمات تازه‌واردان انتاریو، سازمان نزدیک محل زندگی را پیدا کنید و برای ارزیابی نیازها وقت بگیرید."],
 ["آموزش زبان","دوره‌های زبان بزرگسالان ESL و FSL را از مراکز آموزشی و هیئت‌های مدارس پیگیری کنید. کلاس‌های فدرال LINC نیز شرایط پذیرش جداگانه دارند."],
 ["چه مدارکی لازم است؟","مدرک هویت، وضعیت مهاجرت و نشانی را آماده کنید. رایگان بودن و امکان ثبت‌نام به وضعیت اقامتی، برنامه و ظرفیت مرکز بستگی دارد."]],[["Getting settled in Ontario","https://www.ontario.ca/page/getting-settled-ontario"],["Adult language learning","https://www.ontario.ca/page/adult-learning-english-second-language"]]),
 article("life","ab","settlement","خدمات تازه‌واردان و کلاس زبان","مراکز اسکان و ادغام اجتماعی آلبرتا به تازه‌واردان در شناخت خدمات، آموزش زبان و یافتن مسیر شغلی کمک می‌کنند.",[
 ["پیدا کردن مرکز","از فهرست خدمات Alberta Settlement and Integration Program شروع کنید. خدمات ممکن است حضوری، آنلاین یا محلی باشد."],
 ["آموزش زبان","از مراکز ارزیابی زبان درباره دوره مناسب سطح خود، هزینه احتمالی و شرایط مهاجرتی سؤال کنید. دوره‌های فدرال و استانی الزاماً شرایط مشابه ندارند."],
 ["کارهای نخست","وضعیت مهاجرت، نشانی و هدف خود را مشخص کنید؛ از مرکز درباره ثبت‌نام فرزندان، سلامت، پیدا کردن کار و ارتباط با جامعه راهنمایی بگیرید."]],[["Alberta Settlement and Integration Program","https://www.alberta.ca/alberta-settlement-and-integration-program"],["ALIS — English language skills","https://alis.alberta.ca/tools-and-resources/resources-for-newcomers/build-english-language-skills-as-a-newcomer/"]]),
 article("life","on","rent","اجاره خانه و حقوق مستأجران","بخش بزرگی از قراردادهای اجاره مسکونی انتاریو تابع Residential Tenancies Act است؛ قواعد آن با بریتیش کلمبیا متفاوت است.",[
 ["قرارداد و ودیعه","برای اجاره مشمول، فرم استاندارد اجاره را بررسی کنید. ودیعه اجاره معمولاً حداکثر مبلغ یک دوره پرداخت یا یک ماه (هرکدام کمتر) است و برای آخرین دوره اجاره مصرف می‌شود؛ مطالبه ودیعه خسارت در اجاره‌های مشمول مجاز نیست."],
 ["افزایش اجاره","در بیشتر موارد افزایش پس از حداقل ۱۲ ماه و با اخطار کتبی ۹۰ روزه انجام می‌شود. برخی واحدها از سقف سالانه افزایش معاف‌اند؛ زمان نخستین سکونت و استثناهای قانونی را بررسی کنید."],
 ["اختلاف یا تخلیه","قرارداد، رسیدها و پیام‌ها را نگه دارید. در اختلاف، Landlord and Tenant Board مرجع بسیاری از پرونده‌های مشمول قانون است؛ دریافت اخطار به‌خودی‌خود به معنی حکم نهایی تخلیه نیست."]],[["Residential Tenancies Act","https://www.ontario.ca/laws/statute/06r17"],["Residential rent increases","https://www.ontario.ca/page/residential-rent-increases"],["Ontario standard lease guide","https://files.ontario.ca/mmah-guide-to-standard-lease-for-rental-housing-en-2022-04-19.pdf"]]),
 article("life","ab","rent","اجاره خانه و حقوق مستأجران","قوانین اجاره آلبرتا شامل قواعد ویژه درباره ودیعه، قرارداد، افزایش اجاره و حل اختلاف است.",[
 ["قرارداد و ودیعه","در قرارداد مشمول Residential Tenancies Act، ودیعه تضمینی نمی‌تواند از یک ماه اجاره بیشتر باشد. گزارش کتبی وضعیت ملک در ورود و خروج، رسید و عکس‌ها را نگه دارید."],
 ["افزایش اجاره","آلبرتا سقف عمومی درصد افزایش اجاره ندارد. محدودیت زمانی معمولاً حداقل ۳۶۵ روز میان افزایش‌ها یا از آغاز اجاره است؛ برای قرارداد مدت‌دار و دوره‌ای، قواعد و اخطارها متفاوت‌اند."],
 ["حل اختلاف","ابتدا ارتباط کتبی و مستند با طرف مقابل برقرار کنید. برای بسیاری از اختلاف‌های مشمول، RTDRS مسیر رسیدگی است. موارد استثنا و مهلت ثبت درخواست را پیش از اقدام بررسی کنید."]],[["Residential Tenancies Act handbook","https://ucahelps.alberta.ca/media/2ewgz4x3/rta-handbook-2024.pdf"],["Resolving tenancy disputes","https://www.alberta.ca/resolving-tenancy-disputes"],["RTDRS overview","https://www.alberta.ca/rtdrs-overview"]]),
 article("life","on","utilities","برق، گاز و خدمات خانگی","در انتاریو شرکت توزیع برق و گاز به محل سکونت بستگی دارد. قرارداد فروش انرژی را با صورتحساب معمول شرکت توزیع اشتباه نگیرید.",[
 ["انتقال حساب","هنگام اجاره یا خرید خانه مشخص کنید کدام هزینه‌ها در اجاره لحاظ شده‌اند. برای حساب برق و گاز با شرکت توزیع محلی تماس بگیرید."],
 ["قیمت و قرارداد","Ontario Energy Board نرخ‌ها و اطلاعات حمایت مصرف‌کننده را منتشر می‌کند. پیش از امضای قرارداد فروش انرژی، قیمت، مدت، هزینه لغو و سایر هزینه‌های قبض را مقایسه کنید."],
 ["اینترنت و تلفن","از ارائه‌دهندگان موجود در نشانی خود قیمت کامل پس از پایان تخفیف، تجهیزات، نصب و شرایط فسخ را بپرسید."]],[["OEB — Natural gas rates","https://www.oeb.ca/consumer-information-and-protection/natural-gas-rates"],["OEB — Energy contracts","https://www.oeb.ca/consumer-information-and-protection/energy-contracts"]]),
 article("life","ab","utilities","برق، گاز و خدمات خانگی","بازار انرژی آلبرتا امکان انتخاب میان تعرفه پیش‌فرض و برخی قراردادهای رقابتی را فراهم می‌کند.",[
 ["حساب و انتخاب شرکت","نشانی و تاریخ ورود را آماده کنید و بررسی کنید چه خدمت‌هایی تحت مسئولیت شماست. از UCA Helps برای شناخت گزینه‌های منطقه استفاده کنید."],
 ["مقایسه واقعی قبض","قیمت خود انرژی تنها بخشی از مبلغ نهایی است؛ هزینه توزیع، انتقال، مدیریت حساب و قرارداد را هم مقایسه کنید. پلن ثابت یا متغیر ممکن است هزینه و ریسک متفاوتی داشته باشد."],
 ["نکته کاربردی","شرایط فسخ یا جابه‌جایی و هزینه‌های پنهان را قبل از امضا بخوانید. قرارداد اینترنت را جداگانه با توجه به قیمت نهایی و سرعت بررسی کنید."]],[["UCA Helps — Default rates","https://ucahelps.alberta.ca/residential/rates/default-rates/"],["How to choose a utility rate","https://ucahelps.alberta.ca/utility-choices/shop-for-utilities/how-to-choose-a-utility-rate/"]]),
 article("life","on","ohip","بیمه درمانی دولتی و کارت OHIP","Ontario Health Insurance Plan بیمه عمومی سلامت برای افراد واجد شرایط در انتاریو است و همه خدمات یا افراد را به‌صورت خودکار پوشش نمی‌دهد.",[
 ["واجد شرایط بودن","شرایط اقامت در استان و وضعیت مهاجرتی را بررسی کنید. برخی دارندگان مجوز کار مشروط به الزامات شغلی و اقامتی واجد شرایط‌اند. برای افراد واجد شرایط دوره انتظار عمومی وجود ندارد."],
 ["ثبت درخواست","معمولاً باید با مدارک وضعیت مهاجرت، هویت و اثبات سکونت به ServiceOntario مراجعه کنید. فهرست مدارک رسمی به نوع پرونده بستگی دارد."],
 ["پوشش بیمه","کارت سلامت برای خدمات پزشکی مشمول کاربرد دارد. دارو، دندان‌پزشکی و دیگر خدمات ممکن است شرایط پوشش جداگانه داشته باشند؛ تا تأیید پوشش، درباره بیمه موقت مناسب سؤال کنید."]],[["Apply for OHIP and get a health card","https://www.ontario.ca/page/apply-ohip-and-get-health-card"],["Getting settled in Ontario","https://www.ontario.ca/page/getting-settled-ontario"]]),
 article("life","ab","ahcip","بیمه درمانی دولتی و کارت AHCIP","Alberta Health Care Insurance Plan خدمات پزشکی مشمول را برای ساکنان واجد شرایط فراهم می‌کند.",[
 ["شرایط پوشش","اقامت واقعی در آلبرتا و وضعیت قانونی اهمیت دارد. شرایط افراد دارای مجوز موقت، مهاجرت از خارج کانادا و انتقال از استان دیگر یکسان نیست."],
 ["ثبت‌نام","راهنمای AHCIP را مطالعه و فرم و مدارک هویت، اقامت و وضعیت مهاجرت را آماده کنید. از مرکز ثبت‌نام مجاز درباره پذیرش پرونده و تاریخ شروع پوشش بپرسید."],
 ["قبل از پوشش","در فاصله بدون پوشش، بیمه مناسب را بررسی کنید. داروها و خدمات خارج از طرح عمومی ممکن است تحت برنامه دیگری باشند."]],[["AHCIP eligibility","https://www.alberta.ca/ahcip-eligibility"],["AHCIP — How to apply","https://www.alberta.ca/ahcip-how-to-apply"]]),
 article("life","on","primary-care","پزشک خانواده، کلینیک و درمان فوری","سیستم درمان انتاریو شامل پزشکان خانواده، پرستاران متخصص، کلینیک‌های محلی و بیمارستان‌هاست.",[
 ["پیدا کردن پزشک","در صورت داشتن شرایط برنامه، از Health Care Connect برای یافتن پزشک خانواده یا nurse practitioner استفاده کنید. پذیرش بیمار جدید ممکن است زمان ببرد."],
 ["وقتی پزشک ندارید","از کلینیک‌های محلی و سرویس Health811 برای یافتن راهنمایی و خدمات مناسب استفاده کنید. درباره هزینه و پوشش، پیش از مراجعه سؤال کنید."],
 ["شرایط اضطراری","در وضعیت تهدیدکننده زندگی با ۹۱۱ تماس بگیرید. برای مشکلات غیراضطراری، درمان اولیه، درمان فوری یا راهنمایی ۸۱۱ را متناسب با نیاز بررسی کنید."]],[["Health Care Connect","https://www.ontario.ca/page/health-care-connect-find-family-doctor-or-nurse-practitioner"],["Health811","https://health811.ontario.ca/static/guest/home"]]),
 article("life","ab","primary-care","پزشک خانواده، کلینیک و درمان فوری","آلبرتا برای مراقبت اولیه و راهنمایی پزشکی خدمات محلی و Health Link دارد.",[
 ["پزشک خانواده","از خدمات معرفی پزشک و شبکه‌های مراقبت اولیه استفاده کنید و از کلینیک‌ها درباره پذیرش بیمار جدید بپرسید."],
 ["راهنمایی سلامت","Health Link با شماره ۸۱۱ می‌تواند درباره محل مناسب دریافت کمک راهنمایی کند. هنگام مراجعه به کلینیک، کارت سلامت و فهرست داروهای خود را همراه داشته باشید."],
 ["اورژانس","برای موارد تهدیدکننده زندگی، شماره ۹۱۱ است. کلینیک، مرکز درمان فوری و اورژانس بیمارستان برای نیازهای متفاوت طراحی شده‌اند."]],[["Alberta Health Services — Health Link","https://www.albertahealthservices.ca/findhealth/service.aspx?Id=1001957"],["Health Link information","https://albertahealthservices.ca/assets/healthinfo/link/index.html"]]),
 article("life","on","prescription","پوشش هزینه داروهای تجویزی","OHIP به‌معنای رایگان بودن همه داروهای تجویزی نیست. انتاریو برنامه‌های دارویی جداگانه برای گروه‌های واجد شرایط دارد.",[
 ["برنامه‌های اصلی","Ontario Drug Benefit برای گروه‌های مشخص مانند برخی سالمندان و افراد واجد شرایط برنامه‌های حمایتی است. OHIP+ برای گروهی از افراد جوان بدون بیمه خصوصی کاربرد دارد."],
 ["هزینه‌های زیاد","اگر هزینه دارو در مقایسه با درآمد خانوار بالاست، شرایط Trillium Drug Program را بررسی کنید. مبلغ پرداخت شخصی و فهرست داروهای مشمول متفاوت است."],
 ["مراحل پیگیری","از داروخانه درباره داروی مشمول و شرایط پوشش سؤال کنید. مدارک درآمد و بیمه را برای برنامه مربوط آماده کنید."]],[["Ontario — Prescription drug coverage","https://www.ontario.ca/page/get-coverage-prescription-drugs"],["Help with high prescription costs","https://www.ontario.ca/page/get-help-high-prescription-drug-costs"]]),
 article("life","ab","prescription","پوشش هزینه داروهای تجویزی","بیمه عمومی AHCIP همه داروهای خارج بیمارستان را پوشش نمی‌دهد؛ آلبرتا طرح‌های مکمل با شرایط متفاوت دارد.",[
 ["طرح‌های موجود","Non-Group Coverage را برای بیمه مکمل، و Coverage for Seniors را برای سالمندان واجد شرایط بررسی کنید."],
 ["پوشش افراد کم‌درآمد","Alberta Adult Health Benefit برای گروه‌هایی با شرایط مشخص درآمد و نیاز خانوار است. پذیرش و مبلغ مشارکت بر اساس برنامه تعیین می‌شود."],
 ["پیگیری","قبل از خرید دارو درباره فهرست پوشش، سهم بیمار و تاریخ شروع پوشش از بیمه یا داروخانه سؤال کنید."]],[["Non-Group Coverage","https://www.alberta.ca/non-group-coverage"],["Coverage for Seniors","https://www.alberta.ca/coverage-for-seniors-program"],["Alberta Adult Health Benefit","https://www.alberta.ca/alberta-adult-health-benefit"]]),
 article("life","on","driving","گواهینامه رانندگی و بیمه خودرو","گواهینامه و بیمه خودرو در انتاریو از طریق سیستم همین استان اداره می‌شود.",[
 ["تبدیل گواهینامه","ساکنان جدید معمولاً باید ظرف ۶۰ روز گواهینامه انتاریو بگیرند. ایران در فهرست مبادله مستقیم نیست؛ سوابق معتبر ممکن است بر روند آزمون و تجربه قابل قبول اثر بگذارد. با DriveTest درباره ترجمه و مدرک سابقه سؤال کنید."],
 ["آزمون و مدارک","مدرک هویت، گواهینامه و سوابق رانندگی را آماده کنید. آزمون نظری، بینایی و عملی بر اساس سابقه و شرایط متقاضی تعیین می‌شود."],
 ["بیمه","داشتن بیمه خودرو الزامی است. از بیمه‌گر مجاز درباره پوشش اجباری، اختیاری و فرانشیز استعلام بگیرید. مقررات بیمه و پوشش‌ها ممکن است تغییر کنند."]],[["Exchange an out-of-province driving licence","https://www.ontario.ca/page/exchange-out-province-drivers-licence"],["FSRA — Auto insurance requirements","https://www.fsrao.ca/consumers/auto-insurance/purchasing-your-policy/its-law-what-you-need-know"]]),
 article("life","ab","driving","گواهینامه رانندگی و بیمه خودرو","برای رانندگی پس از نقل مکان به آلبرتا باید شرایط گواهینامه و بیمه همین استان را رعایت کنید.",[
 ["گواهینامه","ساکنان دائمی جدید معمولاً ۹۰ روز فرصت دارند گواهینامه را تبدیل کنند. گواهینامه کشورهای بدون توافق مبادله مستقیم، از جمله ایران، ممکن است به آزمون‌ها و تأیید سابقه نیاز داشته باشد."],
 ["مراحل","با registry agent مجاز درباره مدارک، ترجمه، آزمون و اعتبار سابقه تماس بگیرید. گواهینامه خارجی را با شرایط پذیرش استانی تطبیق دهید."],
 ["بیمه خودرو","بیمه خودرو الزامی است و از شرکت‌های بیمه عرضه می‌شود. سابقه، نوع پوشش، فرانشیز و هزینه‌ها را مقایسه کنید؛ بعد از تصادف طبق شرایط بیمه و راهنمای استانی عمل کنید."]],[["Exchange non-Alberta licences","https://www.alberta.ca/exchange-non-alberta-licences"],["Alberta automobile insurance","https://www.alberta.ca/automobile-insurance"]]),
 article("life","on","transit","حمل‌ونقل عمومی؛ تورنتو و دیگر شهرها","حمل‌ونقل عمومی در انتاریو عمدتاً شهری و منطقه‌ای است؛ کارت و قیمت یکسان سراسری ندارد.",[
 ["تورنتو","TTC شبکه مترو، اتوبوس و ترامواست. برای رسیدن به شهرهای اطراف، سرویس‌های منطقه‌ای مانند GO را نیز بررسی کنید."],
 ["پرداخت و انتقال","در TTC گزینه‌های پرداخت و کارت PRESTO را بررسی کنید؛ انتقال زمانی و طرح‌های اتصال شبکه‌ها شرایط مشخص دارند."],
 ["شهرهای دیگر","پیش از سفر، سایت اپراتور شهر مقصد را برای مسیر، کرایه، تخفیف و دسترسی معلولان ببینید."]],[["TTC — Fares and passes","https://www.ttc.ca/Fares-and-Passes"],["TTC — PRESTO in Apple Wallet","https://cdn.ttc.ca/riding-the-ttc/Updates/Pay-your-fare-with-PRESTO-in-Apple-Wallet"]]),
 article("life","ab","transit","حمل‌ونقل عمومی؛ کلگری و ادمونتون","در آلبرتا سامانه‌های حمل‌ونقل عمومی شهرها مستقل‌اند؛ برای نمونه کلگری و ادمونتون روش‌های پرداخت متفاوت دارند.",[
 ["کلگری","Calgary Transit خدمات CTrain و اتوبوس دارد. اپ My Fare و گزینه‌های بلیت و گذرنامه ماهانه را از سایت اپراتور بررسی کنید."],
 ["ادمونتون","ETS اتوبوس و LRT دارد و از Arc برای پرداخت استفاده می‌کند. شرایط گروه‌های دارای تخفیف و روش انتقال از سایت رسمی قابل بررسی است."],
 ["سفر روزمره","قبل از خرید بلیت، مقصد، محدوده و امکان انتقال را مشخص کنید. برای استفاده مکرر، هزینه گزینه‌های روزانه و ماهانه را مقایسه کنید."]],[["Calgary Transit — Fares and passes","https://www.calgarytransit.com/fares---passes.html"],["Edmonton Transit — Fares and passes","https://www.edmonton.ca/ets/fares-passes"]]),
 article("life","on","school","ثبت‌نام فرزندان در مدارس","مدارس انتاریو زیر نظر هیئت‌های آموزشی محلی اداره می‌شوند. انتخاب مدرسه و شرایط پذیرش معمولاً به نشانی و نوع هیئت آموزشی وابسته است.",[
 ["پیدا کردن مدرسه","با ابزار Find Schools، مدارس و هیئت آموزشی محل سکونت را پیدا کنید. درباره مدارس انگلیسی، فرانسوی و شرایط پذیرش سؤال کنید."],
 ["مدارک","مدرک سن و هویت کودک، نشانی محل زندگی، وضعیت مهاجرت و سوابق آموزشی و واکسیناسیون را آماده کنید. هیئت آموزشی شرایط ثبت‌نام و هزینه احتمالی را تعیین می‌کند."],
 ["پشتیبانی تازه‌واردان","برای ارزیابی زبان، تعیین پایه تحصیلی، حمایت آموزشی و فعالیت‌های مدرسه با مسئول ثبت‌نام صحبت کنید."]],[["Ontario — Find schools","https://www.ontario.ca/FindSchools"],["Getting settled in Ontario","https://www.ontario.ca/page/getting-settled-ontario"]]),
 article("life","ab","school","ثبت‌نام فرزندان در مدارس","در آلبرتا مدرسه و شرایط ثبت‌نام را باید از school authority منطقه پیگیری کرد.",[
 ["پیدا کردن مدرسه","در کلگری CBE یکی از مراجع مدارس عمومی است. در شهرهای دیگر، هیئت آموزشی مناسب نشانی و نوع آموزش را پیدا کنید."],
 ["مدارک و پذیرش","مدرک هویت کودک، سن، نشانی، وضعیت مهاجرت و سوابق تحصیلی را آماده کنید. برای تعیین مدرسه و شرایط هزینه از هیئت آموزشی استعلام بگیرید."],
 ["پشتیبانی آموزشی","در صورت نیاز درباره خدمات زبان انگلیسی، دانش‌آموزان تازه‌وارد و حمایت ویژه سؤال کنید. ثبت‌نام در یک شهر الزاماً مشابه شهر دیگر نیست."]],[["Calgary Board of Education — Registration documentation","https://www.cbe.ab.ca/registration-documentation"],["CBE — New students","https://www.cbe.ab.ca/new-students"]]),
 article("life","on","childcare","مهدکودک و کمک‌هزینه مراقبت از کودک","انتاریو هم برنامه کاهش هزینه مراکز مشارکت‌کننده و هم کمک‌هزینه مبتنی بر شرایط خانوار دارد.",[
 ["پیدا کردن مرکز","مهدکودک دارای مجوز و ارائه‌دهنده مشارکت‌کننده در CWELCC را از مدیر خدمات محلی جویا شوید؛ ظرفیت، سن کودک و ساعات مراقبت اهمیت دارند."],
 ["هزینه و حمایت","CWELCC و Child Care Fee Subsidy یک چیز نیستند. کمک‌هزینه محلی ممکن است بر اساس درآمد و شرایط کار، تحصیل یا نیاز خانواده بررسی شود."],
 ["ثبت درخواست","مدارک کودک، درآمد و محل سکونت را آماده کنید. پیش از ثبت قرارداد درباره فهرست انتظار، مبلغ واقعی و شرایط بازپس‌گیری ودیعه سؤال کنید."]],[["Ontario — Child care subsidies","https://www.ontario.ca/page/child-care-subsidies"],["Canada–Ontario Early Years and Child Care Agreement","https://www.ontario.ca/page/canada-ontario-early-years-and-child-care-agreement"]]),
 article("life","ab","childcare","مهدکودک و کمک‌هزینه مراقبت از کودک","آلبرتا از برخی مراکز دارای مجوز و مشارکت‌کننده برای کاهش هزینه مراقبت از کودک حمایت می‌کند.",[
 ["مراکز و هزینه","شرایط نرخ‌های حمایتی برای مهدکودک یا family day home مشارکت‌کننده را بررسی کنید. سن کودک و زمان مراقبت ممکن است بر نرخ مؤثر باشد."],
 ["کمک‌هزینه","Child Care Subsidy شرایط متفاوتی برای گروه‌های مشمول دارد. کمک‌هزینه یا نرخ یارانه‌ای را برای هر مرکز خودکار فرض نکنید."],
 ["ثبت‌نام","مجوز مرکز، فهرست انتظار، هزینه مکمل، ساعت کار و قرارداد را بررسی کنید. از برنامه رسمی درباره مدارک خانوار و تاریخ شروع حمایت سؤال کنید."]],[["Alberta — Childcare fees","https://www.alberta.ca/childcare-fees"],["Affordability grant","https://www.alberta.ca/affordability-grant"],["Child care subsidy","https://www.alberta.ca/child-care-subsidy-program"]]),
 article("life","on","community","کتابخانه‌ها، مراکز اجتماعی و تفریحات کم‌هزینه","کتابخانه‌ها و مراکز تفریحی شهری انتاریو برای یادگیری، آشنایی با جامعه و فعالیت‌های خانوادگی مفیدند؛ امکانات در هر شهر متفاوت است.",[
 ["کتابخانه","در تورنتو افراد واجد شرایط که در شهر زندگی، کار یا تحصیل می‌کنند می‌توانند کارت کتابخانه دریافت کنند. درباره مدارک، اینترنت، کتاب و برنامه‌های رایگان سؤال کنید."],
 ["تفریحات شهری","تورنتو برای برخی ساکنان کم‌درآمد برنامه Welcome Policy دارد. شرایط درآمدی و سقف استفاده را در سایت شهر بررسی کنید."],
 ["شهرهای دیگر","برای نمونه مشابه به سایت شهرداری و کتابخانه محل سکونت مراجعه کنید؛ نرخ تورنتو برای کل استان معتبر نیست."]],[["Toronto Public Library — Your library card","https://tpl.ca/help/your-library-card/"],["City of Toronto — Welcome Policy","https://www.toronto.ca/community-people/employment-social-support/child-family-support/welcome-policy-recreation-fee-subsidy/"]]),
 article("life","ab","community","کتابخانه‌ها، مراکز اجتماعی و تفریحات کم‌هزینه","امکانات شهری آلبرتا فرصت شناخت جامعه و فعالیت ارزان یا رایگان فراهم می‌کند؛ نمونه‌های این راهنما مربوط به کلگری است.",[
 ["کتابخانه","Calgary Public Library کارت، منابع دیجیتال، فضاهای مطالعه و برنامه‌های تازه‌واردان دارد. شرایط ثبت‌نام و مدارک را از کتابخانه بررسی کنید."],
 ["برنامه‌های تفریحی","در کلگری Fee Assistance برای برخی افراد واجد شرایط درآمدی تخفیف خدمات تفریحی فراهم می‌کند. شرایط و امکانات مشمول را مطالعه کنید."],
 ["سایر شهرها","از کتابخانه و شهرداری محل زندگی درباره کارت عضویت، برنامه کودکان، کلاس زبان و تخفیف‌های محلی سؤال کنید."]],[["Calgary Public Library — Join","https://www.calgarylibrary.ca/your-library/join"],["New to Canada","https://www.calgarylibrary.ca/connect/new-to-canada"],["Calgary recreation fee assistance","https://www.calgary.ca/rec-locations/prices/fee-assistance.html"]]),

 article("economy","on","standards","حداقل دستمزد، اضافه‌کاری و مرخصی","قانون Employment Standards Act انتاریو حداقل حقوق بسیاری از کارکنان را مشخص می‌کند؛ کارکنان صنایع تحت مقررات فدرال و برخی حرفه‌ها قواعد متفاوت دارند.",[
 ["ساعات و دستمزد","حداقل دستمزد جاری را با نوع شغل و تاریخ تطبیق دهید. در حالت معمول پرداخت اضافه‌کاری پس از ۴۴ ساعت کار در هفته با نرخ یک‌ونیم برابر است؛ استثناها و توافق‌های مجاز را بررسی کنید."],
 ["مرخصی و تعطیلات","حداقل مرخصی سالانه معمولاً کمتر از پنج سال سابقه دو هفته و پس از پنج سال سه هفته است. حقوق مرخصی و تعطیلات رسمی ضوابط جداگانه دارند."],
 ["پیگیری حقوق","فیش حقوقی، برنامه شیفت و قرارداد را نگه دارید. اگر دستمزد یا مرخصی رعایت نشده، از راهنمای رسمی وزارت کار و مهلت ثبت شکایت استفاده کنید."]],[["Ontario Employment Standards Act","https://www.ontario.ca/laws/statute/00e41"],["Your guide to the ESA — Vacation","https://www.ontario.ca/document/your-guide-employment-standards-act-0/vacation"]]),
 article("economy","ab","standards","حداقل دستمزد، اضافه‌کاری و مرخصی","استانداردهای کار آلبرتا برای کارکنان تحت مقررات استانی اعمال می‌شود؛ بعضی مشاغل و صنایع از قواعد عمومی مستثنا هستند.",[
 ["اضافه‌کاری","قاعده عمومی اضافه‌کاری بر اساس ساعات بیش از ۸ ساعت روزانه یا ۴۴ ساعت هفتگی، هرکدام میزان بیشتری ایجاد کند، محاسبه می‌شود. نرخ معمول یک‌ونیم برابر است؛ توافق بانکی ساعات و استثناها شرایط خاص دارند."],
 ["مرخصی","حداقل مرخصی عموماً پس از یک سال دو هفته و پس از پنج سال سه هفته است. حقوق مرخصی و تعطیلات و نرخ حداقل دستمزد را از منبع روز بررسی کنید."],
 ["مستندسازی","قرارداد، ثبت ساعات، فیش‌ها و مکاتبات را حفظ کنید. برای اختلاف، Employment Standards آلبرتا و مهلت‌های مربوط را بررسی کنید."]],[["Overtime hours and overtime pay","https://www.alberta.ca/overtime-hours-overtime-pay"],["Vacation and vacation pay","https://www.alberta.ca/vacation-pay"]]),
 article("economy","on","termination","اخراج، استعفا و تسویه‌حساب پایان کار","حقوق پایان کار در انتاریو با شرایط قرارداد، سابقه و قانون حاکم تغییر می‌کند.",[
 ["اخطار پایان کار","بسیاری از کارکنان مشمول قانون پس از سه ماه کار پیوسته، به‌جز استثناها، در صورت اخراج حق اخطار یا پرداخت جایگزین دارند. مدت آن به شرایط قانونی بستگی دارد."],
 ["تسویه و مزایا","Termination pay و severance pay یکسان نیستند؛ دومی فقط در شرایط مشخص قابل مطالبه است. دستمزد معوق، مرخصی و وضعیت مزایا را جداگانه بررسی کنید."],
 ["پیش از امضا","نامه پایان کار، قرارداد و فیش‌ها را نگه دارید. اگر بسته تسویه یا فرم صرف‌نظر از حق ارائه شده، قبل از امضا برای بررسی فردی از متخصص واجد شرایط کمک بگیرید."]],[["Ontario — Termination of employment","https://www.ontario.ca/document/your-guide-employment-standards-act-0/termination-employment"],["Employment Standards Act","https://www.ontario.ca/laws/statute/00e41"]]),
 article("economy","ab","termination","اخراج، استعفا و تسویه‌حساب پایان کار","قانون Employment Standards آلبرتا برای اخطار پایان کار، پایان اشتغال و پرداخت نهایی قواعد مشخص دارد.",[
 ["تفاوت استعفا و پایان کار","مهلت اخطار بسته به سابقه، نوع پایان کار و برخی استثناهای قانونی متفاوت است. اخراج، استعفا و layoff موقت را یکسان فرض نکنید."],
 ["پرداخت نهایی","در چارچوب قواعد عمومی، کارفرما گزینه‌های قانونی زمانی برای پرداخت نهایی دارد: حداکثر ۱۰ روز تقویمی پس از پایان دوره پرداخت یا ۳۱ روز تقویمی پس از آخرین روز اشتغال. دستمزد و مرخصی معوق را بررسی کنید."],
 ["در صورت اختلاف","قرارداد، نامه و ثبت ساعت‌ها را نگه دارید. حقوق قراردادی یا عرف حقوقی ممکن است با حداقل استانداردهای قانون متفاوت باشد؛ در پرونده فردی مشاوره بگیرید."]],[["Termination and lay-off","https://www.alberta.ca/employment-standards-termination-and-lay-off"],["Vacation and vacation pay","https://www.alberta.ca/vacation-pay"]]),
 article("economy","on","safety","ایمنی محیط کار و بیمه حوادث شغلی (WSIB)","انتاریو مقررات ایمنی و نظام بیمه آسیب شغلی خود را دارد.",[
 ["حقوق کارکنان","در کار مشمول Occupational Health and Safety Act، درباره خطرات آموزش ببینید و خطر را گزارش کنید. حق امتناع از کار خطرناک با روند قانونی و برخی استثناهای شغلی همراه است."],
 ["آسیب در کار","در صورت آسیب، اقدامات اضطراری لازم را انجام دهید، موضوع را به کارفرما اطلاع دهید و اطلاعات حادثه و شاهدان را ثبت کنید. بررسی کنید آیا محل کار شما مشمول WSIB است."],
 ["مطالبه","کارگر می‌تواند طبق روند WSIB آسیب یا بیماری شغلی را گزارش کند. مهلت‌ها و مدارک پزشکی و شغلی موردنیاز را از صفحه رسمی بررسی کنید."]],[["Worker health and safety awareness — Get more help","https://www.ontario.ca/document/worker-health-and-safety-awareness-workbook/step-4-get-more-help"],["WSIB — Report injury or illness","https://www.wsib.ca/en/what-do-i-need-report-my-injury-or-illness-online"]]),
 article("economy","ab","safety","ایمنی محیط کار و بیمه حوادث شغلی (WCB)","در آلبرتا حقوق مرتبط با ایمنی و بیمه آسیب شغلی تحت مقررات استانی و WCB-Alberta پیگیری می‌شود.",[
 ["کار خطرناک","خطر را فوراً گزارش کنید. اگر خطر جدی وجود دارد، طبق فرایند امتناع از کار خطرناک عمل کنید؛ کارفرما وظایف بررسی و رفع خطر دارد."],
 ["پس از آسیب","در صورت نیاز کمک پزشکی فوری بگیرید و به کارفرما اطلاع دهید. تاریخ، شرح حادثه و مدارک را ثبت کنید."],
 ["درخواست WCB","وضعیت پوشش و مراحل گزارش آسیب را از WCB-Alberta پیگیری کنید. کارگر می‌تواند گزارش خود را ثبت کند و مدارک مربوط به حادثه و درمان را ارائه دهد."]],[["Alberta — Refuse dangerous work","https://www.alberta.ca/refuse-dangerous-work"],["WCB Alberta — Report an injury","https://www.wcb.ab.ca/claims/report-an-injury/"]]),
 article("economy","on","trades","مشاغل فنی، کارآموزی و معادل‌سازی تجربه","Skilled Trades Ontario مرجع مهم شناخت الزامات گواهی حرفه‌های فنی و ارزیابی تجربه افراد آموزش‌دیده است.",[
 ["شناخت حرفه","ابتدا مشخص کنید حرفه موردنظر در انتاریو اجباری یا غیر اجباری است و چه ثبت‌نام یا گواهی لازم دارد. Red Seal یک استاندارد بین‌استانی برای حرفه‌های منتخب است."],
 ["کارآموزی و تجربه قبلی","برای تازه‌کاران مسیر کارآموزی با آموزش محیط کار و آموزش فنی مطرح است. افراد دارای سابقه قابل اثبات می‌توانند شرایط Trade Equivalency Assessment را بررسی کنند."],
 ["مدارک","گواهی‌ها، سوابق ساعات و شرح وظایف و مدارک ترجمه‌شده را آماده کنید. ارزیابی تجربه یا داشتن گواهی خارجی به‌خودی‌خود مجوز کار مستقل نیست."]],[["Trade Equivalency Assessment","https://www.skilledtradesontario.ca/experienced-workers/trade-equivalency-assessment/"],["Recognized Canadian certificates","https://www.skilledtradesontario.ca/experienced-workers/recognized-canadian-certificates/"]]),
 article("economy","ab","trades","مشاغل فنی، کارآموزی و معادل‌سازی تجربه","Tradesecrets مرجع رسمی برنامه‌های آموزش فنی و گواهی حرفه‌ای در آلبرتاست.",[
 ["انتخاب حرفه","نوع حرفه و الزام گواهی را بررسی کنید. کارآموزی معمولاً ترکیبی از کار تحت نظارت و آموزش فنی است؛ شرایط هر حرفه متفاوت است."],
 ["افراد باتجربه","Trades Qualifier ممکن است برای افراد با سابقه عملی قابل اثبات مسیر ارزیابی و آزمون فراهم کند. مدت تجربه و مدارک لازم را برای حرفه خاص بررسی کنید."],
 ["گواهی و Red Seal","پس از احراز شرایط و آزمون‌های لازم، گواهی حرفه‌ای صادر می‌شود. در حرفه‌های مشمول، Red Seal قابلیت شناسایی بین‌استانی دارد؛ مجوزهای محلی دیگر ممکن است لازم باشند."]],[["Tradesecrets — Trades Qualifier Programs","https://tradesecrets.alberta.ca/become-certified/trades-qualifier-programs/"],["Options for experienced tradespeople","https://tradesecrets.alberta.ca/aiknowledgearticles/36-i-have-a-lot-of-experience-in-the-trade-what-are-my-options/"]]),
 article("economy","on","business","ثبت کسب‌وکار و مالیات فروش HST","ثبت کسب‌وکار و مالیات فروش در انتاریو تابع ترکیبی از مقررات استانی، شهری و فدرال است.",[
 ["ثبت","نوع ساختار حقوقی را مشخص کنید و در صورت نیاز نام و اطلاعات کسب‌وکار را در Ontario Business Registry ثبت کنید. مجوز صنفی یا شهرداری را جداگانه بررسی کنید."],
 ["مالیات فروش","انتاریو در نظام HST مشارکت دارد. ثبت حساب GST/HST با CRA در صورت مشمول بودن لازم است؛ برای نوع کالا یا خدمت و محل عرضه، نرخ و استثنا را بررسی کنید."],
 ["قبل از شروع","بودجه، بیمه مسئولیت، مجوز و مقررات استخدام را بررسی کنید. ثبت کسب‌وکار، جایگزین اجازه قانونی کار تحت شرایط مهاجرتی نیست."]],[["Ontario Business Registry","https://www.ontario.ca/page/ontario-business-registry"],["Register your business online","https://www.ontario.ca/page/business/start/register-your-business-online"],["CRA — When to register for GST/HST",gst]]),
 article("economy","ab","business","ثبت کسب‌وکار و مالیات فروش GST","آلبرتا مالیات عمومی فروش استانی PST ندارد؛ با این حال تعهدات مالیاتی فدرال و مجوزهای محلی همچنان برقرارند.",[
 ["ثبت نام کسب‌وکار","ساختار کسب‌وکار و نام تجاری را تعیین کنید و در صورت نیاز از Registry Agent ثبت کنید. اطلاعات لازم و هزینه‌ها به ساختار انتخابی وابسته است."],
 ["GST و مالیات","در صورت واجد شرایط بودن یا الزام، حساب GST/HST فدرال را ثبت کنید. درآمد، مخارج و اسناد فروش را حفظ کنید و الزامات محل عرضه و استثناها را بررسی کنید."],
 ["مجوزها","ممکن است مجوز شهری، حرفه‌ای، بیمه تجاری یا پوشش WCB لازم باشد. ثبت شرکت اقامت یا اجازه کار جدید ایجاد نمی‌کند."]],[["Alberta — Register a business name","https://www.alberta.ca/register-business-name"],["Starting a business in Canada",business],["CRA — GST/HST registration",gst]]),
 article("economy","bc","business","ثبت کسب‌وکار و مالیات فروش PST","در بریتیش کلمبیا مقررات ثبت کسب‌وکار و مالیات فروش استانی PST از تعهدات فدرال GST جداست.",[
 ["ثبت استانی","ساختار کسب‌وکار و نام را مشخص کنید. در صورت لزوم نام را تأیید و اطلاعات را در BC Business Registry ثبت کنید. مجوز شهری و صنفی ممکن است جداگانه الزامی باشد."],
 ["PST و GST","کالاها و خدمات مشمول و شرایط ثبت PST را از راهنمای مالیاتی استان بررسی کنید. ثبت حساب GST/HST تحت مقررات CRA موضوع مستقلی است و یکی جای دیگری را نمی‌گیرد."],
 ["نگهداری سوابق","فاکتورها، مالیات دریافت‌شده، هزینه‌ها و مهلت‌های گزارش را ثبت کنید. قبل از شروع، اعتبار مجوز کار و حق خوداشتغالی خود را بررسی کنید."]],[["BC Registry","https://www.bcregistry.gov.bc.ca/"],["BC — Registering to collect PST","https://www2.gov.bc.ca/assets/gov/taxes/sales-taxes/publications/pst-001-registering-to-collect-pst.pdf"],["CRA — GST/HST registration",gst]]),
 article("economy","on","benefits","کمک‌هزینه و اعتبار مالیاتی استانی","در کنار مزایای فدرال، انتاریو کمک‌های استانی دارد که بر پایه شرایط اقامت، درآمد و خانوار تعیین می‌شوند.",[
 ["Ontario Trillium Benefit","این مزایا شامل بخش‌هایی مرتبط با مالیات فروش، انرژی و هزینه مسکن است. معیارهای هر جزء و شرایط اقامت را بررسی کنید."],
 ["Ontario Child Benefit","این کمک برای خانواده‌های دارای فرزند واجد شرایط و بر اساس درآمد است. اطلاعات خانوار و محل اقامت باید به‌روز باشد."],
 ["درخواست و مدارک","اظهارنامه مالیاتی سالانه را حتی در صورت درآمد کم یا صفر طبق شرایط خود تکمیل کنید. برای اعتبار مرتبط با مسکن، رسیدهای لازم را نگه دارید و دستور CRA و استان را بخوانید."]],[["Ontario Trillium Benefit","https://www.ontario.ca/page/ontario-trillium-benefit"],["Ontario Child Benefit","https://www.ontario.ca/page/ontario-child-benefit"]]),
 article("economy","ab","benefits","کمک‌هزینه و اعتبار مالیاتی استانی","آلبرتا در کنار برنامه‌های عمومی کانادا دارای اعتبارها و کمک‌هزینه‌های مخصوص ساکنان واجد شرایط استان است.",[
 ["Alberta Child and Family Benefit","این مزایا برای خانواده‌های دارای فرزند واجد شرایط و بر اساس اطلاعات درآمدی محاسبه می‌شود. میزان پرداخت با شرایط خانوار تفاوت دارد."],
 ["اعتبار مالیاتی","در صفحه Tax credits, benefits and exemptions آلبرتا، اعتبارها و موارد معافیت قابل اعمال را با سال مالیاتی خود تطبیق دهید."],
 ["پیگیری","اظهارنامه مالیاتی و اطلاعات همسر، فرزندان و نشانی را به‌روز نگه دارید. دریافت کمک خودکار یا نیاز به درخواست جداگانه را برای برنامه خاص بررسی کنید."]],[["Alberta Child and Family Benefit","https://www.alberta.ca/alberta-child-and-family-benefit"],["Alberta tax credits, benefits and exemptions","https://www.alberta.ca/tax-credits-benefits-and-exemptions"]]),
 article("economy","bc","benefits","کمک‌هزینه و اعتبار مالیاتی استانی","مزایای بریتیش کلمبیا علاوه بر برنامه‌های فدرال، شرایط استانی و درآمدی جداگانه دارند.",[
 ["خانواده و کودک","BC Family Benefit برای خانواده‌های دارای فرزند مشمول و واجد شرایط درآمدی است؛ مبلغ آن با سال و وضعیت خانوار تفاوت دارد."],
 ["اجاره و مالیات","اعتبار مالیاتی مستأجران استان را با شرایط سکونت، درآمد و اجاره واجد شرایط در سال مربوط بررسی کنید. نگهداری قرارداد و رسیدها برای اثبات شرایط مهم است."],
 ["پیگیری","اظهارنامه مالیاتی، اطلاعات خانوار و نشانی را به‌روز کنید. ارقام و اعتبارهای مصوب سال را از منبع رسمی بررسی کنید؛ دریافت مزایای فدرال به معنی دریافت همه مزایای استانی نیست."]],[["BC Budget and Fiscal Plan 2026","https://www.bcbudget.gov.bc.ca/2026/pdf/2026_Budget_and_Fiscal_Plan.pdf"],["CRA — Child and family benefits","https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html"]]),
 ...quebecGuides,
];
const bcLife=new Set(["renting-home","tenant-rights","utilities-internet","msp","family-doctor","urgent-care","pharmacare","driver-licence","car-insurance","public-transit","school-registration","child-care","libraries-community"]);
const bcEconomy=new Set(["apprenticeship","employment-standards","termination","workplace-safety"]);
const regionalImmigration=new Set(["atlantic","rural","francophone-community"]);
export function guideScope(topic:GuideTopic,id:string):Scope{
 const added=provincialGuides.find(g=>g.topic===topic&&g.id===id);
 if(added)return added.province;
 if(topic==="life"&&bcLife.has(id)||topic==="economy"&&bcEconomy.has(id)||topic==="immigration"&&id==="entrepreneur")return "bc";
 if(topic==="immigration"&&id==="quebec-skilled")return "qc";
 if(topic==="immigration"&&regionalImmigration.has(id))return "regional";
 return "national";
}
export function scopeLabel(topic:GuideTopic,id:string):string{
 const scope=guideScope(topic,id);
 if(scope==="national"){
  if(topic==="life"&&["first-weeks","settlement-services","language-classes"].includes(id))return "سراسری؛ با نمونه‌های بریتیش کلمبیا";
  if(topic==="economy"&&["pay-stub","gst-hst","starting-business","income-tax","tax-benefits"].includes(id))return "سراسری؛ جزئیات استانی متفاوت است";
  if(topic==="immigration"&&id==="francophone-mobility")return "فدرال؛ خارج از کبک";
  return "سراسری کانادا";
 }
 return scope==="regional"?"مسیر منطقه‌ای؛ محدود به مناطق واجد شرایط":provinceNames[scope];
}
type ListEntry={id:string;title:string;articlePath:string;note?:string};
type ListGroup={title:string;guides:ListEntry[]};
export function organizedGuideGroups(topic:GuideTopic,base:ListGroup[]):ListGroup[]{
 const tag=(g:ListEntry)=>({...g,note:[scopeLabel(topic,g.id),g.note].filter(Boolean).join(" · ")});
 const national=base.map(g=>({title:"سراسری کانادا | "+g.title,guides:g.guides.filter(g=>guideScope(topic,g.id)==="national").map(tag)})).filter(g=>g.guides.length);
 const grouped=(["bc","on","ab","qc","regional"] as Scope[]).map(scope=>({title:scope==="regional"?"سایر مسیرهای منطقه‌ای":scope==="national"?"سراسری کانادا":provinceNames[scope],guides:[...base.flatMap(g=>g.guides).filter(g=>guideScope(topic,g.id)===scope).map(tag),...provincialGuides.filter(g=>g.topic===topic&&g.province===scope).map(g=>({id:g.id,title:g.title,articlePath:g.articlePath,note:scopeLabel(topic,g.id)}))]})).filter(g=>g.guides.length);
 return [...national,...grouped];
}
