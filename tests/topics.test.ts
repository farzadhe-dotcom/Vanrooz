import {describe,it,expect} from "vitest";import {articleTopic,matchesTopic,validTopic} from "../shared/topics";
describe("magazine topic filters",()=>{
 it("routes specific categories conservatively",()=>{expect(articleTopic({category:"مهاجرت",headline:"برنامه جدید اشتغال"})).toBe("immigration");expect(articleTopic({category:"اقتصاد",headline:"خبر دولت"})).toBe("economy");expect(articleTopic({category:"سلامت",headline:"خبر جدید"})).toBe("health");});
 it("uses headlines as fallback and preserves unclassified stories",()=>{expect(articleTopic({category:"خبر",headline:"کنسرت در ونکوور"})).toBe("culture");expect(articleTopic({category:"سیاست",headline:"تصمیم دولت"})).toBe("news");});
 it("keeps all published stories accessible",()=>{const a={category:"خبر",headline:"اطلاعیه دولت"};expect(matchesTopic(a,"all")).toBe(true);expect(matchesTopic(a,"events")).toBe(false);expect(validTopic("unknown")).toBe("all");});
});
it("all news and multi-topic tags share one article",()=>{const a={category:"مهاجرت",headline:"فرصت‌های شغلی مهاجران در تورنتو"};expect(matchesTopic(a,"news")).toBe(true);expect(matchesTopic(a,"immigration")).toBe(true);expect(matchesTopic(a,"economy")).toBe(true);expect(matchesTopic(a,"health")).toBe(false)});
