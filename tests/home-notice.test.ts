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
  const html=homeBody([edition],[day],new URL("https://parsivancouver.com/?date="+day));
  expect(html).toContain("امشب کجا بریم؟");
  expect(html).not.toContain(edition.note);
  expect(html).not.toContain('class="notice"');
 });
});
