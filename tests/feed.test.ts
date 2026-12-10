import { describe,it,expect } from "vitest";
import { mergeNews } from "../shared/feed";
import type { Edition, Article } from "../shared/schema";
const article=(id:string,publishedAt:string)=>({id,publishedAt} as Article);
const edition=(date:string,articles:Article[])=>({date,articles} as Edition);
describe("latest magazine feed",()=>{
 it("combines multiple published days, recent first and without duplicate IDs",()=>{
  const a=article("a","2026-12-09T08:00:00Z"),b=article("b","2026-12-10T08:00:00Z"),c=article("c","2026-12-10T09:00:00Z");
  expect(mergeNews([edition("2026-12-09",[a]),edition("2026-12-10",[b,c,b])]).map(x=>x.id)).toEqual(["c","b","a"]);
 });
 it("handles empty archive",()=>expect(mergeNews([])).toEqual([]));
});