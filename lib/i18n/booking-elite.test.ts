import { describe, expect, it } from "vitest";
import { getDict } from "@/lib/i18n";

describe("elite booking copy", () => {
  it("has the eyebrows, titles, sent moment and inline confirm in EN and RU", () => {
    for (const locale of ["en", "ru"] as const) {
      const d = getDict(locale);
      const b = d.book;
      const t = d.ticket;
      for (const s of [b.brand, b.desktopEyebrow, b.ticketLabel, t.eyebrow, t.titleLead, t.titleAccent, t.sentLead, t.sentAccent, t.sentLine, t.keepIt, t.yesCancel]) {
        expect(s.length).toBeGreaterThan(0);
      }
      expect(t.cancelAsk("MDZ-2417")).toContain("MDZ-2417");
    }
  });
});
