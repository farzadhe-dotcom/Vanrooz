export const sections = ["canada", "vancouver", "toronto", "calgary", "ottawa", "montreal", "edmonton"] as const;
export type Section = (typeof sections)[number];
export const sectionLabels: Record<Section, string> = {
  canada: "کانادا", vancouver: "ونکوور", toronto: "تورنتو",
  calgary: "کلگری", ottawa: "اتاوا", montreal: "مونترال", edmonton: "ادمونتون",
};
export const editionLimit = 13;
export const sectionLimit = (section: Section) => section === "canada" ? 10 : 3;
// Only the title is used for routing general feeds. A dateline, agency office,
// or province alone is not proof that a story is local to a specific city.
const cityNames: [Section, RegExp][] = [
  ["vancouver", /\b(?:vancouver|burnaby|richmond|surrey|coquitlam|new westminster|delta|langley|maple ridge|port moody|white rock)\b/i],
  ["toronto", /\b(?:toronto|mississauga|brampton|markham|vaughan|scarborough|etobicoke|greater toronto)\b/i],
  ["calgary", /\bcalgary\b/i],
  ["ottawa", /\bottawa\b/i],
  ["montreal", /\bmontr[eé]al\b/i],
  ["edmonton", /\bedmonton\b/i],
];
export function classifySection(title: string, source: Section): Section {
  if (source !== "canada") return source;
  const matches = cityNames.filter(([, pattern]) => pattern.test(title));
  return matches.length === 1 ? matches[0][0] : "canada";
}
export function matchesSection(section: Section, tab: string) {
  // Canada is an inclusive national overview, not just federal stories.
  return tab === "all" || tab === "canada" || section === tab;
}
