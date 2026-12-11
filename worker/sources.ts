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
  {id:"calgary-city",name:"شهرداری کلگری",kind:"rss",url:"https://newsroom.calgary.ca/tagfeed/en/tags/transportation%2Ccity__news",hosts:["newsroom.calgary.ca"],section:"calgary",enabled:true,rightsReviewed:true,feedOnly:true,maxWords:100,imageKey:"canada",rightsNote:"Official city newsroom RSS linked from city-news-releases page; https://newsroom.calgary.ca/city-of-calgary-newsroom-now-offers-more-content/ explicitly offers media use. Original factual summaries, attribution, no copying images. Runtime verification pending."},
  {
    id: "ircc", name: "اداره مهاجرت کانادا (IRCC)", kind: "rss",
    url: "https://api.io.canada.ca/io-server/gc/news/en/v2?atomtitle=Immigration%2C+Refugees+and+Citizenship+Canada&dept=departmentofcitizenshipandimmigration&format=atom&orderBy=desc&pick=50&publishedDate%3E=2021-07-23&sort=publishedDate",
    hosts: ["api.io.canada.ca", "www.canada.ca"], section: "canada",
    enabled: true, rightsReviewed: true,
    rightsNote: "Official federal departmental subscription feed; original factual summaries with direct link, no complete translations; runtime verification pending.",
    feedOnly: true, maxWords: 100, imageKey: "canada",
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
