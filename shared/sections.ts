export const sections = ["canada", "vancouver", "toronto", "calgary", "ottawa", "montreal", "edmonton"] as const;
export type Section = (typeof sections)[number];
export const sectionLabels: Record<Section, string> = {
  canada: "کانادا", vancouver: "ونکوور", toronto: "تورنتو",
  calgary: "کلگری", ottawa: "اتاوا", montreal: "مونترال", edmonton: "ادمونتون",
};
export const editionLimit = 40;
export const metroLimit = 20;
export const otherLimit = 20;
export const sectionLimit = (section: Section) => section === "vancouver" ? metroLimit : section === "canada" ? otherLimit : section === "toronto" ? 8 : 5;
export function withinDailyQuotas(items: {section: Section}[]) { return items.length <= editionLimit && items.filter(x=>x.section==="vancouver").length<=metroLimit && items.filter(x=>x.section!=="vancouver").length<=otherLimit && sections.every(s=>items.filter(x=>x.section===s).length<=sectionLimit(s)); }
// Only the title is used for routing general feeds. A dateline, agency office,
// or province alone is not proof that a story is local to a specific city.
const cityNames: [Section, RegExp][] = [
  ["vancouver", /\b(?:vancouver|burnaby|richmond|surrey|coquitlam|new westminster|delta|langley|maple ridge|port moody|white rock|pitt meadows|bowen island|port coquitlam|anmore|belcarra|lions bay|tsawwassen)\b/i],
  ["toronto", /\b(?:toronto|mississauga|brampton|markham|vaughan|scarborough|etobicoke|greater toronto)\b/i],
  ["calgary", /\bcalgary\b/i],
  ["ottawa", /\bottawa\b/i],
  ["montreal", /\bmontr[eé]al\b/i],
  ["edmonton", /\bedmonton\b/i],
];
export function classifySection(title: string, source: Section): Section {
  if (source !== "canada") return source;
  // Richmond Hill and Vancouver Island must never count toward the metro quota.
  title = title.replace(/\bRichmond Hill\b/gi,"Toronto").replace(/\bVancouver Island\b/gi," ");
  const matches = cityNames.filter(([, pattern]) => pattern.test(title));
  return matches.length === 1 ? matches[0][0] : "canada";
}
export function matchesSection(section: Section, tab: string) {
  // Canada is an inclusive national overview, not just federal stories.
  return tab === "all" || tab === "canada" || section === tab;
}
