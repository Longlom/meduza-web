# Tasks

## 1. Tokens and logic

- [x] 1.1 Add motion tokens `sonar` (3s) and `grow` (1600ms). Run `npm run tokens`. Verify that the generated CSS contains them.
- [x] 1.2 Add `lib/tonight.ts` with `tonightProgress(now)`, and Vitest cases for 18:00 (6/14), 01:00 (13/14), 02:30 and 10:00 (closed, 0) and 12:00 (0, open). Verify that it uses Vietnam time whatever the machine zone.

## 2. Copy

- [x] 2.1 Add EN and RU strings: the eyebrow, `titleLead`/`titleAccent`, `tonightAria`, `signoff`; change the EN `contactTitle` to "Talk to Meduza". Verify with a Vitest test that the keys exist in both locales.

## 3. Visit: phone (390 px first)

- [x] 3.1 Elite pin in `VisitMap` (bubble, jellyfish, sonar, bob, label) on the map and in the fallback. Verify that the map tap and the credit still work and that the pin is `aria-hidden`.
- [x] 3.2 Head (eyebrow, "Find *Meduza*", full address, Directions with icon and sheen), the hours card with the open pulse and `TonightLine`, the elite contact rows, the plankton and the staggered rise. Verify that there is no hydration warning, that the tonight description is announced, and that rows are at least 44 px. Check at 390 px against `m5-visit-elite.dc.html`.
- [x] 3.3 `HomeFooter` with `tagline` and `compact`, used at the end of Visit. Verify that Home looks unchanged at 390 and 1440 px.

## 4. Desktop

- [x] 4.1 Carry the pieces into the two-column layout: the pin on the sticky map, the head, the cards and the signature across both columns. Verify that there is no sideways scroll at 900, 1280 and 1440 px.

## 5. Integration

- [x] 5.1 Reduced-motion block, confirmed by flipping the media rules (no running animations). Run `npm run typecheck`, `npm test`, `npm run check:tokens` and `npm run build`. Check RU at 390 px. Take screenshots at 390 and 1440 px and list every difference from `m5-visit-elite.dc.html`.
