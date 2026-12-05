import { describe, expect, it } from "vitest";
import { timeUntil } from "@/lib/until";
import { en } from "@/lib/i18n/en";
import { ru } from "@/lib/i18n/ru";

// Nha Trang is UTC+7: 18:00 local on 16 Nov is 11:00 UTC.
const at = (iso: string) => new Date(iso);

describe("timeUntil", () => {
  it("counts hours and minutes to tomorrow evening", () => {
    expect(timeUntil("2026-11-17", "20:30", at("2026-11-16T11:00:00Z"))).toEqual({ day: 1, hours: 26, minutes: 30 });
  });

  it("treats an after-midnight slot as the next calendar date", () => {
    // 22:00 on 16 Nov → 01:00 slot of opening day 16 Nov is 17 Nov 01:00.
    expect(timeUntil("2026-11-16", "01:00", at("2026-11-16T15:00:00Z"))).toEqual({ day: 1, hours: 3, minutes: 0 });
  });

  it("is today for a later slot the same date", () => {
    expect(timeUntil("2026-11-16", "20:30", at("2026-11-16T11:00:00Z"))).toEqual({ day: 0, hours: 2, minutes: 30 });
  });

  it("returns null once the time has passed", () => {
    expect(timeUntil("2026-11-16", "18:00", at("2026-11-16T11:00:00Z"))).toBeNull();
    expect(timeUntil("2026-11-16", "17:30", at("2026-11-16T11:00:00Z"))).toBeNull();
  });
});

describe("until copy", () => {
  it("reads like the mockup in English", () => {
    expect(en.ticket.until({ day: 1, hours: 26, minutes: 30 })).toBe("tomorrow, in 26 h 30 min");
    expect(en.ticket.until({ day: 0, hours: 0, minutes: 45 })).toBe("today, in 45 min");
    expect(en.ticket.until({ day: 0, hours: 3, minutes: 0 })).toBe("today, in 3 h");
    expect(en.ticket.until({ day: 4, hours: 98, minutes: 0 })).toBe("in 4 days");
  });

  it("has Russian forms", () => {
    expect(ru.ticket.until({ day: 1, hours: 26, minutes: 30 })).toBe("завтра, через 26 ч 30 мин");
    expect(ru.ticket.until({ day: 2, hours: 50, minutes: 0 })).toBe("через 2 дня");
    expect(ru.ticket.until({ day: 5, hours: 120, minutes: 0 })).toBe("через 5 дней");
  });
});
