import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";

describe("elite visit copy", () => {
  it("has the eyebrow, title, tonight line and sign-off in EN and RU", () => {
    for (const locale of ["en", "ru"] as const) {
      const v = getDict(locale).visit;
      for (const s of [v.eyebrow, v.titleLead, v.titleAccent, v.signoff, v.contactTitle]) expect(s.length).toBeGreaterThan(0);
      expect(v.tonightAria("12:00", "02:00", "18:00")).toContain("18:00");
      expect(v.tonightAria("12:00", "02:00", null)).toContain("12:00");
    }
    expect(getDict("en").visit.contactTitle).toBe("Talk to Meduza");
  });
});
