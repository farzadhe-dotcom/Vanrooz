import {describe,expect,it} from "vitest";
import {immigrationGuideGroups,immigrationGuideTitle} from "../shared/immigration-guides";
import {homeBody} from "../worker/seo-html";
import {navigationAvailability} from "../shared/newsroom-home";
import type {Article,Edition} from "../shared/schema";
import {fallbackNewsImage} from "../shared/news-image";

const article:Article={id:"2026-12-15-immigration",section:"canada",headline:"خبر مهاجرت نمونه",category:"مهاجرت",intro:"خلاصه خبر",paragraphs:["متن خبر"],publishedAt:"2026-12-15T12:00:00Z",sourceName:"منبع",sourceUrl:"https://example.com",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-15",publishedAt:"2026-12-15T12:00:00Z",note:"",articles:[article],events:[]};
const html=(path:string,editions=[edition])=>homeBody(editions,[],new URL(path,"https://parsivancouver.com"));
describe("immigration guides",()=>{
 it("renders nineteen clearly unpublished topics and official sources after immigration news",()=>{
  const page=html("/?topic=immigration");
  expect(page).toContain("اخبار مهاجرت");
  expect(page.indexOf(article.headline)).toBeLessThan(page.indexOf(immigrationGuideTitle));
  expect(page).toContain("مقاله‌ها به‌تدریج منتشر می‌شوند");
  const guides=immigrationGuideGroups.flatMap(group=>group.guides);
  expect(guides).toHaveLength(19);
  expect(new Set(guides.map(g=>g.id)).size).toBe(19);
  for(const g of guides){expect(page).toContain(g.title);expect(page).toContain(g.source);expect(g.articlePath).toBeUndefined();}
 });
 it("keeps other pages and filtered news separate",()=>{
  for(const path of ["/","/?topic=news","/?topic=events","/?topic=immigration&page=2","/?topic=immigration&q=مهاجرت","/?topic=immigration&date=2026-12-15","/?topic=immigration&city=bc"])
    expect(html(path)).not.toContain('id="immigration-guides"');
 });
 it("keeps guide navigation accessible even without immigration news",()=>{
  expect(navigationAvailability([]).topics).toContain("immigration");
  expect(html("/?topic=immigration",[])).toContain(immigrationGuideTitle);
 });
});
