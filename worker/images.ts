import { upsert, type Env } from "./db";
import { imageSchema, type ImageAsset } from "../shared/schema";

// Fixed, reviewed category photos only. Never accept a URL from a model or feed.
const photos = {
  vancouver: {
    download: "https://upload.wikimedia.org/wikipedia/commons/3/39/Coal_harbour_vancouver.jpg",
    creator: "Andrew Raun",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Coal_harbour_vancouver.jpg",
    licence: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    alt: "نمای کول هاربر ونکوور، تصویر آرشیوی سال ۲۰۰۴",
  },
  canada: {
    download: "https://upload.wikimedia.org/wikipedia/commons/1/16/Ottawa_parliament_hill.jpg",
    creator: "User: (WT-shared) Johnycanal at wts wikivoyage",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ottawa_parliament_hill.jpg",
    licence: "CC BY-SA 1.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/1.0/",
    alt: "ساختمان پارلمان کانادا در اتاوا، تصویر آرشیوی سال ۲۰۰۶",
  },
} as const;

export async function ensureCategoryImage(env: Env, key: string): Promise<ImageAsset> {
  if (key !== "canada" && key !== "vancouver") throw Error("LICENSED_IMAGE_MISSING");
  const photo = photos[key];
  const path = key + ".jpg";
  const root = env.SUPABASE_URL + "/storage/v1/object/";
  const url = root + "public/vanrooz-images/" + path;
  const headers: Record<string, string> = { apikey: env.SUPABASE_SECRET_KEY };
  if (env.SUPABASE_SECRET_KEY.startsWith("eyJ")) headers.Authorization = "Bearer " + env.SUPABASE_SECRET_KEY;
  const image = imageSchema.parse({
    url, alt: photo.alt, creator: photo.creator, sourceUrl: photo.sourceUrl,
    licence: photo.licence, licenceUrl: photo.licenceUrl,
    related: true, changes: "برش نمایشی متناسب با قاب؛ فایل اصلی بدون تغییر",
  });
  if (!(await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) })).ok) {
    const response = key === "vancouver"
      ? await env.ASSETS.fetch(new Request("https://vanrooz.invalid/photos/vancouver.jpg"))
      : await fetch(photo.download, { redirect: "error", signal: AbortSignal.timeout(20000), headers: { "User-Agent": "Vanrooz/1.0 (licensed category photo)" } });
    if (!response.ok || !(response.headers.get("content-type") || "").includes("image/jpeg")) throw Error("LICENSED_IMAGE_FETCH_FAILED");
    if (Number(response.headers.get("content-length") || 0) > 5242880) throw Error("IMAGE_TOO_LARGE");
    const bytes = await response.arrayBuffer();
    if (bytes.byteLength > 5242880 || new Uint8Array(bytes)[0] !== 255 || new Uint8Array(bytes)[1] !== 216) throw Error("IMAGE_INVALID");
    const uploaded = await fetch(root + "vanrooz-images/" + path, { method: "POST", headers: { ...headers, "Content-Type": "image/jpeg", "x-upsert": "false" }, body: bytes, signal: AbortSignal.timeout(20000) });
    if (!uploaded.ok && uploaded.status !== 409) throw Error("LICENSED_IMAGE_UPLOAD_FAILED");
  }
  if (!(await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) })).ok) throw Error("LICENSED_IMAGE_UNAVAILABLE");
  await upsert(env, "image_assets", { id: key, metadata: image });
  return image;
}
