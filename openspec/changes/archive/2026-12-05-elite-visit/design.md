# Design

## Context

- **`app/[locale]/(site)/visit/page.tsx` (server):** `VisitMap`, a `vs-head` (title, address, Directions), then `VisitHours` and `VisitContacts`.
- **`VisitMap`:** an OpenStreetMap iframe, `pointer-events: none`, and a full-cover tap link to Google Maps.
  - The pin is a `LocationIcon` in a 64 px accent circle.
  - It has the credit and an "Open in Maps" button.
  - If the embed were ever a placeholder, it falls back to a dark slot.
- **`VisitHours` (server):**
  - `OpenStatus` (a client badge built on `StatusBadge`), plus the rows Every day, Brunch (12:00 – 16:00) and Kitchen closes (00:30), all confirmed in `lib/venue-info.ts`.
- **`VisitContacts` (server):** Telegram, Zalo, Instagram and Call rows. A row is a link only when its value is confirmed.
- **`app/visit.css`:** 136 lines; the phone column, plus a two-column grid from 900 px with a sticky map.
- **From earlier steps:** `Jellyfish`, `JellyGlyph`, `Plankton`, `Sheen`, `HomeFooter` (gradient wordmark), and the bob, drift and rise tokens.
- **Time helpers in `lib/time.ts`:**
  - `venueClock(now)`
  - `currentOpeningDay(now)`
  - `isOpenNow(now)`
  - `toMin`
  - `OPEN_FROM` 12:00 and `OPEN_TO` 02:00

## Goals / Non-Goals

**Goals:**
- Presentation only.
- Reuse existing pieces.
- Make the tonight line a pure, tested function.

**Non-Goals:**
- Good to know
- Grab
- The route drawing
- A desktop redesign
- New venue facts

## Decisions

1. **Elite pin (`VisitMap`).**
   - Replace the `LocationIcon` circle with a `.vs-pin` stage:
     - two `.vs-pin__sonar` rings (`--mz-motion-sonar`, 3 s, the second offset by half)
     - a 64 px glass bubble (accent 16 % mix, `--mz-blur-chip`, glow from the accent) holding `<Jellyfish size={40} tone="glow">`, in a bob wrapper (`--mz-motion-bob-fast`)
     - a `.vs-pin__label` "MEDUZA" chip that rises in after the map settles
   - All of it is `aria-hidden`.
   - The same pin is used on the map and in the fallback slot.
   - The positioning keeps today's on-map offset.
2. **Head.**
   - Eyebrow from i18n.
   - `h1` with `titleLead` plus `<em class="mz-accent-serif">titleAccent</em>`, with a text glow mixed from the accent.
   - `<address>` uses `VENUE.addressFull`.
   - The Directions `VenueAction` keeps its classes and adds `mz-sheen-host`, an arrow/navigation icon and `<Sheen />`.
3. **Tonight line.**
   - **`lib/tonight.ts`:** `tonightProgress(now): { open: boolean; fraction: number; clock: string }`.
     - Minutes since 12:00 on the current opening day: `(toMin(clock) - toMin(OPEN_FROM) + 1440) % 1440`.
     - Divided by the span from 12:00 to 02:00 (840 minutes).
     - Clamped, and 0 when closed (10:00 → closed, fraction 0).
     - It uses `venueClock`, so it is always in Vietnam time.
   - **`components/visit/TonightLine.tsx` (client):**
     - It renders nothing that depends on the clock until mount (same pattern as `OpenStatus`), to avoid a hydration mismatch.
     - Markup: `role="img"` with `aria-label={t.tonightAria(OPEN_FROM, OPEN_TO, clock)}`; a track, a fill (`width: calc(var(--_f) * 100%)`, a gradient from lantern to glow) and a `JellyGlyph` at `left: calc(var(--_f) * 100% - 11px)`.
     - Labels: 12:00, the current clock (when open), 00:00 and 02:00. 00:00 is placed at 12/14.
     - It refreshes every 60 s.
     - The fill grows from 0 on first show (`--mz-motion-grow` 1600 ms) under no-preference.
4. **Open pulse.** In `.vs-card`, the open `StatusBadge` dot gets a ring pulse in `--mz-color-success-400`. This is scoped to Visit, so the shared badge stays unchanged.
5. **Contacts.**
   - Mark tiles get a gradient (surface-raised to surface) with a line border and the accent text.
   - `@media (hover: hover)`: on a linked row, a 6 % accent tint, the mark scales 1.08 with a glow, and the chevron nudges 4 px.
   - The EN heading becomes "Talk to Meduza".
6. **Signature.**
   - `HomeFooter` gains an optional `tagline` prop (default: today's home tagline) and a `compact` flag that drops the VAT and copyright row.
   - Visit renders `<HomeFooter tagline={t.visit.signoff} compact />`.
7. **Ambience and rise.**
   - A `.vs-ambience` holds `<Plankton count={4} />` (the component's minimum is 4; the mockup has 3).
   - The sections use `vs-rise` with `--_i` and a `--mz-motion-stagger-lg` step.
8. **Tokens:** motion `sonar` 3 s and `grow` 1600 ms. Nothing else is new.
9. **Reduced motion.** A `reduce` block stops the sonar (hidden), bob, pulse, growth, rise, the label rise and the sheen. `Plankton` and `Jellyfish` stop themselves.

## Risks / Trade-offs

- [The pin offset on the real map] → Keep today's `top: calc(50% + 8px)` centring; the bubble is the same 64 px size.
- [Tonight line at a closed hour] → It is empty, with no "now" label; the badge already says Closed.
- [The `HomeFooter` change affects Home] → The defaults keep Home identical. Check Home at 390 and 1440.

## Migration Plan

Additive presentation change; revert to roll back. Archive after `elite-booking`.
