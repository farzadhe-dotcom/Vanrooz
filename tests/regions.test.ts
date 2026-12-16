import {describe,it,expect} from "vitest";
import {articlePlace,matchesRegion,validRegion} from "../shared/regions";
import type {Section} from "../shared/sections";
const story=(headline:string,section:Section="canada",sourceName="دولت کانادا")=>({headline,section,sourceName});
describe("regional magazine filters",()=>{
 it("includes metro stories in both metro and province without changing stored sections",()=>{
 const a=story("افتتاح مرکز جدید در برنابی","vancouver");expect(matchesRegion(a,"vancouver")).toBe(true);expect(matchesRegion(a,"bc")).toBe(true);expect(matchesRegion(a,"ontario")).toBe(false);expect(articlePlace(a)).toBe("برنابی");
 const b=story("مسکن جدید در ریچموندهیل","vancouver");expect(matchesRegion(b,"toronto")).toBe(true);expect(matchesRegion(b,"ontario")).toBe(true);expect(matchesRegion(b,"vancouver")).toBe(false);
 });
 it("keeps non-metro provincial cities out of metro",()=>{const a=story("سرمایه گذاری در کلونا");expect(matchesRegion(a,"bc")).toBe(true);expect(matchesRegion(a,"vancouver")).toBe(false);const b=story("توسعه جزیره ونکوور","vancouver");expect(matchesRegion(b,"vancouver")).toBe(false);expect(matchesRegion(b,"bc")).toBe(true);});
 it("preserves previous city links and exact known locations",()=>{expect(validRegion("calgary")).toBe("calgary");expect(validRegion("ottawa")).toBe("ottawa");expect(validRegion("montreal")).toBe("montreal");expect(articlePlace(story("اطلاعیه جدید","edmonton"))).toBe("ادمونتون");expect(matchesRegion(story("خبر جدید","montreal"),"quebec")).toBe(true);});
 it("does not mislabel national stories as other regions",()=>{const a=story("اعلام برنامه جدید دولت");expect(matchesRegion(a,"all")).toBe(true);expect(matchesRegion(a,"other")).toBe(false);expect(matchesRegion(story("بودجه زیرساخت یوکان"),"other")).toBe(true);});
 it("recognizes provincial government coverage without claiming metro",()=>{const a=story("اعلام بودجه استانی","canada","دولت بریتیش کلمبیا");expect(matchesRegion(a,"bc")).toBe(true);expect(matchesRegion(a,"vancouver")).toBe(false);});
});
it("distinguishes Greater Montreal from Quebec while inheriting the province",()=>{
 const metro=story("خبر محلی مونترال","montreal");
 expect(matchesRegion(metro,"montreal")).toBe(true);
 expect(matchesRegion(metro,"quebec")).toBe(true);
 expect(matchesRegion(story("خبر جدید در لاوال"),"montreal")).toBe(true);
 expect(matchesRegion(story("خبر جدید در لونگوی"),"quebec")).toBe(true);
 expect(matchesRegion(story("اعلام بودجه در کبک‌سیتی"),"montreal")).toBe(false);
 expect(matchesRegion(story("اعلام بودجه در کبک‌سیتی"),"quebec")).toBe(true);
});
it("keeps Ottawa in Ontario and separates it from Toronto and Gatineau",()=>{
 const a=story("خبر محلی اتاوا","ottawa");
 expect(matchesRegion(a,"ottawa")).toBe(true);
 expect(matchesRegion(a,"ontario")).toBe(true);
 expect(matchesRegion(a,"toronto")).toBe(false);
 expect(matchesRegion(story("خبر گتینو"),"ottawa")).toBe(false);
 expect(matchesRegion(story("خبر گتینو"),"quebec")).toBe(true);
});
it("keeps Calgary in Alberta and separates it from Edmonton and other provinces",()=>{
 const a=story("خبر محلی کلگری","calgary");
 expect(matchesRegion(a,"calgary")).toBe(true);
 expect(matchesRegion(a,"alberta")).toBe(true);
 expect(matchesRegion(a,"ontario")).toBe(false);
 expect(matchesRegion(story("خبر ادمونتون","edmonton"),"calgary")).toBe(false);
 expect(matchesRegion(story("خبر ادمونتون","edmonton"),"alberta")).toBe(true);
});

it("has an independent Edmonton region under Alberta but not Calgary",()=>{
 expect(validRegion("edmonton")).toBe("edmonton");
 const a=story("خبر محلی ادمونتون","edmonton");
 expect(matchesRegion(a,"edmonton")).toBe(true);
 expect(matchesRegion(a,"alberta")).toBe(true);
 expect(matchesRegion(a,"calgary")).toBe(false);
 expect(matchesRegion(story("خبر کلگری","calgary"),"edmonton")).toBe(false);
 expect(matchesRegion(story("خبر Edmonton"),"edmonton")).toBe(true);
 expect(matchesRegion(story("خبر استانی آلبرتا"),"edmonton")).toBe(false);
});
