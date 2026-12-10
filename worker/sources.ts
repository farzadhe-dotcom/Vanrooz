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
    section: "vancouver",
    enabled: true,
    rightsReviewed: true,
    rightsNote: "2026-12-09: official RSS link published on news.gov.bc.ca/connect. Original factual summaries only, direct attribution and links, no reproduction or translation of releases. Live feed availability still requires verification.",
    feedOnly: true,
    maxWords: 110,
    imageKey: "vancouver",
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
