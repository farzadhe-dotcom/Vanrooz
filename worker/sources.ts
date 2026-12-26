import type { Source } from "../shared/schema";
// Discovered from each publisher's actual HTML, not guessed endpoints.
// Enable only after access AND automated processing / attribution terms are reviewed.
export const sources: Source[] = [
  {
    id: "translink",
    name: "ترنس‌لینک",
    kind: "rss",
    url: "https://buzzer.translink.ca/feed/",
    hosts: ["buzzer.translink.ca"],
    section: "vancouver",
    enabled: false,
    rightsReviewed: false,
    rightsNote:
      "Feed HTTP 200 verified 2026-09-28. All rights reserved; automated processing and source-name-only attribution review pending. Original factual reports only, never full translations.",
    maxWords: 180,
    imageKey: "vancouver",
  },
  {
    id: "canada",
    name: "دولت کانادا",
    kind: "rss",
    url: "https://api.io.canada.ca/io-server/gc/news/en/v2?sort=publishedDate&orderBy=desc&publishedDate%3E=2021-10-25&pick=100&format=atom&atomtitle=National%20News",
    hosts: ["api.io.canada.ca", "www.canada.ca"],
    section: "canada",
    enabled: true,
    rightsReviewed: true,
    rightsNote:
      "2026-12-09: official news subscription feed, Canada.ca terms and Copyright Act s29.2 reviewed. Limited to original factual news reports using short feed summaries, with institutional credit and direct source links. No full translations, quotations or publisher images; not a licence to reproduce content.",
    feedOnly: true,
    maxWords: 110,
    imageKey: "canada",
  },
  {
    id: "bc-government",
    name: "دولت بریتیش کلمبیا",
    kind: "rss",
    url: "https://news.gov.bc.ca/feed",
    hosts: ["news.gov.bc.ca"],
    section: "canada",
    enabled: true,
    rightsReviewed: true,
    rightsNote: "2026-12-09: official RSS link published on news.gov.bc.ca/connect. Original factual summaries only, direct attribution and links, no reproduction or translation of releases. Live feed availability still requires verification.",
    feedOnly: true,
    maxWords: 110,
    imageKey: "vancouver",
  },
  // Targeted official BC Gov News subscription feeds, reviewed 2026-12-26.
  ...[
    [
      "bc-transportation",
      "/ministries/transportation-and-infrastructure/feed",
      "وزارت حمل‌ونقل و زیرساخت بریتیش کلمبیا"
    ],
    [
      "bc-health",
      "/ministries/health/feed",
      "وزارت بهداشت بریتیش کلمبیا"
    ],
    [
      "bc-housing",
      "/news-subscribe/housing-affordability/feed",
      "اخبار مسکن مقرون‌به‌صرفه بریتیش کلمبیا"
    ],
    [
      "bc-labour",
      "/ministries/post-secondary-education-and-labour/feed",
      "وزارت آموزش عالی و کار بریتیش کلمبیا"
    ],
    [
      "bc-public-safety",
      "/ministries/public-safety-and-solicitor-general/feed",
      "وزارت امنیت عمومی بریتیش کلمبیا"
    ],
    [
      "bc-finance",
      "/ministries/finance/feed",
      "وزارت دارایی بریتیش کلمبیا"
    ]
  ].map(([id,path,name]):Source=>({
    id,name,kind:"rss",url:"https://news.gov.bc.ca"+path,
    hosts:["news.gov.bc.ca"],section:"canada",enabled:true,rightsReviewed:true,feedOnly:true,
    maxWords:100,imageKey:"vancouver",
    rightsNote:"Official RSS listed at https://news.gov.bc.ca/connect; provincial copyright policy https://www2.gov.bc.ca/gov/admin/copyright.page reviewed. Independent factual reports only, with source credit and direct source link; no reproduction, full translation or publisher images. Transport RSS XML browser verified; other live Worker responses pending."
  })),
  {
    id:"federal-consumer-recalls", name:"هشدارهای ایمنی کالاهای مصرفی کانادا (Health Canada)", kind:"rss",
    url:"https://recalls-rappels.canada.ca/en/feed/consumer-products-alerts-recalls",
    hosts:["recalls-rappels.canada.ca"],section:"canada",enabled:true,rightsReviewed:true,feedOnly:true,
    maxWords:85,imageKey:"canada",
    rightsNote:"Official subscription https://recalls-rappels.canada.ca/en/rss-feeds verified 2026-12-26; official recalls dataset listed under Open Government Licence https://open.canada.ca/data/info/4901aeb7-1924-4999-aba6-a34666d12f9c. Independent accurate factual reporting with original link, clear agency attribution, no reproduction or publisher images. Never infer product models, distribution, medical advice or safety instructions absent from feed. Feed date has no zone: use its calendar date only. Live Worker response pending."
  },
  ...[
    ["federal-alberta", "Alberta", "ab48"],
    ["federal-ontario", "Ontario", "on35"],
    ["federal-quebec", "Quebec", "qc24"],
    ["federal-bc", "British Columbia", "bc59"],
  ].map(([id, label, location]): Source => ({
    id, name: "دولت کانادا", kind: "rss",
    url: "https://api.io.canada.ca/io-server/gc/news/en/v2?atomtitle=" + encodeURIComponent(label) + "&format=atom&location=" + location + "&orderBy=desc&pick=100&publishedDate%3E=2021-10-25&sort=publishedDate",
    hosts: ["api.io.canada.ca", "www.canada.ca"], section: "canada",
    enabled: true, rightsReviewed: true,
    rightsNote: "Federal regional RSS published at Canada.ca/news/subscribe-emails.html; same bounded factual reporting and attribution restrictions as national feed. Runtime verification pending.",
    feedOnly: true, maxWords: 100, imageKey: "canada",
  })),
  // Official detachment RSS feeds, for original factual reporting only, not redistribution.
  ...[["burnaby","602","برنابی"],["coquitlam","633","کوکیتلام"],["langley","642","لنگلی"],["north-vancouver","651","نورث ونکوور"],["richmond","603","ریچموند"],["surrey","481","سوری"]].map(([id,detachment,label]):Source=>({
    id:"rcmp-"+id,name:"پلیس RCMP "+label,kind:"rss",url:"https://www.rcmp.ca/en/feed-flux/news-nouvelles/detachment-detachement/"+detachment,
    hosts:["www.rcmp.ca","rcmp.ca"],section:"vancouver",enabled:true,rightsReviewed:true,feedOnly:true,maxWords:85,imageKey:"vancouver",
    rightsNote:"Official public RSS subscription https://www.rcmp.ca/en/bc/news/web-feeds and terms https://www.rcmp.ca/en/terms-and-conditions reviewed 2026-12-10. Use original factual news summaries only; no reproduction, images, logos, or translations of releases. Attribute RCMP and link directly. Endpoint published by agency; runtime response unverified."
  })),
  // Additional agency-published feeds reviewed 2026-12-20.
  ...[
    ["rcmp-bc-all","division/e","پلیس فدرال بریتیش کلمبیا","canada"],
    ["rcmp-bc-highway","detachment-detachement/646","گشت بزرگراه‌های بریتیش کلمبیا","canada"],
    ["rcmp-pacific","detachment-detachement/614","پلیس فدرال منطقه پاسیفیک","canada"],
    ["rcmp-ihit","detachment-detachement/628","تیم تحقیقات جنایی بریتیش کلمبیا (IHIT)","canada"],
    ["rcmp-bowen-island","detachment-detachement/656","پلیس بوئن آیلند","vancouver"],
    ["rcmp-maple-ridge","detachment-detachement/790","پلیس میپل ریج","vancouver"],
    ["rcmp-pitt-meadows","detachment-detachement/787","پلیس پیت مدوز","vancouver"],
    ["rcmp-university","detachment-detachement/726","پلیس محدوده دانشگاه UBC","vancouver"],
    ["rcmp-white-rock","detachment-detachement/729","پلیس وایت راک","vancouver"],
  ].map(([id,path,name,region]):Source=>({
    id,name,kind:"rss",url:"https://www.rcmp.ca/en/feed-flux/news-nouvelles/"+path,
    hosts:["www.rcmp.ca","rcmp.ca"],section:region==="vancouver"?"vancouver":"canada",
    enabled:true,rightsReviewed:true,feedOnly:true,maxWords:85,imageKey:region==="vancouver"?"vancouver":"canada",
    rightsNote:"Official public RSS subscription https://www.rcmp.ca/en/bc/news/web-feeds and terms https://www.rcmp.ca/en/terms-and-conditions reviewed 2026-12-20. Original factual reporting only; direct attribution and link, no reproduction, translations, logos or publisher images. Runtime response unverified."
  })),
  {id:"calgary-city",name:"شهرداری کلگری",kind:"rss",url:"https://newsroom.calgary.ca/tagfeed/en/tags/transportation%2Ccity__news",hosts:["newsroom.calgary.ca"],section:"calgary",enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",rightsNote:"Official city newsroom RSS linked from city-news-releases page; https://newsroom.calgary.ca/city-of-calgary-newsroom-now-offers-more-content/ explicitly offers media use. Original factual summaries, attribution, no copying images. Runtime verification pending."},
  {
    id: "ircc", name: "اداره مهاجرت کانادا (IRCC)", kind: "rss",
    url: "https://api.io.canada.ca/io-server/gc/news/en/v2?atomtitle=Immigration%2C+Refugees+and+Citizenship+Canada&dept=departmentofcitizenshipandimmigration&format=atom&orderBy=desc&pick=50&publishedDate%3E=2021-07-23&sort=publishedDate",
    hosts: ["api.io.canada.ca", "www.canada.ca"], section: "canada",
    enabled: true, rightsReviewed: true,
    rightsNote: "Official federal departmental subscription feed; original factual summaries with direct link, no complete translations; runtime verification pending.",
    feedOnly: true, maxWords: 100, imageKey: "canada",
  },

  // Publicly listed federal subscription endpoints; factual original reports only.
  ...[
    ["cbsa","Canada Border Services Agency","canadaborderservicesagency","آژانس خدمات مرزی کانادا",50],
    ["cfia","Canadian Food Inspection Agency","foodinspectionagency","آژانس بازرسی مواد غذایی کانادا",50],
    ["environment","Environment and Climate Change Canada","departmentoftheenvironment","وزارت محیط‌زیست و تغییرات اقلیمی کانادا",50],
    ["competition","Competition Bureau Canada","competitionbureau","اداره رقابت کانادا",50],
    ["finance","Department of Finance Canada","departmentfinance","وزارت دارایی کانادا",50],
    ["employment","Employment and Social Development Canada","departmentofemploymentandsocialdevelopment","اشتغال و توسعه اجتماعی کانادا",50],
    ["health","Health Canada","departmentofhealth","وزارت بهداشت کانادا",50],
    ["housing","Housing Infrastructure, and Communities Canada","officeinfrastructure","مسکن و زیرساخت کانادا",50],
    ["irb","Immigration and Refugee Board of Canada","immigrationrefugee","هیئت مهاجرت و پناهندگی کانادا",50],
    ["transport","Transport Canada","departmentoftransport","وزارت حمل‌ونقل کانادا",50],
    ["revenue","Canada Revenue Agency","revenueagency","آژانس درآمد کانادا (CRA)",50],
    ["pacific-economic","Pacific Economic Development Canada","pacificeconomicdevelopment","توسعه اقتصادی منطقه پاسیفیک کانادا",100],
  ].map(([id,label,dept,name,pick]):Source=>({
    id:"federal-"+id,name:String(name),kind:"rss",
    url:"https://api.io.canada.ca/io-server/gc/news/en/v2?atomtitle="+encodeURIComponent(String(label))+"&dept="+dept+"&format=atom&orderBy=desc&pick="+pick+"&publishedDate%3E="+(pick===100?"2021-10-25":"2021-07-23")+"&sort=publishedDate",
    hosts:["api.io.canada.ca","www.canada.ca"],section:"canada",
    enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",
    rightsNote:"Official department feeds linked from https://www.canada.ca/en/news/subscribe-emails.html; same factual reporting and attribution policy as federal national feed. No full translations or publisher images. Endpoint listed; live worker fetch not yet verified."
  })),
  ...[
    ["manitoba","Manitoba","mb46"],
    ["saskatchewan","Saskatchewan","sk47"],
  ].map(([id,label,location]):Source=>({
    id:"federal-"+id,name:"دولت کانادا – "+label,kind:"rss",
    url:"https://api.io.canada.ca/io-server/gc/news/en/v2?atomtitle="+encodeURIComponent(label)+"&format=atom&location="+location+"&orderBy=desc&pick=100&publishedDate%3E=2021-10-25&sort=publishedDate",
    hosts:["api.io.canada.ca","www.canada.ca"],section:"canada",enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",
    rightsNote:"Official regional feeds linked by Canada.ca; original factual reporting only, attribution and link, no reproduction. Live worker response pending."
  })),
  {
    id:"bank-of-canada",name:"Bank of Canada – بانک مرکزی کانادا (گزارش مستقل)",kind:"rss",
    url:"https://www.bankofcanada.ca/content_type/press-releases/feed/",hosts:["www.bankofcanada.ca","bankofcanada.ca"],section:"canada",
    enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",
    rightsNote:"Official RSS https://www.bankofcanada.ca/rss-feeds/ and https://www.bankofcanada.ca/terms/ reviewed 2026-12-11. Attribute source, identify changes (independent Persian report), verify accuracy; exclude third-party content, logos and images. Free public site only. Live worker response pending."
  },
  {
    id:"statistics-canada",name:"Statistics Canada – The Daily (گزارش مستقل، بدون تأیید اداره آمار)",kind:"rss",
    url:"https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom",hosts:["www150.statcan.gc.ca","www.statcan.gc.ca","statcan.gc.ca"],section:"canada",
    enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",
    rightsNote:"Official all-subject feed https://www.statcan.gc.ca/en/sc/rss and open licence https://www.statcan.gc.ca/en/terms-conditions/open-licence reviewed 2026-12-11. Independent factual reporting from release summaries only, not redistribution of data products, tables or third-party material. Source product and release date shown, no endorsement, no original imagery. Live worker response pending."
  },
  {
    id: "civic-theatres",
    name: "تئاترهای شهری ونکوور",
    kind: "events",
    url: "https://vancouvercivictheatres.com/events/",
    hosts: ["vancouvercivictheatres.com"],
    section: "vancouver",
    enabled: false,
    rightsReviewed: false,
    rightsNote:
      "Organizer listing found; automated fetch and structured schedule verification pending.",
    maxWords: 100,
    imageKey: "culture",
    selector: 'a[href^="/events/"]',
  },
];
