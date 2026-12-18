import { SITE_ORIGIN, articlePath, validArticleId } from "../shared/site-pages";

// IndexNow keys are public verification tokens, not private credentials.
// Keep the matching public/<key>.txt file deployed with this module.
export const INDEXNOW_KEY = "8078aea32768f7cdff46fc85de12d1ab";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function publishedNewsUrls(articles: readonly {id: string}[]): string[] {
  const urls = [...new Set(articles.filter(a => validArticleId(a.id)).map(a => SITE_ORIGIN + articlePath(a.id)))];
  return urls.length ? [SITE_ORIGIN + "/", ...urls] : [];
}

export async function notifyPublishedNews(articles: readonly {id: string}[], request = fetch) {
  const urls = publishedNewsUrls(articles);
  if (!urls.length) return { outcome: "no_changes", submitted: 0 };
  try {
    const response = await request(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_ORIGIN).hostname,
        key: INDEXNOW_KEY,
        keyLocation: SITE_ORIGIN + "/" + INDEXNOW_KEY + ".txt",
        urlList: urls,
      }),
      signal: AbortSignal.timeout(12000),
    });
    const outcome = response.status === 200 ? "accepted" :
      response.status === 202 ? "pending_key_validation" : "rejected";
    console.log("INDEXNOW_PUBLICATION", outcome, response.status, urls.length);
    return { outcome, submitted: response.status === 200 || response.status === 202 ? urls.length : 0, status: response.status };
  } catch {
    console.warn("INDEXNOW_PUBLICATION_FAILED");
    return { outcome: "network_error", submitted: 0 };
  }
}
