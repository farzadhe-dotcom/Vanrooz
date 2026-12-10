import { describe, expect, it } from "vitest";
import { fallbackNewsImage, isAllowedNewsImage, withImageFallback } from "../shared/news-image";
import { imageSchema } from "../shared/schema";
import { morningSlot } from "../shared/date";
describe("publication resilience", () => {
  it("returns a valid first-party graphic on an image provider failure", async () => {
    const result = await withImageFallback(async () => { throw Error("image provider failed"); });
    expect(result).toEqual(fallbackNewsImage);
    expect(imageSchema.safeParse(result).success).toBe(true);
    expect(result.related).toBe(false);
    expect(isAllowedNewsImage(result.url)).toBe(true);
  });
  it("does not allow arbitrary image hosts", () => {
    expect(isAllowedNewsImage("https://example.com/photos/news-brief.svg")).toBe(false);
    expect(isAllowedNewsImage("https://other.supabase.co/storage/v1/object/public/vanrooz-images/a.jpg")).toBe(false);
  });
  it("limits automatic retry slots to four local morning hours", () => {
    expect(morningSlot(new Date("2026-12-10T15:00:00Z"))).toBe("08");
    expect(morningSlot(new Date("2026-12-10T16:10:00Z"))).toBe("09");
    expect(morningSlot(new Date("2026-12-10T19:00:00Z"))).toBe(null);
    expect(morningSlot(new Date("2026-07-10T15:00:00Z"))).toBe("08");
  });
});
