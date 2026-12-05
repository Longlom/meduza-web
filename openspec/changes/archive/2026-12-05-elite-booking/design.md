# Design

## Context

See proposal.md and the two spec deltas. Current state of the code:

- **`components/BookingFlow.tsx` (469 lines, client).** One form holding two `bk-card` sections; `data-step` on `.bk` shows one of them on a phone, while desktop shows both plus the `bk-aside` summary.
  - The phone header `bk-mhead` has close/back, the label, the count and a two-segment `bk-progress`.
  - The sticky `bk-cta` has the summary and a Continue or Submit `Button`.
  - It uses `@meduza/ui` `DateStrip`, `TimeSlots`, `Stepper`, `TextField` and `TextArea`.
  - On success it saves the record locally (`saveBooking`/`saveChange`) and `router.push`es to `/{locale}/booking/{ref}`.
- **`components/booking/Ticket.tsx` (327 lines, client).** It reads the record from `useMyBookings()`.
  - Statuses are pending, changed and cancelled.
  - The timeline comes from the record.
  - Action tiles: directions, message, calendar. Change and cancel sit behind `SHOW_CHANGE`/`SHOW_CANCEL = false`, and cancel uses a `BottomSheet`.
- **Styles:** `app/booking.css` (332 lines) and `app/ticket.css` (156 lines).
- **From earlier steps:**
  - `JellyGlyph`, `Jellyfish`, `Plankton`, `Sheen` and `SlidingSegmented`
  - tokens `glide`, `rise`, `stagger(-lg)`, `bob`, `drift-*`, `ken` and the jelly/dot glows
  - the paired-keyframe restart trick and the reduced-motion hard stop
- **Slot groups** in `lib/slots.ts`: day (12:00–16:30), evening (17:00–21:30) and late (22:00–02:00), with ids `day | evening | late`.

## Goals / Non-Goals

**Goals:**
- Presentation only. The steps, fields, validation, submit, local records, statuses and flags behave exactly as today.
- Reusable library pieces (ticket card, swimmer, guest jellies) instead of page-specific markup.
- A sent moment without a new route or step, and no personal data in URLs.

**Non-Goals:**
- Showing Change or Cancel to guests.
- Server confirmation.
- Hold-policy copy.

## Decisions

1. **`ProgressSwimmer` (`@meduza/ui`).**
   - Props: `value` (0–1) and `className`.
   - Markup: an `aria-hidden` track with a fill (`width: calc(var(--_v) * 100%)`) and a 22 px `JellyGlyph` rotated 90° at `left: calc(var(--_v) * 100% - 11px)`.
   - Both transition over `--mz-motion-swim-glide` (800 ms, new token) with the Drift easing. The fill is a gradient from the faint accent to the accent, with `--mz-shadow-dot-glow`.
   - It replaces the two-segment `bk-progress`. The visible "1 of 2" text stays.

2. **`GuestJellies` (`@meduza/ui`).**
   - Props: `count` and `max` (default 10). It renders `min(count, max)` `JellyGlyph` (filled, glow), plus `+N` text when over.
   - Keys are indices, so only a newly added glyph mounts and plays `mz-jelly-in` (fade, rise and scale; `--mz-motion-rise`).
   - `aria-hidden`. Placed under the `Stepper` inside a `.bk-guests` card in the flow, and in the ticket's guest line.

3. **`TicketCard` (`@meduza/ui`).** Named so it does not clash with the app's `Ticket` page component.
   - `<TicketCard media={…} tone="accent|lantern|muted" top={…} bottom={…} />`.
   - The perforation is a `.mz-ticket__tear` with a dashed top border and two 18 px notch circles positioned outside the padding. The notches are filled with `--mz-ticket-notch` (default `var(--mz-bg)`), so they work on any page background.
   - Tone sets the border and glow (accent 22–28%, lantern 30%, muted line).
   - Used by the desktop booking summary and the My booking ticket. The existing `tk-ticket` markup moves onto it.

