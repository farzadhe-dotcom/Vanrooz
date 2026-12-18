import { readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import { INDEXNOW_KEY, notifyPublishedNews, publishedNewsUrls } from "../worker/indexnow";
import { robotsTxt } from "../worker/seo-html";

describe("IndexNow", () => {
  it("publishes the exact public verification token", () => {
    expect(readFileSync(new URL("../public/" + INDEXNOW_KEY + ".txt", import.meta.url), "utf8")).toBe(INDEXNOW_KEY);
  });
  it("includes only valid, unique canonical published article URLs and the changed homepage", () => {
    expect(publishedNewsUrls([{id:"one"},{id:"one"},{id:"../bad"},{id:"two"}])).toEqual([
      "https://parsivancouver.com/", "https://parsivancouver.com/news/one", "https://parsivancouver.com/news/two"
    ]);
    expect(publishedNewsUrls([{id:"../bad"}])).toEqual([]);
  });
  it("sends a bounded JSON request and distinguishes pending validation", async () => {
    const request = vi.fn(async (_input: RequestInfo | URL, _init?: RequestInit) => new Response(null,{status:202}));
    expect(await notifyPublishedNews([{id:"one"}], request)).toMatchObject({outcome:"pending_key_validation", submitted:2,status:202});
    expect(request).toHaveBeenCalledTimes(1);
    const [url, init] = request.mock.calls[0];
    expect(url).toBe("https://api.indexnow.org/indexnow");
    expect(JSON.parse(init!.body as string)).toEqual({
      host:"parsivancouver.com", key:INDEXNOW_KEY, keyLocation:"https://parsivancouver.com/"+INDEXNOW_KEY+".txt",
      urlList:["https://parsivancouver.com/","https://parsivancouver.com/news/one"]
    });
  });
  it("does not notify when no articles changed and never breaks publication on network failure or rejection", async () => {
    const request=vi.fn(async () => {throw Error("network");});
    expect(await notifyPublishedNews([], request)).toMatchObject({outcome:"no_changes",submitted:0});
    expect(request).not.toHaveBeenCalled();
    expect(await notifyPublishedNews([{id:"one"}], request)).toMatchObject({outcome:"network_error",submitted:0});
    expect(await notifyPublishedNews([{id:"one"}], async()=>new Response(null,{status:429}))).toMatchObject({outcome:"rejected",submitted:0});
  });
  it("explicitly permits search crawling while preserving the API exclusion in every agent group", () => {
    for (const agent of ["*", "bingbot", "OAI-SearchBot", "PerplexityBot"]) {
      expect(robotsTxt).toContain("User-agent: "+agent+"\nAllow: /\nDisallow: /api/\n");
    }
    expect(robotsTxt).toContain("Sitemap: https://parsivancouver.com/sitemap.xml");
  });
});
