import type { Article, Edition } from "./schema";
// Newest editions and source timestamps first. Duplicate IDs never render twice.
export function mergeNews(editions: Edition[]): Article[] {
  const seen = new Set<string>();
  return [...editions].sort((a,b)=>b.date.localeCompare(a.date)).flatMap(e=>[...e.articles].sort((a,b)=>Date.parse(b.publishedAt)-Date.parse(a.publishedAt))).filter(a=>{
    if(seen.has(a.id)) return false; seen.add(a.id); return true;
  });
}
