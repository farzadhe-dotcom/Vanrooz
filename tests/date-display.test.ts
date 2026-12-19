import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {dateLabels} from "../shared/date";
import {eventDatePair,eventRangePair} from "../shared/metro-event-news";
import {dateTimeHtml} from "../worker/date-html";
import {archiveBody} from "../worker/seo-html";
describe("localized dates",()=>{
 it("formats equivalent calendar dates with Persian digits and month names",()=>{
  const d=dateLabels("2026-12-19");
  expect(d.fa).toBe("۲۸ آذر ۱۴۰۵");
  expect(d.gregorian).toBe("۱۹ دسامبر ۲۰۲۶");
  const $=load(dateTimeHtml("2026-12-19",d));
  expect($("time").attr("datetime")).toBe("2026-12-19");
  expect($(".date-pair > span").map((_,e)=>$(e).text()).get()).toEqual([d.fa,d.gregorian]);
 });
 it("preserves the event city's local date, even around midnight",()=>{
  const moment="2026-12-19T05:30:00Z";
  expect(eventDatePair(moment,"toronto").gregorian).toContain("۱۹ دسامبر ۲۰۲۶");
  expect(eventDatePair(moment,"vancouver").gregorian).toContain("۱۸ دسامبر ۲۰۲۶");
  const pair=eventRangePair(moment,"2026-12-19T08:30:00Z","vancouver");
  expect(pair.gregorian).toContain("۱۸ دسامبر ۲۰۲۶");
  expect(pair.gregorian).toContain("۱۹ دسامبر ۲۰۲۶");
 });
 it("shows both Persian-localized dates in the archive, without changing date links",()=>{
  const $=load(archiveBody(["2026-12-19"]));
  expect($(".archive-dates a").attr("href")).toContain("2026-12-19");
  expect($(".archive-dates .date-jalali").text()).toBe("۲۸ آذر ۱۴۰۵");
  expect($(".archive-dates .date-gregorian").text()).toBe("۱۹ دسامبر ۲۰۲۶");
 });
});
