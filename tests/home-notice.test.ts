import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {homeBody} from "../worker/seo-html";
import type {Edition} from "../shared/schema";
import {fallbackNewsImage} from "../shared/news-image";
describe("homepage editorial notice removal",()=>{
 it("does not render edition notes or an empty notice wrapper in the React homepage",()=>{
  const source=readFileSync(new URL("../src/main.tsx",import.meta.url),"utf8");
  expect(source).not.toMatch(/edition\s*\.\s*note/);
  expect(source).toContain("امشب کجا بریم؟");
  expect(source).toContain("a.olderReason");
 });
 it("does not render a quality notice above the event guide in server HTML",()=>{
  const day="2026-12-11";
  const edition:Edition={date:day,publishedAt:day+"T12:00:00Z",note:"مطالبی که از کنترل کیفیت عبور نکردند، منتشر نشده‌اند.",articles:[{id:"test-story",section:"vancouver",category:"خبر",headline:"خبر آزمایشی ونکوور",intro:"متن آزمایشی خبر در صفحه اصلی برای بررسی نمایش.",paragraphs:["متن آزمایشی خبر با منبع مشخص."],publishedAt:day+"T11:00:00Z",sourceName:"منبع رسمی",sourceUrl:"https://example.com/news",olderReason:"",image:fallbackNewsImage}],events:[]};
  const catalog=[{id:"test-notice-event",title:"برنامه آزمایشی ونکوور",city:"vancouver" as const,area:"downtown",venue:"Test Hall",address:"100 Test St",category:"music" as const,persian:true,free:true,price:"رایگان",description:"برنامه آزمایشی برای بررسی نمایش.",sourceUrl:"https://example.com/event",age:"",occurrences:[{start:"2026-12-12T18:00:00Z",end:"2026-12-12T20:00:00Z"}]}];
  const now=new Date("2026-12-11T12:00:00Z");
  const html=homeBody([edition],[day],new URL("https://parsivancouver.com/"),catalog,now);
  expect(html).toContain("امشب کجا بریم؟");
  expect(homeBody([edition],[day],new URL("https://parsivancouver.com/?date="+day),[],now)).not.toContain("امشب کجا بریم؟");
  expect(html).not.toContain(edition.note);
  expect(html).not.toContain('class="notice"');
 });
});
