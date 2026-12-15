import {db,upsert,type Env} from "./db";
import {editionSchema,imageSchema,type Edition,type ImageAsset} from "../shared/schema";
import {mergeNews} from "../shared/feed";
import {generatedImage,imageObjectKey,needsStoryImage,storyAssetId,storyImagePrompt,STORY_IMAGE_MODEL,IMAGE_DAILY_LIMIT,IMAGE_BATCH_LIMIT,isAIImage} from "../shared/story-image";
import {localDay} from "../shared/date";
import {stockNewsPhoto} from "../shared/stock-news-photos";
type AssetRow={id:string;metadata:unknown};
const inQuery=(ids:string[])=>ids.map(encodeURIComponent).join(",");
async function assets(env:Env,ids:string[]):Promise<AssetRow[]> {
 if(!ids.length)return [];
 const batches=Array.from({length:Math.ceil(ids.length/45)},(_,i)=>ids.slice(i*45,(i+1)*45));
 return (await Promise.all(batches.map(batch=>db<AssetRow[]>(env,"image_assets?select=id,metadata&id=in.("+inQuery(batch)+")")))).flat();
}
async function claim(env:Env,id:string,metadata:unknown) {
 const rows=await db<AssetRow[]>(env,"image_assets",{method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=representation"},body:JSON.stringify({id,metadata})});
 return rows.length===1;
}
// Only published articles can be enriched. No public endpoint starts paid inference.
export async function refreshStoryImages(env:Env,now=new Date()){
 if(!env.AI||env.UPDATES_PAUSED==="true")return;
 const utcDay=now.toISOString().slice(0,10),prefix="img-budget-"+utcDay+"-";
 const rows=await db<{payload:unknown}[]>(env,"editions?day=lte."+localDay(now)+"&select=payload&order=day.desc&limit=10",{},false);
 const editions=rows.flatMap(r=>{const x=editionSchema.safeParse(r.payload);return x.success?[x.data]:[]});
 const articles=mergeNews(editions).filter(needsStoryImage);
 if(!articles.length)return;
 const daily=await assets(env,Array.from({length:IMAGE_DAILY_LIMIT},(_,i)=>prefix+i));
 const occupied=new Set(daily.map(x=>x.id));
 const known=new Set((await assets(env,articles.flatMap(a=>[storyAssetId(a.id),"img-attempt-"+utcDay+"-"+a.id]))).map(x=>x.id));
 let attempts=0;
 for(const a of articles){
  if(attempts>=IMAGE_BATCH_LIMIT||occupied.size>=IMAGE_DAILY_LIMIT)break;
  const attempt="img-attempt-"+utcDay+"-"+a.id;
  if(known.has(storyAssetId(a.id))||known.has(attempt))continue;
  if(!await claim(env,attempt,{status:"reserved",day:utcDay}))continue;
  const slot=Array.from({length:IMAGE_DAILY_LIMIT},(_,i)=>prefix+i).find(x=>!occupied.has(x));
  if(!slot)break;
  occupied.add(slot);
  if(!await claim(env,slot,{status:"reserved",article:a.id}))continue;
  attempts++;
  try{
   const output=await env.AI.run(STORY_IMAGE_MODEL,{prompt:storyImagePrompt(a),steps:4});
   if(!output||typeof output!=="object"||!("image" in output)||typeof output.image!=="string"||output.image.length>2_000_000)throw Error("IMAGE_OUTPUT_INVALID");
   const bytes=Uint8Array.from(atob(output.image),x=>x.charCodeAt(0));
   if(bytes.length>1_500_000||bytes.length<1024||bytes[0]!==255||bytes[1]!==216)throw Error("IMAGE_BYTES_INVALID");
   const key=env.SUPABASE_SECRET_KEY;
   const uploaded=await fetch(env.SUPABASE_URL+"/storage/v1/object/vanrooz-images/"+imageObjectKey(a.id),{method:"POST",headers:{apikey:key,...(key.startsWith("eyJ")?{Authorization:"Bearer "+key}:{}),"Content-Type":"image/jpeg","x-upsert":"false"},body:bytes,signal:AbortSignal.timeout(20000)});
   const image=generatedImage(a.id);
   if(!uploaded.ok && !(await fetch(image.url,{method:"HEAD",signal:AbortSignal.timeout(10000)})).ok)throw Error("IMAGE_UPLOAD_FAILED");
   await upsert(env,"image_assets",{id:storyAssetId(a.id),metadata:image});
  }catch{console.error("STORY_IMAGE_FAILED",a.id);}
 }
}
// Prefer the article's existing photo, then its own validated generated image.
// Always use a locally hosted, licensed topical/archival photograph when
// generation is delayed, its daily budget is exhausted, or asset reads fail.
// Do not write the stock fallback to the article: future cron runs can still
// create a dedicated illustration if budget is available.
export async function attachStoryImages(env:Env,values:unknown[]):Promise<unknown[]>{
 const parsed=values.map(v=>editionSchema.safeParse(v));
 const articles=parsed.flatMap(p=>p.success?p.data.articles:[]).filter(needsStoryImage);
 const allowed=new Set(articles.map(a=>storyAssetId(a.id)));
 const found=new Map<string,ImageAsset>();
 try{
  for(const r of await assets(env,[...allowed])){
   const x=imageSchema.safeParse(r.metadata);
   if(allowed.has(r.id)&&x.success&&isAIImage(x.data))found.set(r.id,x.data);
  }
 }catch{console.error("STORY_IMAGE_LOOKUP_FAILED");}
 return values.map((v,i)=>{
  const p=parsed[i];
  if(!p.success)return v;
  return {...p.data,articles:p.data.articles.map(a=>{
   if(!needsStoryImage(a))return a;
   const image=found.get(storyAssetId(a.id));
   return {...a,image:image&&image.url===generatedImage(a.id).url?image:stockNewsPhoto(a)};
  })};
 });
}
