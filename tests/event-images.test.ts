import {it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {eventPhotos,eventPhotoAssignments} from "../shared/event-photos";
import {eventImage} from "../shared/event-image";
import {isAllowedNewsImage,isFallbackImage} from "../shared/news-image";
import {imageSchema} from "../shared/schema";
it("assigns a reviewed photo or original illustration to every current event and future categories",()=>{
 expect(Object.keys(eventPhotoAssignments)).toHaveLength(21);
 for(const id of Object.keys(eventPhotoAssignments)){const p=eventImage({id,title:"",category:"",persian:false});expect(imageSchema.safeParse(p).success).toBe(true);expect(isAllowedNewsImage(p.url)).toBe(true);expect(isFallbackImage(p)).toBe(false);}
 for(const cat of ["music","nightlife","theatre","family","culture","lights","festival","sports","unknown"]){const p=eventImage({id:"future",title:"",category:cat,persian:false});expect(isAllowedNewsImage(p.url)).toBe(true);expect(isFallbackImage(p)).toBe(false);}
 for(const p of Object.values(eventPhotos)){if(p.url.startsWith("https://parsivancouver.com/photos/event-")){const svg=readFileSync("public"+new URL(p.url).pathname,"utf8");expect(svg).not.toMatch(/<script|<foreignObject|onload=|href=/i)}else{expect(p.related).toBe(true);expect(p.sourceUrl).toContain("commons.wikimedia.org/wiki/File:")}}
 expect(isAllowedNewsImage("https://example.com/fake.jpg")).toBe(false);
});
