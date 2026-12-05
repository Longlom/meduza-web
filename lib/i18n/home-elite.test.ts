import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";

describe("elite home copy", () => {
  it("has the switch, ticker, footer and nav strings in EN and RU", () => {
    for (const locale of ["en", "ru"] as const) {
      const d = getDict(locale);
      const f = d.home.featured;
      for (const s of [f.switchLabel, f.switchSig, f.switchBrunch, f.openSig, f.openBrunch]) expect(s.length).toBeGreaterThan(0);
      expect(d.home.ticker).toHaveLength(5);
      expect(d.home.footerTagline.length).toBeGreaterThan(0);
      expect(d.home.copyright(2026)).toContain("2026");
      expect(d.nav.homeAria.length).toBeGreaterThan(0);
    }
  });
});
