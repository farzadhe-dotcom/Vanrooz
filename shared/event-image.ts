import type {CatalogItem} from "./city-events";
import {eventPhotos,eventPhotoAssignments} from "./event-photos";
import type {ImageAsset} from "./schema";
export function eventImage(e:Pick<CatalogItem,"id"|"title"|"category"|"persian">):ImageAsset{
 const key=Object.prototype.hasOwnProperty.call(eventPhotoAssignments,e.id)?eventPhotoAssignments[e.id]:undefined;
 if(key)return eventPhotos[key];
 if(/یلدا|yalda/i.test(e.title))return eventPhotos.yalda;
 if(/دف.?نوازی|\bdaf\b/i.test(e.title))return eventPhotos.daf;
 if(/فندق.?شکن|nutcracker/i.test(e.title))return eventPhotos.ballet;
 if(/فیلم|سینما|\bfilm\b/i.test(e.title))return eventPhotos.cinema;
 if(/کتاب|نمایشنامه.?خوانی|\bbook\b/i.test(e.title))return eventPhotos.book;
 if(["music","nightlife","theatre"].includes(e.category))return eventPhotos.stage;
 if(["family","lights","festival"].includes(e.category))return eventPhotos.family;
 return eventPhotos.culture;
}
