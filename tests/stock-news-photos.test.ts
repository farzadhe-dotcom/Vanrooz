import {describe,it,expect,vi} from "vitest";
import {stockNewsPhotos,stockNewsPhoto} from "../shared/stock-news-photos";
import {imageSchema,type Article,type Edition} from "../shared/schema";
import {fallbackNewsImage,isAllowedNewsImage} from "../shared/news-image";
import {generatedImage,IMAGE_DAILY_LIMIT} from "../shared/story-image";
import {attachStoryImages} from "../worker/story-images";
import type {Env} from "../worker/db";
const a:Article={id:"2026-12-15-efa09df7e6c38ef2b9",section:"canada",category:"سلامت",headline:"حمایت مالی از خدمات دندان‌پزشکی یوکان",intro:"دولت کانادا اعلام کرد که خدمات دندان‌پزشکی حمایت می‌شوند.",paragraphs:["این یک متن آزمایشی درباره موضوع خبر است."],publishedAt:"2026-12-15T07:00:00.000Z",sourceName:"منبع",olderReason:"",image:fallbackNewsImage};
const edition:Edition={date:"2026-12-15",publishedAt:"2026-12-15T07:00:00.000Z",note:"",articles:[a],events:[]};
const env={SUPABASE_URL:"https://example.supabase.co",SUPABASE_SECRET_KEY:"test"} as Env;
describe("locally hosted stock news photos",()=>{
 it("validates its entire fixed set and does not allow arbitrary urls",()=>{
  for(const image of Object.values(stockNewsPhotos)){
   expect(imageSchema.safeParse(image).success).toBe(true);expect(isAllowedNewsImage(image.url)).toBe(true);expect(image.related).toBe(true);expect(image.sourceUrl).toContain("commons.wikimedia.org/wiki/File:");
  }
  expect(isAllowedNewsImage("https://parsivancouver.com/photos/news-stock/unreviewed.jpg")).toBe(false);
 });
 it("selects an editorial match and a topical future match",()=>{
  expect(stockNewsPhoto(a)).toEqual(stockNewsPhotos.dental);
  expect(stockNewsPhoto({...a,id:"future",headline:"گسترش شبکه برق کانادا",category:"انرژی"})).toEqual(stockNewsPhotos.energy);
  expect(stockNewsPhoto({...a,id:"future",headline:"افتتاح خانه‌های اجاره‌ای",category:"مسکن",section:"vancouver"})).toEqual(stockNewsPhotos.housingBC);
 });
 it("adds images without new model spend, even if asset lookup fails",async()=>{
  vi.stubGlobal("fetch",vi.fn().mockRejectedValue(Error("database unavailable")));
  try{
   const [result]=await attachStoryImages(env,[edition]) as Edition[];
   expect(result.articles[0].image).toEqual(stockNewsPhotos.dental);
   expect(edition.articles[0].image).toEqual(fallbackNewsImage);
   expect(IMAGE_DAILY_LIMIT).toBe(24);
  }finally{vi.unstubAllGlobals()}
 });
 it("preserves real photos and prefers the story's own generated image",async()=>{
  const image=generatedImage(a.id);
  vi.stubGlobal("fetch",vi.fn().mockResolvedValue(new Response(JSON.stringify([{id:"story-image-"+a.id,metadata:image}]))));
  try{
   const [result]=await attachStoryImages(env,[{...edition,articles:[a,{...a,id:"existing",image:stockNewsPhotos.pool}]}]) as Edition[];
   expect(result.articles[0].image).toEqual(image);
   expect(result.articles[1].image).toEqual(stockNewsPhotos.pool);
  }finally{vi.unstubAllGlobals()}
 });
});
