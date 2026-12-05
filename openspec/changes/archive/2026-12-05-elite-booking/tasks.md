# Tasks

## 1. Design-system pieces

- [x] 1.1 Add tokens: color `violet.300`; motion `swim-glide`, `pop`, `surface`, `ring`; shadow `pick-glow`, `field-ring`. Run `npm run tokens`. Verify that the generated CSS contains them and that existing tokens are unchanged.
- [x] 1.2 Build `ProgressSwimmer` and `GuestJellies` (`aria-hidden`, glide and jelly-in, reduced-motion stop). Show them in the style guide and document them in the README. Verify that `value={0.5}` sits in the middle, that `count={12}` shows 10 glyphs plus "+2", and that the hex grep is clean. Check at 390 px against the header and guests block in `m3-booking-elite.dc.html`.
- [x] 1.3 Build `TicketCard` (media, tone, top/bottom slots, perforation with notches filled from `--mz-ticket-notch`), and add the slot group `tone` dot and the pick pop and glow to `DateStrip`/`TimeSlots`. Show them in the style guide (booking section) and document them. Verify that the notches match the page background in Abyss and Pearl, that arrow and tap picking still work, and that there is no horizontal scroll at 390 px. Check against the sent ticket in `m3-booking-elite.dc.html` and the summary in `desktop-booking-elite.dc.html`.

## 2. Copy

- [x] 2.1 Add EN and RU strings: booking eyebrows, the desktop eyebrow, the "My evening" title parts, the sent-moment eyebrow, title and line, and the inline cancel confirm (`cancelAsk`, `keepIt`, `yesCancel`). Verify with a Vitest test that the keys exist in both locales, and that `npm run check:tokens` passes.

## 3. Booking flow: phone (390 px first)

- [x] 3.1 Header with the MEDUZA eyebrow and `ProgressSwimmer`; picks with glow and pop; slot tones (day lantern, evening glow, late violet); the guests card with `GuestJellies`; the step slide; the staggered details fields and focus glow; the sticky button with glyph and `Sheen`; plankton ambience. Verify that the flow still validates, jumps back to the step with an error, and submits; that taps reach every control; that the header and button respect the safe areas; and that there is no sideways scroll. Check at 390 px against `m3-booking-elite.dc.html` (both steps).

## 4. Sent moment and My booking: phone

- [x] 4.1 Set the one-time `sessionStorage` marker on submit, and play the arrival on the matching ticket once (surfacing jellyfish, ripples, "Request sent"). Add a test for the read-and-clear helper. Verify that reopening the ticket shows no arrival, that private-mode errors are swallowed, and that no data appears in the URL. Check at 390 px against the Sent state of `m3-booking-elite.dc.html`.
- [x] 4.2 Move the ticket onto `TicketCard`: "My evening" title, drifting jellyfish, status pill with live pulse, `GuestJellies` line, the status looks (changed amber and desaturated, cancelled grey and struck through), the waiting timeline pulse and elite action tiles. Replace the cancel sheet with the inline confirm behind `SHOW_CANCEL`. Verify that with the flags off no Change or Cancel control shows; that with the flag temporarily on in dev the confirm shows Keep it / Yes, cancel (then restore the flag); and that the status is announced. Check at 390 px against `m4-my-booking-elite.dc.html` in all three statuses.

## 5. Desktop

- [x] 5.1 Desktop booking: eyebrow and title, glass cards, and the `TicketCard` summary with photo, drifting jellyfish and button with sheen. Desktop ticket page with the same elite pieces in its two columns. Verify that there is no horizontal scroll at 900, 1280 and 1440 px, that the phone layout is unaffected, and that the summary updates live. Check at 1440 px against `desktop-booking-elite.dc.html`.

## 6. Integration

- [x] 6.1 Add the reduced-motion blocks and confirm that the library pieces stop (emulated by flipping the media rules). Run `npm run typecheck`, `npm test`, `npm run check:tokens` and `npm run build` at the root, and `npm run build` in `design-system/`. Do a keyboard and screen-reader pass through the whole flow and the ticket. Take screenshots at 390 px and 1440 px, and list every difference from the three elite screens in the change summary.

## Workflow follow-up

- Archive `elite-menu-reader`, then `elite-home`, then this change, so the `ui-ambient-pieces` ADDED requirements merge in order.
