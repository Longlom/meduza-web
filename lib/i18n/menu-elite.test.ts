import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";
import { MENU_IDS } from "@/lib/menu/manifest";

describe("elite menu reader copy", () => {
  it("has the title words, eyebrow and keys hint in EN and RU", () => {
    for (const locale of ["en", "ru"] as const) {
      const t = getDict(locale).menu;
      for (const id of MENU_IDS) expect(t.titleWords[id].length).toBeGreaterThan(0);
      expect(t.titleBefore.length).toBeGreaterThan(0);
      expect(t.brandEyebrow.length).toBeGreaterThan(0);
      expect(t.keysHint.length).toBeGreaterThan(0);
    }
  });
});
