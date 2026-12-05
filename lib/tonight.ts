import { OPEN_FROM, OPEN_TO } from "@/lib/venue";
import { fromMin, isOpenNow, toMin, venueClock } from "@/lib/time";

/** Length of one opening day in minutes (12:00 → 02:00 = 840). */
export const OPENING_SPAN_MIN = (toMin(OPEN_TO) - toMin(OPEN_FROM) + 1440) % 1440;

export interface TonightProgress {
  open: boolean;
  /** 0–1 share of tonight's opening day already gone; 0 when closed. */
  fraction: number;
  /** Vietnam wall-clock time, "HH:MM". */
  clock: string;
}

/**
 * Where "now" sits in tonight's opening day, in Vietnam time. Times after midnight belong to the
 * opening day that began at 12:00 the day before.
 */
export function tonightProgress(now: Date): TonightProgress {
  const { minutes } = venueClock(now);
  const clock = fromMin(minutes);
  if (!isOpenNow(now)) return { open: false, fraction: 0, clock };
  const since = (minutes - toMin(OPEN_FROM) + 1440) % 1440;
  return { open: true, fraction: Math.min(1, Math.max(0, since / OPENING_SPAN_MIN)), clock };
}

/** Position of a wall-clock label on the line (e.g. "00:00" → 12/14). */
export function tonightPosition(hhmm: string): number {
  return ((toMin(hhmm) - toMin(OPEN_FROM) + 1440) % 1440) / OPENING_SPAN_MIN;
}
