import {describe,it,expect} from "vitest";
import {needsStoryImage,generatedImage,isAIImage,storyImagePrompt,IMAGE_DAILY_LIMIT} from "../shared/story-image";
import {fallbackNewsImage,isAllowedNewsImage} from "../shared/news-image";
import type {Article} from "../shared/schema";
describe("story illustrations",()=>{
it("only enriches placeholders, preserves licensed photos",()=>{const a={id:"2026-12-10-test",image:fallbackNewsImage} as Article;expect(needsStoryImage(a)).toBe(true);expect(needsStoryImage({...a,image:generatedImage(a.id)})).toBe(false);expect(needsStoryImage({...a,id:"../bad"})).toBe(false)});
it("labels synthetic images and uses existing public storage",()=>{const im=generatedImage("2026-12-10-test");expect(isAIImage(im)).toBe(true);expect(isAllowedNewsImage(im.url)).toBe(true);expect(im.related).toBe(false);expect(IMAGE_DAILY_LIMIT).toBe(24)});
it("uses symbolic art instead of fabricating incident photos",()=>{const p=storyImagePrompt({headline:"حادثه در شهر",category:"خبر"});expect(p).toContain("no depiction of incident");expect(p).toContain("NOT documentary photography")});
});
