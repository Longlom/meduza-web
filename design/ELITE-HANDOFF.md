# Elite direction — handoff

A richer visual pass on every screen: jellyfish motion, bioluminescent ambience and Meduza branding throughout. The `*-elite.dc.html` files in `design/screens/` are the visual source for this pass. The original screens stay as they are; where an elite screen exists, it wins.

| Elite screen | Replaces | Width |
|---|---|---|
| `m1-home-elite.dc.html` | `m1-home.dc.html` | 390 |
| `m2-menu-reader-elite.dc.html` | `m2-menu-reader.dc.html` | 390 |
| `m3-booking-elite.dc.html` | `m3-booking.dc.html` | 390 |
| `m4-my-booking-elite.dc.html` | `m4-my-booking.dc.html` | 390 |
| `m5-visit-elite.dc.html` | `m5-visit.dc.html` | 390 |
| `desktop-home-elite.dc.html` | `desktop-home.dc.html` | 1440 |
| `desktop-menu-elite.dc.html` | `desktop-menu.dc.html` | 1440 |
| `desktop-booking-elite.dc.html` | `desktop-booking.dc.html` | 1440 |

The mockups use raw hex values and inline keyframes. In the app, every colour, radius, shadow and duration must come from `--mz-*` tokens (CLAUDE.md). Add missing ones to `design-system/tokens/tokens.json` and run `npm run tokens`.

## New pieces for `@meduza/ui`

Build these once and reuse them. Do not copy SVG markup into each page.

1. **`Jellyfish`**: the animated SVG (bell, 4 tentacles, 2 oral arms). The bell pulses (`scale(1.08, .86)` at 40%) and the tentacles sway (`skewX ±5deg`), both about 2.8–3.2 s, ease-in-out, infinite. Props: `size`, `tone` (glow | lantern | pearl), `speed`, `paused`.
2. **`JellyGlyph`**: the small 24 px version used in the logo row, tab bar, CTAs and guest counter.
3. **`JellyfishButton`**: the page-turn button in the menu readers (64 px mobile, 84 px desktop), rotated ±90° so it swims bell-first. It has a halo, a chevron in the bell, hover = swim 6–8 px forward and pulse faster, press = squeeze and dart, disabled = fade to 0.28 and sink. A real `<button>` with `aria-label`.
4. **`Plankton`**: decorative rising specks (`aria-hidden`, `pointer-events: none`), 4–8 per screen.
5. **`Sheen`**: a light band that sweeps across the primary CTA every ~4.5 s.
6. **`Ticket`**: a card with a dashed perforation and side notches (booking sent, My booking, desktop summary).
7. **`ProgressSwimmer`**: a progress line with a jellyfish riding at the current position (booking steps).
8. **`GuestJellies`**: one `JellyGlyph` per guest, up to 10, then `+N`.
9. **`Marquee`**: the MEDUZA ✦ COCKTAILS ✦ … ticker, `aria-hidden`.
10. **`SlidingSegmented`**: an upgrade to `SegmentedControl` in which the pearl indicator glides between options.

Motion tokens to add: `--mz-motion-pulse` (2.8 s), `--mz-ease-drift` (`cubic-bezier(.16,1,.3,1)`, already Drift), plus page-turn 620–680 ms and stagger steps of 35–60 ms. **Everything stops under `prefers-reduced-motion`.**

## Behaviour rules this pass relies on

- **Mood follows the menu.** Cocktails use Glow (cyan); Brunch and Dinner use Lantern (amber). The jellyfish, glow, specks and progress bar change with it. Use `data-mood`.
- **Serif italic once per screen** (design-system rule). "sunset." on the Visit cards is no longer serif.
- **Booking statuses** follow the README: only *Request sent*, *Changed* and *Cancelled*. Never "Confirmed" and never "a hostess will confirm". The CTA reads "Send request to Meduza".
- **My booking cancel** asks inline first ("Send Meduza a cancellation request for MDZ-…?" with Keep it / Yes, cancel), then greys the ticket.
- **Page turns** animate from the side you are moving toward (slight 3D swing), followed by a sheen.
- Large MEDUZA watermarks, outlines and tickers are decorative: `aria-hidden`, and they never carry information.

## Placeholders (do not invent)

`[HOURS]`, `[BRUNCH END]`, `[TIME]`, `[HOLD POLICY]`, `[PHONE]`, `[@HANDLE]`, `[ZALO NUMBER]`, `[DRESS CODE]`, `[CARDS · CASH · QR]`, `[AGE / ZONE RULE]`, `[MAP EMBED]`, `[STREET ADDRESS]` (Visit; Home shows 157 Nguyễn Thiện Thuật, so confirm which is right).

## Suggested order

1. Tokens and the `@meduza/ui` pieces above, shown in the style guide (`design-system/demo`).
2. Menu reader (mobile + desktop): `JellyfishButton`, page turns, mood switch.
3. Home (mobile + desktop).
4. Booking flow, sent state and My booking.
5. Visit.

After each step, compare against the matching elite screen at 390 px and 1440 px and list what differs.
