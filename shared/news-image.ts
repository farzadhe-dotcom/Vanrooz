import type { ImageAsset } from "./schema";
import {reviewedPhotoUrls} from "./licensed-news-photos";
import {editorialIllustrationUrls} from "./editorial-illustrations";
import {eventPhotoUrls} from "./event-photos";
import {stockNewsPhotoUrls} from "./stock-news-photos";
// Fixed first-party editorial artwork, not a photograph of a news event.
export const fallbackImageUrl = "https://parsivancouver.com/photos/news-brief.svg";
export const fallbackNewsImage: ImageAsset = {
  url: fallbackImageUrl, alt: "طرح گرافیکی پارسی ونکوور؛ تصویر واقعی خبر نیست",
  creator: "پارسی ونکوور", sourceUrl: fallbackImageUrl,
  licence: "طرح اختصاصی", licenceUrl: fallbackImageUrl,
  related: false, changes: "",
};
export function isFallbackImage(image: ImageAsset) { return image.url === fallbackImageUrl; }
export function isAllowedNewsImage(url: string) {
  if (url === fallbackImageUrl || reviewedPhotoUrls.has(url) || editorialIllustrationUrls.has(url) || eventPhotoUrls.has(url) || stockNewsPhotoUrls.has(url)) return true;
  let u:URL;try{u=new URL(url)}catch{return false;}
  return u.protocol === "https:" && u.hostname === "zgmglflafmihbvxsgheg.supabase.co" &&
    u.pathname.startsWith("/storage/v1/object/public/vanrooz-images/");
}
// An image provider failure must not invalidate a factually approved article.
export async function withImageFallback(load: () => Promise<ImageAsset>): Promise<ImageAsset> {
  try { return await load(); } catch { return fallbackNewsImage; }
}

