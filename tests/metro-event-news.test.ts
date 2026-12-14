import {describe,it,expect} from "vitest";
import {metroEventCards,metroEventPath} from "../shared/metro-event-news";
import {eventImage} from "../shared/event-image";
import {homeBody,catalogEventBody,eventBody,renderDocument} from "../worker/seo-html";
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
