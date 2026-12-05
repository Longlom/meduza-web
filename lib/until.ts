import { diffDays, slotCalendarDate, slotInstant, venueClock } from "@/lib/time";

/**
 * How far away a booking is, for the ticket's "tomorrow, in 26 h 30 min" line.
 * `day` compares Nha Trang calendar dates (the slot's real date, so 01:00 counts as the next date).
 * Returns null once the booking time has passed.
 */
export type Until = { day: number; hours: number; minutes: number };

export function timeUntil(openingDay: string, time: string, now: Date): Until | null {
  const ms = slotInstant(openingDay, time).getTime() - now.getTime();
  if (ms <= 0) return null;
  const total = Math.ceil(ms / 60_000);
  return {
    day: diffDays(venueClock(now).dateKey, slotCalendarDate(openingDay, time)),
    hours: Math.floor(total / 60),
    minutes: total % 60
  };
}
