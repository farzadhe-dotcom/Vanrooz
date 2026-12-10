import { describe, expect, it } from "vitest";
import { classifySection, matchesSection, sections, sectionLimit } from "../shared/sections";
describe("national coverage", () => {
  it.each([["Toronto housing update","toronto"],["Calgary transit","calgary"],["Ottawa bus changes","ottawa"],["Montréal arts","montreal"],["Edmonton health centre","edmonton"],["Burnaby infrastructure","vancouver"],["Alberta budget","canada"],["Toronto and Vancouver trade","canada"]])("routes %s", (title, expected) => {
    expect(classifySection(title, "canada")).toBe(expected);
  });
  it("includes all cities in Canada and isolates city tabs", () => {
    for (const s of sections) expect(matchesSection(s,"canada")).toBe(true);
    expect(matchesSection("toronto","vancouver")).toBe(false);
    expect(sectionLimit("canada")).toBe(10);
  });
});
