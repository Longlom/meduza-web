import { describe, expect, it } from "vitest";
import { OPENING_SPAN_MIN, tonightPosition, tonightProgress } from "@/lib/tonight";

/** An instant at a given Vietnam wall-clock time (UTC+7). */
const vn = (hh: number, mm = 0) => new Date(Date.UTC(2026, 11, 5, hh - 7, mm));

describe("tonightProgress", () => {
  it("spans 12:00 to 02:00", () => {
    expect(OPENING_SPAN_MIN).toBe(840);
  });
  it("is 6/14 at 18:00", () => {
    const p = tonightProgress(vn(18));
    expect(p.open).toBe(true);
    expect(p.fraction).toBeCloseTo(6 / 14);
    expect(p.clock).toBe("18:00");
  });
  it("counts after midnight toward the previous opening day", () => {
    expect(tonightProgress(vn(25)).fraction).toBeCloseTo(13 / 14); // 01:00 next day
  });
  it("starts at 0 at opening", () => {
    const p = tonightProgress(vn(12));
    expect(p).toMatchObject({ open: true, fraction: 0 });
  });
  it("is closed and empty at 02:30 and 10:00", () => {
    expect(tonightProgress(vn(26, 30))).toMatchObject({ open: false, fraction: 0, clock: "02:30" });
    expect(tonightProgress(vn(10))).toMatchObject({ open: false, fraction: 0, clock: "10:00" });
  });
  it("places midnight at 12/14", () => {
    expect(tonightPosition("00:00")).toBeCloseTo(12 / 14);
    expect(tonightPosition("12:00")).toBe(0);
  });
});
