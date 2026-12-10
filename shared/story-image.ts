import type { Article, ImageAsset } from "./schema";
import { isFallbackImage } from "./news-image";
import { articleTopic } from "./topics";
export const STORY_IMAGE_MODEL = "@cf/black-forest-labs/flux-1-schnell";
export const IMAGE_DAILY_LIMIT = 24;
export const IMAGE_BATCH_LIMIT = 3;
export const validStoryId = (id:string) => /^[a-zA-Z0-9_-]{1,100}$/.test(id);
export const storyAssetId = (id:string) => "story-image-"+id;
export const imageObjectKey = (id:string) => "editorial-"+id+".jpg";
export const needsStoryImage = (a:Article) => validStoryId(a.id) && isFallbackImage(a.image);
export function isAIImage(image:ImageAsset) { return image.creator === "پارسی ونکوور / هوش مصنوعی" && image.changes === "تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"; }
export function storyImagePrompt(a:Pick<Article,"headline"|"category">):string {
 const topic = articleTopic(a);
 const themes: Record<string,string> = {immigration:"passport-shaped blank booklet, luggage and a maple leaf",economy:"coins, abstract financial graph and office objects",life:"Canadian urban living, houses and everyday city objects",health:"stethoscope, abstract medical care symbols, neutral clinic objects",culture:"abstract music, art and theatre objects",sports:"generic sports equipment",news:"abstract Canadian public affairs, a maple leaf and newspaper sheets"};
 const h=(a.headline+" "+a.category).slice(0,350);
 let theme=themes[topic]||themes.news;
 if(/حمل.?ونقل|اتوبوس|قطار|بزرگراه|ترافیک|پل/.test(h))theme="abstract transit routes, generic bus and road shapes";
 else if(/مسکن|اجاره|خانه/.test(h))theme="generic apartment buildings, keys and housing silhouettes";
 else if(/آتش|سیل|زلزله|طوفان|قتل|حمله|حادثه|تیراندازی/.test(h))theme="abstract caution symbols and geometric shapes; no depiction of incident";
 return "Create a polished editorial magazine illustration, clearly hand-crafted vector-like art with subtle paper texture, graphic shapes, restrained crimson charcoal and cream palette, wide composition, generous space. Theme: "+theme+". This is symbolic art, NOT documentary photography. No identifiable people, no actual incident, no victims, no injuries, no official seals or logos, no readable text, no numbers, no signatures, no exact buildings or locations. Do not recreate a real event.";
}
export function generatedImage(id:string):ImageAsset {
 const url="https://zgmglflafmihbvxsgheg.supabase.co/storage/v1/object/public/vanrooz-images/"+imageObjectKey(id);
 return {url,alt:"تصویرسازی مفهومی خبر؛ عکس واقعی نیست",creator:"پارسی ونکوور / هوش مصنوعی",sourceUrl:url,licence:"تصویر تولیدشده با FLUX.1 Schnell",licenceUrl:"https://developers.cloudflare.com/workers-ai/models/flux-1-schnell/",related:false,changes:"تصویرسازی هوش مصنوعی؛ عکس واقعی خبر نیست"};
}
