import type {ImageAsset} from "./schema";
// Original, symbolic SVG art for five published articles; never event photographs.
export const editorialIllustrations:Record<string,ImageAsset>={
  "2026-12-10-1c95cc160e8eea9e47": {
    "url": "https://parsivancouver.com/photos/editorial-investigation-langley.svg",
    "alt": "طرح مفهومی پرونده و ذره‌بین؛ تصویر مستند پرونده لنگلی نیست",
    "creator": "پارسی ونکوور / هوش مصنوعی",
    "sourceUrl": "https://parsivancouver.com/photos/editorial-investigation-langley.svg",
    "licence": "تصویرسازی اختصاصی با کمک ChatGPT",
    "licenceUrl": "https://parsivancouver.com/photos/editorial-investigation-langley.svg",
    "related": false,
    "changes": "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"
  },
  "2026-12-10-25b0573c4180b31c00": {
    "url": "https://parsivancouver.com/photos/editorial-cat-rescue-calgary.svg",
    "alt": "تصویرسازی نمادین خانه و گربه؛ تصویر گربه‌های واقعی حادثه نیست",
    "creator": "پارسی ونکوور / هوش مصنوعی",
    "sourceUrl": "https://parsivancouver.com/photos/editorial-cat-rescue-calgary.svg",
    "licence": "تصویرسازی اختصاصی با کمک ChatGPT",
    "licenceUrl": "https://parsivancouver.com/photos/editorial-cat-rescue-calgary.svg",
    "related": false,
    "changes": "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"
  },
  "2026-12-10-9da6d8063e9b49fb1d": {
    "url": "https://parsivancouver.com/photos/editorial-holiday-border-travel.svg",
    "alt": "طرح مفهومی چمدان و سفر؛ بدون نمایش سند هویتی واقعی",
    "creator": "پارسی ونکوور / هوش مصنوعی",
    "sourceUrl": "https://parsivancouver.com/photos/editorial-holiday-border-travel.svg",
    "licence": "تصویرسازی اختصاصی با کمک ChatGPT",
    "licenceUrl": "https://parsivancouver.com/photos/editorial-holiday-border-travel.svg",
    "related": false,
    "changes": "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"
  },
  "2026-12-10-a2ac6cd0c1730ce759": {
    "url": "https://parsivancouver.com/photos/editorial-road-worker-safety.svg",
    "alt": "طرح نمادین ایمنی کنار جاده و مخروط هشدار؛ نه تصویر مأمور یا حادثه",
    "creator": "پارسی ونکوور / هوش مصنوعی",
    "sourceUrl": "https://parsivancouver.com/photos/editorial-road-worker-safety.svg",
    "licence": "تصویرسازی اختصاصی با کمک ChatGPT",
    "licenceUrl": "https://parsivancouver.com/photos/editorial-road-worker-safety.svg",
    "related": false,
    "changes": "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"
  },
  "2026-12-10-dd4d0557ba65d5894a": {
    "url": "https://parsivancouver.com/photos/editorial-intersection-road-safety.svg",
    "alt": "نقشه گرافیکی نمادین تقاطع؛ بازسازی یا عکس محل واقعی تصادف نیست",
    "creator": "پارسی ونکوور / هوش مصنوعی",
    "sourceUrl": "https://parsivancouver.com/photos/editorial-intersection-road-safety.svg",
    "licence": "تصویرسازی اختصاصی با کمک ChatGPT",
    "licenceUrl": "https://parsivancouver.com/photos/editorial-intersection-road-safety.svg",
    "related": false,
    "changes": "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"
  }
};
export const editorialIllustrationUrls=new Set(Object.values(editorialIllustrations).map(x=>x.url));
