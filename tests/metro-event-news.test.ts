import {describe,it,expect} from "vitest";
import {load} from "cheerio";
import {metroEventCards,metroEventPath} from "../shared/metro-event-news";
import {eventImage} from "../shared/event-image";
import {homeBody,catalogEventBody,eventBody,regionalEventBody,renderDocument} from "../worker/seo-html";
import type {CatalogItem} from "../shared/city-events";
const now=new Date("2026-12-12T18:00:00Z");
const event:CatalogItem={id:"test-event",title:"جشن آزمایشی ونکوور",city:"vancouver",area:"downtown",venue:"Test Hall",address:"100 Test Street",category:"music",persian:true,free:false,price:"$20",description:"برنامه آزمایشی برای بررسی نمایش رویداد",sourceUrl:"https://example.com/event",age:"",occurrences:[{start:"2026-12-13T02:00:00Z",end:"2026-12-13T05:00:00Z"}]};
describe("metro event news",()=>{
 it("shows unique upcoming catalog events on metro latest/news/culture only, not historical archives or other cities",()=>{
  expect(metroEventCards([event,event],"vancouver","all","",now)).toHaveLength(1);
  expect(metroEventCards([event],"vancouver","news","",now)).toHaveLength(1);
  expect(metroEventCards([event],"vancouver","culture","",now)).toHaveLength(1);
  expect(metroEventCards([event],"toronto","all","",now)).toHaveLength(0);
  expect(metroEventCards([event],"vancouver","all","2026-12-10",now)).toHaveLength(0);
  expect(metroEventCards([event],"vancouver","all","",new Date("2026-12-14T00:00:00Z"))).toHaveLength(0);
 });
 it("renders news-style event cards even if no news edition exists, with stable separate detail links",()=>{
  const html=homeBody([],[],new URL("https://parsivancouver.com/?city=vancouver"),[event],now);
  expect(html).toContain('class="story metro-event-story"');expect(html).toContain(event.title);expect(html).toContain(eventImage(event).url);expect(html).toContain("catalogEvent=test-event");expect(html).not.toContain("هنوز خبری در این بخش منتشر نشده است");
  const body=catalogEventBody(metroEventCards([event],"vancouver","all","",now)[0]);expect(body).toContain(event.sourceUrl);expect(body).toContain(event.address);expect(body).toContain(event.price);expect(body).toContain(event.title);expect(body).toContain(eventImage(event).url);expect(metroEventPath(event.id)).toBe("/?topic=events&catalogEvent=test-event");
 });
});
it("preserves original event guide and home access without changing filters",()=>{const url=new URL("https://parsivancouver.com/?topic=events&period=all");const body=eventBody([event],url);const shell='<html><head><title>old</title></head><body><div id="root"></div></body></html>';const html=renderDocument(shell,body,{title:"رویدادها",description:"رویدادها",path:"/?topic=events"},{legacyEvents:true,client:true});expect(html).not.toContain('class="newsroom-nav"');expect(html).toContain('class="event-controls"');expect(html).toContain('name="eventCity"');expect(html).toContain('name="period"');const home=homeBody([],[],new URL("https://parsivancouver.com/"),[event],now);expect(home).toContain('class="events-home-link"');expect(home).toContain(event.title);});


it("keeps regional events in the correct city and province with local times and separate pages",async()=>{
 const {allEventCards,eventDate,regionalEventsPath}=await import("../shared/metro-event-news");
 const {regionalEventBody}=await import("../worker/seo-html");
 const {navigationAvailability}=await import("../shared/newsroom-home");
 const toronto={...event,id:"toronto-test",city:"toronto",title:"کنسرت تورنتو",occurrences:[{start:"2026-12-18T20:00:00-05:00",end:null}]};
 const montreal={...toronto,id:"montreal-test",city:"montreal",title:"کنسرت مونترال"};
 expect(metroEventCards([event,toronto,montreal],"vancouver","all","",now).map(e=>e.id)).toEqual([event.id]);
 expect(metroEventCards([event,toronto,montreal],"toronto","all","",now).map(e=>e.id)).toEqual([toronto.id]);
 expect(metroEventCards([event,toronto,montreal],"ontario","news","",now).map(e=>e.id)).toEqual([toronto.id]);
 expect(allEventCards([event,toronto,montreal],now)).toHaveLength(3);
 expect(eventDate(toronto.occurrences[0].start,"toronto")).not.toBe(eventDate(toronto.occurrences[0].start,"vancouver"));
 expect(regionalEventBody([event,toronto,montreal],"toronto",now)).toContain(toronto.title);
 expect(regionalEventBody([event,toronto,montreal],"toronto",now)).not.toContain(montreal.title);
 expect(regionalEventBody([event,toronto,montreal],undefined,now)).toContain(regionalEventsPath("toronto"));
 expect(homeBody([],[],new URL("https://parsivancouver.com/?city=toronto"),[event,toronto,montreal],now)).toContain(toronto.title);
 expect(catalogEventBody(allEventCards([toronto],now)[0])).toContain(regionalEventsPath("toronto"));
 expect(navigationAvailability([],[toronto],now).regions).toContain("toronto");
 expect(eventBody([toronto],new URL("https://parsivancouver.com/?topic=events&period=all"))).not.toContain(toronto.title);
});

it("shows Gregorian dates only on Metro and regional event cards and details",()=>{
 const future={...event,occurrences:[{start:"2099-12-25T21:00:00-07:00",end:"2099-12-26T03:00:00-07:00"}]};
 const toronto={...future,id:"toronto-future",city:"toronto"};
 const cards=metroEventCards([future],"vancouver","all","",now);
 const htmls=[
  eventBody([future],new URL("https://parsivancouver.com/?topic=events&period=all")),
  load(homeBody([],[],new URL("https://parsivancouver.com/?city=vancouver"),[future],now))(".metro-event-story").html()!,
  catalogEventBody(cards[0]),
  regionalEventBody([toronto],"toronto",now),
 ];
 for(const html of htmls){
  const $=load(html);
  expect($(".date-gregorian").length).toBeGreaterThan(0);
  expect($(".date-jalali")).toHaveLength(0);
 }
 const $=load(eventBody([future],new URL("https://parsivancouver.com/?topic=events&period=all")));
 expect($(".date-gregorian").text()).toContain("۲۵ دسامبر ۲۰۹۹");
 expect($(".date-gregorian").text()).toContain("۲۶ دسامبر ۲۰۹۹");
});
