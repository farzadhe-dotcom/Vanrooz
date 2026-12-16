import type {LifeGuideContent} from "./life-guide-content";
const section=(heading:string,...items:string[])=>({heading,items});
const source=(label:string,url:string)=>({label,url});
const bcAct=source("B.C. — Employment Standards Act","https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/96113_01");
const bcWork=source("B.C. — Working in British Columbia (information sheet)","https://www2.gov.bc.ca/assets/gov/employment-business-and-economic-development/employment-standards-workplace-safety/employment-standards/factsheets-pdfs/working_in_bc_infosheet.pdf");
const firstJob=source("FCAC — Starting your first job","https://www.canada.ca/en/financial-consumer-agency/services/first-job.html");
const taxFile=source("CRA — How to file a personal income tax return","https://www.canada.ca/en/services/taxes/income-tax/personal-income-tax/how-file.html");
const taxNew=source("CRA — Taxes made simple for newcomers to Canada","https://www.canada.ca/en/revenue-agency/news/newsroom/tax-tips/tax-tips-2026/tax-tip-taxes-made-simple-newcomers-canada.html");
const businessStart=source("Government of Canada — Starting a business","https://www.canada.ca/en/services/business/start.html");
const selfIncome=source("CRA — Small businesses and self-employed income","https://www.canada.ca/en/revenue-agency/services/tax/businesses/small-businesses-self-employed-income.html");
export const economyGuideContent:Record<string,LifeGuideContent>={
"job-search":{
 intro:"پیدا کردن کار در کانادا معمولاً به ترکیبی از شناخت بازار محلی، آماده‌کردن مدارک، جست‌وجوی هدفمند و شبکه‌سازی نیاز دارد. Job Bank یکی از منابع رسمی برای شناخت مشاغل و آگهی‌های استخدام است.",
 sections:[
 section("پیش از درخواست","وضعیت مجوز کار و محدودیت‌های آن را بررسی کنید. اگر شغل به مجوز حرفه‌ای نیاز دارد، شرایط استان محل کار را جداگانه بخوانید. برای آغاز اشتغال قانونی معمولاً شماره SIN نیز لازم است."),
 section("جست‌وجوی هدفمند در Job Bank","عنوان شغلی انگلیسی یا فرانسوی، شهر، نوع قرارداد، شیفت و دستمزد را جست‌وجو کنید. شرح وظایف را با مهارت‌های واقعی خود مقایسه کنید و در صورت نیاز عنوان‌های شغلی نزدیک را هم بررسی کنید.","آگهی‌های وب‌سایت خود شرکت‌ها و مراکز خدمات اشتغال محلی را هم ببینید. برای کارفرمایان معتبر درخواست متناسب بفرستید و تاریخ و نتیجه هر درخواست را ثبت کنید."),
 section("آمادگی برای ورود به بازار کار","رزومه کوتاه و روشن، مدارک مرتبط، نمونه کار و فهرست معرف‌ها را آماده کنید. در مراکز خدمات تازه‌واردان ممکن است کارگاه‌های رزومه، تمرین مصاحبه و معرفی منابع کاریابی وجود داشته باشد؛ شرایط پذیرش متفاوت است."),
 section("پرهیز از کلاهبرداری","پیشنهاد استخدام را از مسیر رسمی شرکت تأیید کنید. قبل از احراز اعتبار کارفرما، پول، کد بانکی یا اطلاعات حساس نفرستید و به وعده شغل یا اقامت دائم تضمینی اعتماد نکنید.")
 ],sources:[source("Job Bank — Find a job in Canada as a newcomer","https://www.jobbank.gc.ca/findajob/newcomers"),source("Job Bank — Find a job","https://www.jobbank.gc.ca/landing-job-seekers.xhtml")]
},
"resume-interview":{
 intro:"رزومه کانادایی باید به کارفرما کمک کند در زمان کوتاه تجربه، مهارت و دستاوردهای مرتبط با موقعیت شغلی را ببیند. کاورلتر و آمادگی برای مصاحبه این تصویر را کامل می‌کنند.",
 sections:[
 section("ساختار رزومه","نام، اطلاعات تماس حرفه‌ای، خلاصه کوتاه مهارت، سابقه شغلی، تحصیلات و گواهی‌های مرتبط را به ترتیب خوانا بنویسید. معمولاً عکس، سن، وضعیت تأهل، شماره SIN و اطلاعات شخصی غیرضروری در رزومه لازم نیست."),
 section("تطبیق با آگهی","شرح وظایف آگهی را مطالعه کنید و تجربه‌های مرتبط را برجسته کنید. به‌جای فهرست کلی مسئولیت‌ها، نمونه‌های مشخص از نتیجه کار، ابزارهای مورد استفاده و دستاوردهای واقعی بنویسید. اعداد و ادعاها باید قابل توضیح باشند.","برای هر نوع شغل، بخش خلاصه و مهارت‌ها را متناسب کنید. از قالب ساده و فایل خوانا استفاده کنید و غلط‌های نگارشی و اطلاعات تماس را کنترل کنید."),
 section("کاورلتر و درخواست","در چند بند کوتاه بگویید چرا به همین موقعیت علاقه دارید و کدام تجربه‌تان نیاز کارفرما را پوشش می‌دهد. به جای ارسال متن یکسان به همه، نام شرکت و شرایط آگهی را لحاظ کنید."),
 section("مصاحبه","درباره شرکت تحقیق کنید و برای معرفی خود، شرح یک چالش کاری و نمونه همکاری تیمی آماده باشید. برای سؤال‌های رفتاری، موقعیت، اقدام و نتیجه را روشن بیان کنید. درباره شیفت، آموزش، انتظارات و مراحل بعدی سؤال بپرسید.")
 ],sources:[source("Job Bank — How to write a good resume","https://www.jobbank.gc.ca/findajob/resources/write-good-resume"),source("Job Bank — How do I apply for a job?","https://www.on.jobbank.gc.ca/findajob/resources/apply-for-jobs")]
},
"credential-recognition":{
 intro:"مدرک دانشگاهی یا حرفه‌ای ایران ممکن است برای ادامه تحصیل، استخدام یا دریافت مجوز حرفه‌ای در کانادا نیاز به ارزیابی داشته باشد. نوع ارزیابی به هدف و استان بستگی دارد.",
 sections:[
 section("تفاوت ارزیابی تحصیلی و مجوز حرفه‌ای","Educational Credential Assessment یا ECA در برخی فرایندهای مهاجرت، سطح تحصیلات خارجی را با معیار کانادا مقایسه می‌کند. این ارزیابی به‌خودی‌خود اجازه اشتغال در حرفه دارای مجوز، مانند بعضی حرفه‌های سلامت یا مهندسی، نیست."),
 section("مشاغل دارای مقررات","ابتدا تعیین کنید شغل موردنظر در استان تنظیم‌شده است یا خیر. از نهاد تنظیم‌کننده حرفه یا کارفرما بپرسید کدام مدرک، آزمون، سابقه، زبان یا آموزش تکمیلی را می‌پذیرد.","برای شغل‌های غیرتنظیم‌شده، تصمیم درباره پذیرش سابقه و مدرک معمولاً با کارفرماست؛ ممکن است نمونه کار یا تجربه عملی اهمیت بیشتری داشته باشد."),
 section("مدارک موردنیاز","دانشنامه، ریزنمرات، گواهی سابقه کار و مدارک هویتی را طبق دستور نهاد مقصد تهیه کنید. پیش از ترجمه یا ارسال مدارک، درباره روش ارسال مستقیم از دانشگاه، ترجمه رسمی و هزینه ارزیابی سؤال کنید."),
 section("برنامه‌ریزی مسیر","امکان کار در موقعیت‌های مرتبطِ بدون نیاز به مجوز را تا زمان طی مراحل بررسی کنید. خدمات شناخت مدارک خارجی و راهنمایی شغلی می‌توانند مسیر مناسب را توضیح دهند، اما پذیرش نهایی تضمین نمی‌شود.")
 ],sources:[source("ESDC — Foreign Credential Recognition","https://www.canada.ca/en/employment-social-development/programs/foreign-credential-recognition.html"),source("IRCC — Does an ECA mean I can be licensed in a regulated profession?","https://www.ircc.canada.ca/english/helpcentre/answer.asp?qnum=683&top=29"),source("IRCC — Welcome to Canada: Foreign Credential Recognition","https://www.canada.ca/content/dam/ircc/documents/pdf/english/corporate/publications-manuals/welcome-to-canada_fcr_e_2023.pdf")]
},
"apprenticeship":{
 intro:"کارآموزی رسمی (Apprenticeship) یکی از مسیرهای ورود به مشاغل فنی کاناداست. در بریتیش کلمبیا، SkilledTradesBC اطلاعات ثبت‌نام، آموزش و گواهی مهارت را ارائه می‌دهد.",
 sections:[
 section("انتخاب حرفه","شرح وظایف و شرایط حرفه‌هایی مانند برق، لوله‌کشی، مکانیک، جوشکاری و نجاری را ببینید. مدت آموزش، ساعت کار عملی، آزمون و الزام قانونی گواهی می‌تواند برای هر حرفه متفاوت باشد."),
 section("ورود به مسیر کارآموزی","در مسیر معمول، کارآموز با یک حامی یا کارفرمای واجد شرایط ثبت‌نام می‌کند و در کنار کار عملی، دوره‌های آموزش فنی را می‌گذراند. برنامه رسمی همان حرفه را مطالعه کنید و درباره حمایت کارفرما، دستمزد و ثبت ساعات سؤال کنید."),
 section("سابقه کار خارج از کانادا","افراد باتجربه ممکن است بتوانند از مسیر ارزیابی سابقه و شرکت در آزمون گواهی اقدام کنند. مدارک ساعت کار، دامنه وظایف و معرف‌های قابل استعلام آماده کنید. SkilledTradesBC شرایط را بررسی می‌کند؛ داشتن سابقه به‌تنهایی تضمین پذیرش نیست."),
 section("Red Seal چیست؟","تأییدیه Red Seal در حرفه‌های مشمول، نشان می‌دهد فرد استاندارد بین‌استانی تعیین‌شده را برآورده کرده است. مسیر دریافت آن به حرفه، شرایط آزمون و مقررات استانی وابسته است. برای هزینه، مدارک و نوبت آزمون به منبع رسمی مراجعه کنید.")
 ],sources:[source("SkilledTradesBC — Register your apprenticeship","https://skilledtradesbc.ca/register-your-apprenticeship"),source("SkilledTradesBC — Challenge a skilled trade","https://skilledtradesbc.ca/challenge-skilled-trade"),source("SkilledTradesBC — Challenge a certification exam","https://skilledtradesbc.ca/challenge-certification-exam")]
},
"employment-standards":{
 intro:"قانون استانداردهای اشتغال B.C. حداقل‌هایی برای بیشتر کارکنان تحت صلاحیت استانی تعیین می‌کند. کارگاه‌های تحت قوانین فدرال، برخی حرفه‌ها، قراردادهای جمعی و استثناها ممکن است قواعد متفاوتی داشته باشند.",
 sections:[
 section("دستمزد و ساعات کار","حداقل دستمزد ممکن است سالانه تغییر کند. نرخ فعلی و استثناهای شغلی را از Employment Standards بررسی کنید. در قرارداد، نرخ حقوق، شیفت، نوع اشتغال و روش محاسبه دستمزد را روشن کنید."),
 section("اضافه‌کاری","در مقررات معمول B.C.، بیش از ۸ ساعت در روز تا ۱۲ ساعت با نرخ یک‌ونیم برابر و بیش از ۱۲ ساعت با نرخ دو برابر محاسبه می‌شود؛ قواعد اضافه‌کاری هفتگی و استثناهایی مانند توافق میانگین‌گیری ساعات نیز وجود دارد. ساعت ورود، خروج و استراحت را ثبت کنید."),
 section("مرخصی و تعطیلات","کارکنان واجد شرایط پس از یک سال معمولاً حداقل دو هفته مرخصی سالانه و پس از پنج سال سه هفته دارند. حق مرخصی، پرداخت آن، تعطیلات رسمی و انواع مرخصی حمایت‌شده شرایط جداگانه دارند. قرارداد ممکن است مزایای بیشتری از حداقل قانونی بدهد."),
 section("در صورت اختلاف","ابتدا قرارداد، فیش حقوق و ثبت ساعات را بررسی و درخواست توضیح کتبی کنید. اگر موضوع حل نشد، از Employment Standards Branch یا اتحادیه در صورت پوشش کمک بگیرید. مهلت‌های شکایت و مقررات مربوط به شغل خود را بررسی کنید.")
 ],sources:[bcAct,bcWork,source("B.C. — Employment Standards","https://www.gov.bc.ca/employmentstandards")]
},
"pay-stub":{
 intro:"فیش حقوقی (Pay stub) مبلغ حقوق قبل از کسورات، مبلغ برداشت‌شده و مبلغ خالص واریزی را نشان می‌دهد. بررسی منظم فیش به شناسایی خطا و برنامه‌ریزی مالی کمک می‌کند.",
 sections:[
 section("درآمد ناخالص و خالص","Gross pay مبلغ مزد و پرداخت‌های ثبت‌شده قبل از کسورات است. Net pay مبلغی است که پس از کسر مبالغ مربوط دریافت می‌کنید. ساعات معمول، نرخ، اضافه‌کاری، پاداش و پرداخت مرخصی را با ساعات واقعی مقایسه کنید."),
 section("کسورات رایج","مالیات بر درآمد، سهم CPP (یا QPP در کبک) و حق بیمه EI از کسورات معمول حقوق‌اند. مبلغ آنها با درآمد، سال مالیاتی، استان و شرایط اشتغال تغییر می‌کند.","کسورات دیگری مانند حق عضویت اتحادیه یا بیمه مزایای کارکنان ممکن است طبق مقررات یا مجوز معتبر وجود داشته باشد. گرفتن هزینه‌های کسب‌وکار از کارکنان در اشتغال مشمول قانون B.C. محدودیت قانونی دارد."),
 section("اسناد و اطلاعات سالانه","فیش‌ها و T4 را حفظ کنید. T4 خلاصه درآمد و کسورات مربوط به سال مالیاتی است و برای اظهارنامه استفاده می‌شود. فرم‌های مالیاتی TD1 می‌توانند در تعیین کسر مالیات از حقوق نقش داشته باشند."),
 section("اصلاح اشتباه","اگر ساعت‌ها، نرخ اضافه‌کاری یا کسورات ناشناخته‌اند، با payroll یا منابع انسانی تماس بگیرید و توضیح کتبی بخواهید. پیش از تأیید اصلاح، با ثبت ساعات و قرارداد مقایسه کنید.")
 ],sources:[firstJob,bcAct,source("CRA — Calculate payroll deductions and contributions","https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll/calculating-deductions.html")]
},
"termination":{
 intro:"پایان همکاری می‌تواند به صورت استعفا، پایان قرارداد، تعدیل نیرو یا اخراج باشد. حق دریافت اخطار، جبران خدمت و مزایا به علت و نوع اشتغال و قوانین قابل اعمال بستگی دارد. این راهنما درباره استانداردهای اشتغال استانی B.C. است.",
 sections:[
 section("اخطار یا جبران خدمت","در شرایط معمول قانون B.C.، پس از سه ماه اشتغال پیوسته حداقل یک هفته، پس از یک سال دو هفته، و پس از سه سال سه هفته به‌اضافه یک هفته برای هر سال اضافه تا سقف هشت هفته جبران یا اخطار تعیین شده است. استثناهایی مانند استعفا و اخراج با دلیل موجه وجود دارد."),
 section("تسویه‌حساب","حقوق پرداخت‌نشده، اضافه‌کاری، مرخصی قابل پرداخت و جبران قانونی در صورت تعلق را کنترل کنید. درخواست Record of Employment یا ROE را برای فرایند EI پیگیری کنید. مهلت پرداخت نهایی به نحوه پایان کار بستگی دارد."),
 section("پیش از امضای توافق","نامه خاتمه همکاری، پیشنهاد تسویه، هرگونه تعهد یا اسقاط حق را با دقت بخوانید. حداقل استانداردهای استانی الزاماً تمام حقوق احتمالی طبق قرارداد یا حقوق عرفی نیستند. در صورت ابهام، مشاوره حقوقی مستقل بگیرید."),
 section("پیگیری و برنامه بعدی","اگر عضو اتحادیه هستید، با نماینده آن مشورت کنید. برای حقوق قانونی از Employment Standards راهنمایی بگیرید و در صورت واجد شرایط بودن فوراً درخواست EI بدهید؛ دریافت جبران پایان کار لزوماً به معنی دریافت فوری EI نیست.")
 ],sources:[bcAct,bcWork,source("Service Canada — Apply for EI regular benefits","https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html")]
},
"workplace-safety":{
 intro:"WorkSafeBC در بریتیش کلمبیا خدمات پیشگیری از آسیب شغلی، بررسی شرایط ناایمن و رسیدگی به درخواست‌های خسارت ناشی از کار را ارائه می‌کند. ایمنی مسئولیت کارگر، سرپرست و کارفرماست.",
 sections:[
 section("پیشگیری و آموزش","قبل از کار با تجهیزات، مواد یا انجام وظیفه جدید، روش ایمن، آموزش و تجهیزات حفاظت لازم را بررسی کنید. خطرات و مشکلات دستگاه را به سرپرست گزارش دهید و بدون آموزش یا مجوز لازم از تجهیزات استفاده نکنید."),
 section("کار ناایمن","طبق فرایند WorkSafeBC، اگر دلیل معقول برای باور به خطر غیرموجه وجود دارد، کار را متوقف و فوراً به سرپرست یا کارفرما اطلاع دهید. کارفرما باید موضوع را بررسی کند؛ در صورت حل‌نشدن، مراحل رسمی با مشارکت نماینده کارگران و در نهایت WorkSafeBC دنبال می‌شود."),
 section("آسیب یا بیماری ناشی از کار","در صورت خطر فوری یا آسیب جدی، کمک اضطراری بگیرید. موضوع را به کارفرما و طبق فرایند WorkSafeBC گزارش کنید و هنگام مراجعه به درمانگر بگویید مشکل مربوط به محیط کار است. حتی بدون غیبت از کار ممکن است گزارش لازم باشد."),
 section("مستندسازی و پیگیری","تاریخ، محل، شرح واقعه، شاهدان، گزارش‌ها و مدارک پزشکی مرتبط را نگه دارید. درخواست خسارت و تعیین پوشش بر اساس قوانین و بررسی پرونده انجام می‌شود؛ تأیید از پیش تضمین نمی‌شود.")
 ],sources:[source("WorkSafeBC — Refusing unsafe work","https://www.worksafebc.com/en/health-safety/create-manage/rights-responsibilities/refusing-unsafe-work"),source("WorkSafeBC — Report a workplace injury or disease","https://www.worksafebc.com/en/claims/report-workplace-injury-illness"),source("WorkSafeBC — How workers report an injury","https://www.worksafebc.com/en/claims/report-workplace-injury-illness/how-workers-report-workplace-injury-illness")]
},
"employment-insurance":{
 intro:"Employment Insurance یا EI می‌تواند به بعضی افراد که شغل بیمه‌پذیر خود را بدون تقصیر خود از دست داده‌اند، کمک درآمدی موقت ارائه کند. EI عادی با مزایای بیماری، زایمان و مراقبت از خانواده متفاوت است.",
 sections:[
 section("شرایط کلی","متقاضی معمولاً باید سابقه اشتغال بیمه‌پذیر، ساعات کافی در دوره واجد شرایط، قطع کار و درآمد طبق الزامات، آمادگی و توان کار و جست‌وجوی فعال شغل داشته باشد. تعداد ساعات موردنیاز می‌تواند با منطقه و وضعیت پرونده تغییر کند."),
 section("از دست دادن کار یا استعفا","تعدیل نیرو یا پایان بعضی قراردادها ممکن است واجد شرایط باشد. استعفا بدون دلیل موجه یا اخراج ناشی از سوءرفتار ممکن است باعث رد درخواست شود. Service Canada شرایط واقعی پرونده را ارزیابی می‌کند."),
 section("درخواست به‌موقع","به محض توقف کار درخواست آنلاین بدهید؛ لازم نیست برای دریافت Record of Employment صبر کنید. تأخیر بیش از چهار هفته پس از آخرین روز کار می‌تواند باعث از دست رفتن مزایا شود. اطلاعات اشتغال، شماره SIN و مشخصات پرداخت را آماده کنید."),
 section("پس از درخواست","گزارش‌های دوره‌ای، درآمد حاصل از کار و وضعیت آمادگی برای استخدام را مطابق دستور اعلام کنید. مبلغ و مدت پرداخت با سابقه درآمد، ساعات و مقررات تعیین می‌شود. در صورت رد درخواست، مسیر رسمی بازبینی تصمیم را بررسی کنید.")
 ],sources:[source("Service Canada — EI regular benefits: Eligibility","https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/eligibility.html"),source("Service Canada — EI regular benefits: Apply","https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/apply.html")]
},
"income-tax":{
 intro:"مالیات بر درآمد کانادا بر اساس وضعیت اقامت مالیاتی، درآمد و سایر شرایط محاسبه می‌شود. تازه‌واردان باید وضعیت مالیاتی خود را جدا از نوع ویزا یا مجوز مهاجرتی بررسی کنند.",
 sections:[
 section("چه کسانی اظهارنامه می‌دهند؟","اگر باید مالیات بپردازید، درخواست بازپرداخت یا دریافت برخی اعتبارها و کمک‌هزینه‌ها دارید، ثبت اظهارنامه اهمیت دارد. مقیمان مالیاتی کانادا معمولاً درآمد مشمول مالیات خود را طبق قواعد مربوط به دوره اقامت اعلام می‌کنند؛ درآمد و دارایی خارج کانادا ممکن است الزامات خاصی داشته باشد."),
 section("آماده کردن مدارک","شماره SIN، فیش T4، T4A، اسناد سایر درآمدها، رسیدهای هزینه‌های قابل ادعا و اطلاعات خانوادگی را جمع‌آوری کنید. خوداشتغالان باید اسناد درآمد و هزینه کسب‌وکار را هم نگه دارند."),
 section("مهلت و روش ارسال","مهلت عادی اظهارنامه سال ۲۰۲۶ برای بیشتر افراد ۳۰ آوریل ۲۰۲۷ است. برای خوداشتغالان و بعضی همسران آنها مهلت ارسال متفاوت است، اما مهلت پرداخت بدهی مالیاتی معمولاً همان موعد عمومی است.","از نرم‌افزار مورد تأیید CRA، روش‌های مجاز ارسال یا متخصص مالیاتی استفاده کنید. برخی افراد کم‌درآمد با وضعیت ساده از خدمات رایگان مالیاتی برخوردار می‌شوند."),
 section("پس از ثبت","Notice of Assessment نشان می‌دهد CRA اظهارنامه شما را چگونه ارزیابی کرده است. آن را با اطلاعات خود مقایسه، برای مزایا و سقف حساب‌های ثبت‌شده نگه دارید و در صورت خطا از روش رسمی اصلاح استفاده کنید.")
 ],sources:[taxNew,taxFile,source("CRA — Personal income tax due dates and payment dates","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/important-dates-individuals.html")]
},
"tax-benefits":{
 intro:"دولت کانادا و استان‌ها برای بعضی خانوارهای واجد شرایط اعتبارهای مالیاتی و کمک‌هزینه ارائه می‌کنند. مبلغ و شرایط به درآمد خانوار، سن، فرزندان، اقامت مالیاتی و وضعیت قانونی بستگی دارد.",
 sections:[
 section("برنامه‌های رایج","Canada Child Benefit یا CCB برای برخی خانواده‌های واجد شرایط دارای فرزند زیر ۱۸ سال است. Canada Groceries and Essentials Benefit از ژوئیه ۲۰۲۶ جایگزین GST/HST credit شده است. Canada Workers Benefit نیز برای برخی شاغلان با درآمد پایین است."),
 section("شرایط تازه‌واردان","دسترسی به همه برنامه‌ها صرفاً با ورود به کانادا یا داشتن SIN ایجاد نمی‌شود. وضعیت اقامت مالیاتی و مهاجرتی، مسئولیت مراقبت از فرزند و مدت حضور در کانادا ممکن است مهم باشد. شرایط هر برنامه را جداگانه بررسی کنید."),
 section("اقدام و اظهارنامه مالیاتی","بعضی تازه‌واردان می‌توانند قبل از اولین اظهارنامه برای کمک‌هزینه اقدام کنند. فرم‌های لازم و مدارک وضعیت و درآمد خانوار را طبق CRA ارائه دهید. برای تداوم بسیاری از پرداخت‌ها، فرد و همسر در صورت وجود باید هر سال اظهارنامه بدهند، حتی با درآمد کم یا صفر."),
 section("تغییر وضعیت","ازدواج، جدایی، تولد فرزند، خروج از کانادا یا تغییر وضعیت خانوار را به CRA اعلام کنید. برآوردهای آنلاین تضمین مبلغ نیستند؛ Notice of Determination و صفحه رسمی برنامه را بررسی کنید.")
 ],sources:[source("CRA — Overview of child and family benefits","https://www.canada.ca/en/revenue-agency/services/child-family-benefits.html"),source("CRA — GST/HST credit and successor benefit","https://www.canada.ca/en/revenue-agency/services/child-family-benefits/goods-services-tax-harmonized-sales-tax-gst-hst-credit.html"),taxNew]
},
"budget-debt":{
 intro:"بودجه‌بندی کمک می‌کند هزینه‌های ضروری، بدهی‌ها و اهداف مالی را با درآمد واقعی هماهنگ کنید. زندگی در شهرهای مختلف کانادا هزینه‌های متفاوتی دارد، بنابراین بودجه باید شخصی و قابل بازبینی باشد.",
 sections:[
 section("درآمد قابل استفاده","حقوق خالص، درآمد جانبی و پرداخت‌های قابل اتکا را جداگانه ثبت کنید. درآمد متغیر را قطعی فرض نکنید و برای مالیات و هزینه‌های کار مستقل نیز مبلغ مناسب در نظر بگیرید."),
 section("ثبت مخارج","اجاره یا وام مسکن، قبوض، حمل‌ونقل، غذا، بیمه و پرداخت‌های بدهی را از هزینه‌های اختیاری جدا کنید. صورت‌حساب‌های چند ماه را مرور کنید تا هزینه‌های سالانه مانند تمدید بیمه یا تعمیرات را نیز ببینید."),
 section("ذخیره اضطراری و بدهی","در صورت امکان، به‌تدریج برای مخارج غیرمنتظره ذخیره نقدشونده بسازید. حداقل پرداخت‌های بدهی و تاریخ سررسید را رعایت کنید و نرخ بهره، کارمزد و جریمه را هنگام انتخاب روش بازپرداخت مقایسه کنید.","اگر پرداخت بدهی دشوار شده، پیش از ایجاد بدهی پرهزینه جدید با مؤسسه مالی یا مرکز مشاوره معتبر تماس بگیرید."),
 section("بازبینی ماهانه","بودجه را با تغییر درآمد، افزایش اجاره یا مخارج خانوار اصلاح کنید. هدف‌های کوتاه و بلندمدت را جدا کنید و پیش از سرمایه‌گذاری، ریسک، دسترسی به پول و تناسب با شرایط خود را بسنجید.")
 ],sources:[source("FCAC — Making a budget","https://www.canada.ca/en/financial-consumer-agency/services/make-budget.html"),source("FCAC — Setting up an emergency fund","https://www.canada.ca/en/financial-consumer-agency/services/savings-investments/setting-up-emergency-funds.html"),source("FCAC — Limiting future debt","https://www.canada.ca/en/financial-consumer-agency/services/debt/limiting-debt.html")]
},
"pensions":{
 intro:"در کانادا برنامه CPP و OAS دو پایه متفاوت از بازنشستگی دولتی هستند. CPP معمولاً بر مشارکت در دوره کار متکی است؛ OAS بیشتر به سن، مدت اقامت و شرایط قانونی وابسته است.",
 sections:[
 section("CPP","افرادی که بیرون از کبک در اشتغال مشمول کار می‌کنند معمولاً طبق درآمد سهم CPP می‌پردازند؛ کارفرما نیز سهم مربوط را پرداخت می‌کند. افراد خوداشتغال معمولاً هر دو سهم را خود می‌پردازند. در کبک برنامه QPP وجود دارد."),
 section("شرایط CPP بازنشستگی","برای شروع مستمری بازنشستگی CPP باید دست‌کم ۶۰ سال سن و حداقل یک مشارکت معتبر داشته باشید. مبلغ به سابقه مشارکت، درآمد و سن شروع بستگی دارد؛ انتخاب زمان آغاز می‌تواند مبلغ ماهانه را تغییر دهد."),
 section("OAS","برای OAS باید حداقل ۶۵ سال سن داشته باشید. اگر در کانادا ساکن هستید، معمولاً باید هنگام تأیید، شهروند یا مقیم قانونی باشید و از ۱۸سالگی حداقل ده سال در کانادا سکونت کرده باشید؛ برای خارج کانادا و بعضی توافق‌های بین‌المللی شرایط متفاوت است."),
 section("برآورد و برنامه‌ریزی","سوابق و برآورد CPP را از حساب My Service Canada بررسی کنید. میزان OAS نیز ممکن است با مدت اقامت و درآمد تغییر کند. این برنامه‌ها جایگزین قطعی تمام درآمد دوران کار نیستند؛ سایر پس‌انداز و مزایای بازنشستگی را هم بررسی کنید.")
 ],sources:[source("Service Canada — CPP retirement pension eligibility","https://www.canada.ca/en/services/benefits/publicpensions/cpp/eligibility.html"),source("Service Canada — CPP contributions","https://www.canada.ca/en/services/benefits/publicpensions/cpp/contributions.html"),source("Service Canada — OAS eligibility","https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/eligibility.html")]
},
"tfsa":{
 intro:"TFSA حساب ثبت‌شده‌ای است که درآمد و برداشت سرمایه‌گذاری‌های واجد شرایط آن معمولاً در کانادا معاف از مالیات است. این حساب می‌تواند شامل پول نقد، سرمایه‌گذاری‌های مجاز و گزینه‌های با ریسک متفاوت باشد.",
 sections:[
 section("واجد شرایط بودن و سقف واریز","معمولاً فرد مقیم مالیاتی کانادا از سن ۱۸ سالگی ظرفیت واریز پیدا می‌کند. برای تازه‌واردان، سال مقیم مالیاتی شدن اهمیت دارد، نه فقط سال بازکردن حساب. شرایط سن افتتاح در استان نیز باید رعایت شود."),
 section("محاسبه ظرفیت","ظرفیت استفاده‌نشده سال‌های واجد شرایط، سقف سال جاری و برداشت‌های سال گذشته را با واریزهای انجام‌شده مقایسه کنید. سقف برای مجموع همه TFSAهای شخص است، نه برای هر بانک جداگانه. اطلاعات حساب CRA ممکن است با تأخیر به‌روز شود؛ سوابق خود را نیز بررسی کنید."),
 section("برداشت و واریز دوباره","مبلغ برداشت‌شده معمولاً در اول ژانویه سال بعد به ظرفیت بازمی‌گردد. واریز دوباره در همان سال فقط وقتی مجاز است که ظرفیت بازِ کافی وجود داشته باشد.","برای فرد غیرمقیم، واریز می‌تواند موجب مالیات ویژه شود و سال‌های غیرمقیمِ کامل ظرفیت جدید ایجاد نمی‌کنند. واریز اضافه نیز ممکن است مالیات داشته باشد."),
 section("انتخاب نوع سرمایه‌گذاری","TFSA نام چارچوب مالیاتی است، نه تضمین سود یا سرمایه. شرایط برداشت، کارمزد، ریسک و حمایت از سپرده را بررسی کنید. برای انتخاب متناسب با شرایط شخصی از متخصص واجد صلاحیت کمک بگیرید.")
 ],sources:[source("CRA — Before you contribute to a TFSA","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/before.html"),source("CRA — Calculate your TFSA contribution room","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/contributing/calculate-room.html"),source("CRA — Withdrawing from a TFSA","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/withdraw.html"),source("CRA — How non-residency affects your TFSA","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/non-resident.html")]
},
"rrsp":{
 intro:"Registered Retirement Savings Plan یا RRSP ابزاری برای پس‌انداز بازنشستگی است. واریز واجد شرایط می‌تواند درآمد مشمول مالیات را کاهش دهد، اما برداشت عادی معمولاً درآمد مشمول مالیات محسوب می‌شود.",
 sections:[
 section("ظرفیت مشارکت","سقف کسر RRSP بر اساس درآمد کاری سال قبل، محدودیت سالانه، ظرفیت استفاده‌نشده و تعدیل‌های بازنشستگی محاسبه می‌شود؛ معمولاً بخش مربوط به درآمد سال قبل ۱۸ درصد تا سقف مقرر است. اطلاعات شخصی را در Notice of Assessment یا حساب CRA ببینید."),
 section("واریز و اثر مالیاتی","واریز به RRSP لزوماً به معنی بازپرداخت مالیات به میزان کل مبلغ نیست. میزان کاهش مالیات به درآمد و شرایط پرونده بستگی دارد. بیش‌واریزی می‌تواند مالیات یا الزام گزارش‌دهی ایجاد کند."),
 section("برداشت","برداشت عادی معمولاً مشمول مالیات است، ممکن است مؤسسه مالی بخشی از مبلغ را هنگام برداشت کسر کند و ظرفیت معمولاً برنمی‌گردد. برنامه‌های خاص مانند Home Buyers’ Plan قواعد مستقل و تعهدات بازپرداخت دارند."),
 section("انتخاب متناسب","اهداف بلندمدت، نیاز به نقدینگی، نرخ مالیات فعلی و احتمالی آینده و کارمزد و ریسک سرمایه‌گذاری را بررسی کنید. برای تصمیم فردی، RRSP را با TFSA و دیگر گزینه‌ها مقایسه کنید؛ سود سرمایه‌گذاری تضمین‌شده نیست.")
 ],sources:[source("CRA — How contributions affect your RRSP deduction limit","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/contributions-affect-your-rrsp-prpp-deduction-limit.html"),source("CRA — Where to find your RRSP deduction limit","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/contributing-a-rrsp-prpp/where-you-find-your-rrsp-prpp-deduction-limit.html"),source("CRA — Tax rates on RRSP withdrawals","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/rrsps-related-plans/making-withdrawals/tax-rates-on-withdrawals.html")]
},
"fhsa":{
 intro:"First Home Savings Account یا FHSA برای افراد واجد شرایط خرید نخستین خانه طراحی شده است. واریز معمولاً قابلیت کسر مالیاتی دارد و برداشت واجد شرایط برای خانه می‌تواند معاف از مالیات باشد.",
 sections:[
 section("شرایط افتتاح حساب","متقاضی باید مقیم کانادا، در محدوده سنی مقرر و طبق تعریف CRA خریدار اولین خانه باشد. مالکیت و سکونت در خانه محل اقامت اصلی در سال جاری یا چهار سال تقویمی قبل و در بعضی شرایط مالکیت همسر می‌تواند مؤثر باشد؛ خانه خارج از کانادا هم ممکن است در بررسی منظور شود."),
 section("سقف واریز و انتقال","ظرفیت نخستین سال افتتاح FHSA معمولاً ۸ هزار دلار است و قواعد ظرفیت سال‌های بعد و سقف طول عمر وجود دارد. ظرفیت از سال افتتاح نخستین حساب ایجاد می‌شود. انتقال مستقیم از RRSP ظرفیت FHSA را مصرف می‌کند و کسر مالیاتی جدید ایجاد نمی‌کند."),
 section("برداشت برای خانه","برای برداشت معاف از مالیات، شرایط خرید خانه واجد شرایط و فرم‌های لازم را طبق CRA رعایت کنید. افتتاح حساب به‌خودی‌خود به معنی واجد شرایط بودن برای هر برداشت نیست. برداشت غیرواجد شرایط معمولاً مالیات دارد."),
 section("اگر خانه نخریدیم","برنامه محدودیت زمانی برای نگهداری حساب و قواعد بسته‌شدن دارد؛ انتقال واجد شرایط به RRSP یا RRIF ممکن است امکان‌پذیر باشد. پیش از افتتاح یا انتقال، جزئیات و سقف شخصی را بررسی کنید.")
 ],sources:[source("CRA — First Home Savings Account (FHSA)","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account.html"),source("CRA — Opening your FHSA","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/opening-your-fhsas.html"),source("CRA — Participating in your FHSA","https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/first-home-savings-account/contributing-your-fhsa.html")]
},
"starting-business":{
 intro:"راه‌اندازی کسب‌وکار در کانادا از شناخت بازار و ساختار حقوقی شروع می‌شود. ثبت اسم یا شرکت به‌تنهایی اجازه فعالیت همه مشاغل، مجوز مهاجرتی یا دریافت کمک مالی را تضمین نمی‌کند.",
 sections:[
 section("بررسی بازار و طرح کسب‌وکار","مشتریان هدف، رقبا، قیمت، هزینه مکان، تجهیزات، بیمه و جریان نقدی را بررسی کنید. پیش از قرارداد بلندمدت یا خرید سنگین، درآمد و مخارج ماه‌های اول را واقع‌بینانه برآورد کنید."),
 section("ساختار قانونی","مالکیت انفرادی (Sole proprietorship)، شراکت و شرکت ثبت‌شده (Corporation) آثار متفاوتی بر مسئولیت، حسابداری و مالیات دارند. برای انتخاب، وضعیت فعالیت و ریسک حقوقی را با متخصص بررسی کنید."),
 section("ثبت و مجوزها","ثبت نام یا شرکت نزد نهادهای مربوط به استان یا دولت فدرال، دریافت Business Number و حساب‌های برنامه CRA در صورت نیاز، و مجوز شهرداری و صنفی را بررسی کنید. ثبت فدرال ممکن است همچنان نیاز به ثبت استانی داشته باشد.","اگر وضعیت مهاجرتی موقت دارید، مجاز بودن فعالیت تجاری یا کار مستقل را طبق شرایط مجوز خود بررسی کنید."),
 section("اداره کسب‌وکار","برای درآمد و هزینه‌ها سیستم ثبت و نگهداری اسناد داشته باشید. نیاز به GST/HST، بیمه، payroll و پرداخت مالیات را ارزیابی کنید. از خدمات رسمی راهنمای کسب‌وکار و مشاوره مالیاتی استفاده کنید.")
 ],sources:[businessStart,source("Government of Canada — Registering a sole proprietorship or partnership","https://www.canada.ca/en/services/business/start/register-with-gov/register-sole-prop-partner.html"),source("CRA — Business registration","https://www.canada.ca/en/services/taxes/business-registration.html"),source("Government of Canada — Registering a corporation","https://www.canada.ca/en/services/business/start/register-with-gov/register-corp.html")]
},
"self-employed":{
 intro:"کار مستقل، فریلنسری و فعالیت برخی رانندگان پلتفرم می‌تواند تحت قواعد خوداشتغالی قرار بگیرد. وضعیت واقعی رابطه کاری و قوانین تعیین می‌کنند که شخص کارمند یا خوداشتغال است، نه صرفاً عنوان قراردادی.",
 sections:[
 section("تفاوت کارمند و خوداشتغال","در تشخیص وضعیت، عواملی مانند کنترل نحوه کار، مالکیت ابزار، امکان سود یا زیان و ماهیت رابطه بررسی می‌شوند. در صورت اختلاف می‌توان درباره تعیین وضعیت CPP/EI از CRA راهنمایی و درخواست رأی کرد."),
 section("ثبت درآمد و هزینه","درآمد همه مشتریان و پلتفرم‌ها، فاکتور، گزارش واریز، رسید مخارج و اسناد خودرو در صورت استفاده تجاری را نگه دارید. فقط هزینه‌های تجاری مجاز و سهم قابل قبول استفاده تجاری را طبق مقررات مطالبه کنید؛ هزینه شخصی به‌خودی‌خود قابل کسر نیست."),
 section("اظهارنامه و پرداخت‌ها","مالک انفرادی معمولاً درآمد و هزینه فعالیت را در اظهارنامه شخصی و فرم مربوط مانند T2125 گزارش می‌کند. ممکن است مالیات، سهم CPP خوداشتغالی و پرداخت اقساطی مطرح باشد. مهلت ارسال و پرداخت را جداگانه بررسی کنید."),
 section("GST/HST و مجوزها","بسته به میزان و نوع فروش، ثبت و وصول GST/HST ممکن است لازم باشد. حمل مسافر تجاری و تاکسی قواعد ویژه دارند. شرایط مجوز کار و مجوزهای صنفی یا بیمه مناسب فعالیت را نیز کنترل کنید.")
 ],sources:[selfIncome,source("CRA — Employment status: Employee or self-employed","https://www.canada.ca/en/revenue-agency/services/tax/canada-pension-plan-cpp-employment-insurance-ei-rulings/employee-self-employed.html"),source("CRA — Expenses section of form T2125","https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/sole-proprietorships-partnerships/report-business-income-expenses/completing-form-t2125/expenses-section-form-t2125.html")]
},
"gst-hst":{
 intro:"GST و HST مالیات فروش فدرال/هماهنگ‌شده بر بسیاری از کالاها و خدمات در کانادا هستند. وظیفه ثبت، دریافت و واریز مالیات برای کسب‌وکار به نوع فعالیت، میزان فروش و قواعد محل عرضه بستگی دارد.",
 sections:[
 section("چه زمانی ثبت لازم است؟","برای بسیاری از کسب‌وکارهای عرضه‌کننده کالا یا خدمات مشمول مالیات، عبور از سقف کسب‌وکار کوچک (معمولاً ۳۰ هزار دلار فروش مشمول با قواعد محاسبه دوره) می‌تواند الزام ثبت ایجاد کند. این رقم درآمد ناخالص مشمول است، نه سود پس از هزینه؛ نحوه محاسبه و زمان شروع را در CRA بررسی کنید."),
 section("استثنای تاکسی و حمل مسافر پلتفرمی","فعالیت تاکسی و حمل مسافر تجاری از طریق پلتفرم ممکن است حتی زیر سقف عرضه‌کننده کوچک الزام ثبت GST/HST داشته باشد. تحویل غذا یا کالا لزوماً همان قواعد ویژه حمل مسافر را ندارد؛ نوع فعالیت را مشخص کنید."),
 section("ثبت، فاکتور و گزارش","در صورت الزام یا انتخاب ثبت داوطلبانه واجد شرایط، حساب GST/HST را از طریق CRA ثبت کنید. نرخ مناسب بر اساس عرضه، صورتحساب، مستندات مالیات دریافتی و مالیات پرداختی واجد شرایط را نگه دارید.","GST/HST دریافتی را با درآمد قابل مصرف خود یکسان نگیرید. اظهارنامه و پرداخت را در دوره تعیین‌شده انجام دهید."),
 section("مالیات‌های استانی","در B.C. مالیات فروش استانی PST برای برخی کالاها و خدمات قواعد جداگانه دارد. نرخ، معافیت، ثبت و نحوه صورتحساب را برای استان و نوع کسب‌وکار بررسی کنید.")
 ],sources:[source("CRA — When to register for and start charging GST/HST","https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/when-register-charge.html"),source("CRA — Register as a rideshare driver or taxi operator","https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/business-registration/business-number-program-account/register-rideshare-taxi.html"),source("CRA — General Information for GST/HST Registrants","https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4022/general-information-gst-hst-registrants.html")]
}
};
