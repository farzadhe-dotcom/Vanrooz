import type { BrowseState } from "./browse";

export type ImmigrationGuide = {
  id: string;
  title: string;
  source: string;
  note?: string;
  articlePath?: string;
};

const ircc = "https://www.canada.ca/en/immigration-refugees-citizenship/services/";
const ee = ircc + "immigrate-canada/express-entry/who-can-apply.html";
export const immigrationGuideTitle = "راهنمای مهاجرت به کانادا";
export const immigrationGuideIntro = "راهنمای فارسی مسیرهای فدرال، منطقه‌ای و برنامه‌های استانی بریتیش کلمبیا، انتاریو و آلبرتا. برای مطالعه شرایط، مدارک و مراحل اقدام روی هر عنوان بزنید. مجوز کار، تحصیل یا سفر به‌خودی‌خود اقامت دائم نیست.";
export const immigrationGuidePath = (id: string) => "/guides/immigration/" + encodeURIComponent(id);
const guideIndex: { title: string; guides: ImmigrationGuide[] }[] = [
  {
    title: "مسیرهای اقامت دائم",
    guides: [
      { id: "federal-skilled-worker", title: "نیروی متخصص فدرال (FSW)؛ اکسپرس انتری", source: ee },
      { id: "federal-skilled-trades", title: "مشاغل فنی و حرفه‌ای فدرال (FST)", source: ee },
      { id: "canadian-experience", title: "کلاس تجربه کانادایی (CEC)", source: ee, note: "نیازمند سابقه کار واجد شرایط در کانادا" },
      { id: "provincial-nominees", title: "برنامه‌های نامزدی استانی (PNP)", source: ircc + "immigrate-canada/provincial-nominees.html" },
      { id: "atlantic", title: "برنامه مهاجرت آتلانتیک (AIP)", source: ircc + "immigrate-canada/atlantic-immigration.html" },
      { id: "rural", title: "مهاجرت به جوامع کوچک و روستایی (RCIP)", source: ircc + "immigrate-canada/rural-franco-pilots/rural-immigration-program.html", note: "گذار به برنامه دائمی از ۱ ژانویه ۲۰۲۷" },
      { id: "francophone-community", title: "مهاجرت به جوامع فرانسوی‌زبان (FCIP)", source: ircc + "immigrate-canada/rural-franco-pilots/franco-immigration.html" },
      { id: "quebec-skilled", title: "انتخاب نیروی متخصص کبک (PSTQ)", source: "https://www.quebec.ca/en/immigration/permanent/skilled-workers/skilled-worker-selection-program" },
    ],
  },
  {
    title: "کار و تحصیل؛ اقامت موقت",
    guides: [
      { id: "study-permit", title: "پذیرش تحصیلی و مجوز تحصیل (Study Permit)", source: ircc + "study-canada/study-permit/eligibility.html" },
      { id: "pgwp", title: "مجوز کار پس از تحصیل (PGWP)", source: ircc + "study-canada/work/after-graduation.html", note: "برای فارغ‌التحصیلان واجد شرایط" },
      { id: "lmia", title: "پیشنهاد شغلی و مجوز کار با LMIA", source: ircc + "work-canada/employer-specific.html" },
      { id: "imp", title: "مجوز کار معاف از LMIA (IMP)", source: ircc + "work-canada/hire-temporary-foreign/international-mobility-program.html" },
      { id: "francophone-mobility", title: "مجوز کار فرانسوی‌زبانان خارج از کبک (Mobilité Francophone)", source: ircc + "work-canada/special-instructions/francophone-mobility/eligibility.html" },
      { id: "spousal-work-permit", title: "مجوز کار همسر دانشجو یا نیروی کار واجد شرایط", source: "https://www.canada.ca/en/immigration-refugees-citizenship/news/notices/changes-open-work-permits-family-members-temporary-residents.html" },
    ],
  },
  {
    title: "کارآفرینی و کسب‌وکار",
    guides: [
      { id: "entrepreneur", title: "کارآفرینی بریتیش کلمبیا؛ راه‌اندازی یا خرید کسب‌وکار (BC PNP)", source: "https://www.welcomebc.ca/immigrate-to-b-c/for-entrepreneurs-and-businesses" },
    ],
  },
  {
    title: "خانواده و سفر",
    guides: [
      { id: "family-sponsorship", title: "اسپانسرشیپ همسر، شریک زندگی و فرزندان وابسته", source: ircc + "immigrate-canada/family-sponsorship.html", note: "مسیر اقامت دائم" },
      { id: "visitor-visa", title: "ویزای دیدار و گردشگری (Visitor Visa)", source: ircc + "visit-canada/eligibility.html", note: "اقامت موقت؛ مجوز کار نیست" },
      { id: "super-visa", title: "سوپر ویزای والدین و پدربزرگ و مادربزرگ", source: ircc + "visit-canada/parent-grandparent-super-visa.html", note: "اقامت موقت، نه اقامت دائم" },
    ],
  },
  {
    title: "ویژه ایرانیان حاضر در کانادا",
    guides: [
      { id: "iran-special-measures", title: "تمدید مجوز کار تحت تدابیر ویژه ایرانیان", source: ircc + "iran.html", note: "فقط دارندگان مجوز کار واجد شرایط در داخل کانادا؛ نه مسیر ورود از ایران" },
    ],
  },
];

export const immigrationGuideGroups = guideIndex.map(group => ({...group, guides: group.guides.map(guide => ({...guide, articlePath: immigrationGuidePath(guide.id)}))}));
export const allImmigrationGuides = immigrationGuideGroups.flatMap(group => group.guides);
export const getImmigrationGuide = (id:string) => allImmigrationGuides.find(guide => guide.id === id);

export const showImmigrationGuides = (s: BrowseState) =>
  s.topic === "immigration" && s.city === "all" && !s.day && !s.q && s.page === 1;