4. **Slot tone and pop (`DateTime.tsx`).**
   - `SlotGroup` gains `tone?: 'lantern' | 'glow' | 'violet'`, rendered as an `aria-hidden` dot (`.mz-slots__dot--{tone}`) before the label. The flow maps day to lantern, evening to glow and late to violet.
   - New colour token `color.violet.300` (#B5A2F0, from the mockup) with a dot-glow mix.
   - Pop: the selected `.mz-date`/`.mz-slot` gets `animation: mz-pick-pop` (scale .9 → 1.08 → 1, 420 ms, new token `pop`) under no-preference, and a glow `box-shadow` mixed from the accent.
   - The pop is keyed by the `aria-pressed` change: the newly pressed element starts the animation when it gains the attribute. No paired names are needed because each pick moves to a different element. Re-picking the same item does nothing, which is fine.

5. **Flow motion.**
   - The step slide is `data-step` on `.bk`, with `.bk-card[data-active="true"]` playing `bk-step` (translateX 28 px → 0, `--mz-motion-glide`).
   - Each change of `step` swaps which card is active, so the newly active card animates, with no paired names.
   - The details fields get `--_i` and `bk-rise` with a `--mz-motion-stagger-lg` step.
   - Field focus glow: `.bk .mz-field__control:focus` gets an accent border and `0 0 0 4px accent-soft`, plus a glow mixed from the accent. This is scoped to booking so other forms stay the same.

6. **Send button.** The Continue/Submit `Button`s add `mz-sheen-host`, a `JellyGlyph` start icon (Submit only, as in the mockup), and `<Sheen delay={1.5} />`. The disabled state hides the sheen (`.mz-btn:disabled .mz-sheen { display: none }`).

7. **Ambience.** A `.bk-ambience` (`aria-hidden`, fixed, `pointer-events: none`, z-index under the form) with `<Plankton count={4} />` on phone and 6 on desktop.

8. **Sent moment.**
   - Before `router.push`, the flow writes `sessionStorage['mz-just-sent'] = reference`. This is the same tab, has no PII, and nothing goes in the URL.
   - On mount, `TicketBody` reads it. If it equals this reference, it sets `arrival = true` and removes the key, so it plays once.
   - With `arrival`, the page renders a `.tk-arrival` header above the ticket:
     - an `aria-hidden` stage with two ripple rings and `<Jellyfish size={110} />` in surface and bob wrappers
     - the MEDUZA eyebrow
     - "Request *sent*" as an `h2` (serif on "sent" replaces "evening" for that visit only, so serif stays once on the screen)
     - the mockup's line, "It's with Meduza now…"
   - Without `arrival`, the header is "My *evening*".
   - Focus and announcement: the existing `role="status"` pill already announces the status, so the arrival adds no live region.
   - `sessionStorage` failures (private mode) are caught, and the page simply skips the arrival.

9. **Ticket statuses.**
   - `data-status` on the card drives the CSS:
     - pending: accent border and glow, jellyfish visible and drifting
     - changed: lantern tone, photo `filter: saturate(.6)`, jellyfish at 0.4
     - cancelled: muted tone, `grayscale(1) brightness(.6)`, no jellyfish
   - Changed and cancelled strike through the date in secondary colour.
   - The status pill dot pulses (`tk-live`) only when pending.
   - The waiting timeline dot uses the `tk-wait` ring pulse.

10. **Inline cancel (flagged).**
    - The `BottomSheet` is replaced by an inline `role="group"` block rendered under the actions when `askCancel` is set. It holds the question (`t.cancelAsk(ref)`), Keep it (secondary) and Yes, cancel (danger fill using `--mz-color-danger-400` via a new `.tk-confirm__yes`).
    - `confirmCancel()` is unchanged.
    - The block is only reachable when `SHOW_CANCEL` is true. The flags stay false.
    - The cancel copy keys already exist for the sheet; reuse them where they match and add `cancelAsk`, `keepIt` and `yesCancel` in EN and RU.

11. **Desktop.**
    - The intro gets an eyebrow ("MEDUZA · RESTAURANT-LOUNGE", from i18n) and the large title.
    - The cards are glass panels (`color-mix(var(--mz-surface) 85%)`, `--mz-radius-xl`).
    - The aside becomes `TicketCard` with the tank photo (Ken Burns), a drifting `Jellyfish` (60 px), the MEDUZA · NHA TRANG label, "Your table", the dl, the tear and the button.
    - The 7-day grid layout of `DateStrip` on desktop already exists, so only the visuals change.

12. **Tokens to add:**
    - color `violet.300`
    - motion `swim-glide` 800 ms, `pop` 420 ms, `surface` 1400 ms, `ring` 2.8 s
    - shadow `pick-glow` "0 0 24px -2px", `field-ring` "0 0 0 4px"

13. **Reduced motion.** `@media (prefers-reduced-motion: reduce)` blocks in `booking.css` and `ticket.css` stop the step slide, field rise, arrival surface, ripples, bob, drift, live and wait pulses, and Ken Burns. The library pieces stop themselves. All animations live under `no-preference`, so content is visible by default.

## Risks / Trade-offs

- [The arrival overlaps the ticket on short phones] → The stage is about 140 px tall above the title, and the page scrolls normally. Check at 390 × 700.
- [`sessionStorage` set but the push fails] → The key is only read for the matching reference, and it is overwritten on the next send.
- [Restyling the shared `DateStrip`/`TimeSlots` changes the style guide] → The changes are additive (tone dot, pop, glow). Check the style guide's booking section at 390 px.
- [The violet token is used only for late slots] → Documented in the README colour table, so it is not mistaken for a mood.

## Migration Plan

Additive presentation change. To roll back, revert. Archive order: `elite-menu-reader`, then `elite-home`, then this change, because of the shared `ui-ambient-pieces` delta.
