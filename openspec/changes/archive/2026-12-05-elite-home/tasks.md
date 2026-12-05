# Tasks

## 1. Design-system pieces

- [x] 1.1 Add the Home tokens (motion `ken(-lg)`, `drift-a/b/c`, `letter(-lg)`, `rise`, `breath-cta`, `sheen-loop`, `sheen-delay`, `marquee(-lg)`, `bob(-fast)`; type `wordmark`; shadow `cta-breath(-lg)`, `cover-glow`) to `tokens.json` and run `npm run tokens`. Verify that the generated `tokens.css` contains them and that existing tokens are unchanged.
- [x] 1.2 Build `Sheen` (`aria-hidden`, `pointer-events: none`, clipped by its host, interval and delay from tokens, hidden under reduced motion) and add `SparkIcon` to `icons.tsx`. Show Sheen in a primary button in the style guide and document it in the README. Verify in the browser that the button still clicks, that its accessible name is unchanged, and that the hex grep is clean. Check at 390 px against the CTA in `m1-home-elite.dc.html`.
- [x] 1.3 Build `Marquee` (`items`, `size` md/lg, list duplicated for a seamless `-50%` loop, alternating outline words, `SparkIcon` separators, `aria-hidden`, still under reduced motion). Show it in the style guide under Glow and Lantern and document it. Verify that the style guide at 390 px has no horizontal scroll, that the loop has no visible jump, and that the hex grep is clean. Check at 390 px against `m1-home-elite.dc.html` and at 1440 px against `desktop-home-elite.dc.html`.

## 2. Copy

- [x] 2.1 Add EN and RU strings: featured switch labels and the per-set "See all" labels, the ticker words, the footer tagline and copyright, and the nav "Meduza" home link. Verify with a Vitest test that every new key exists in both locales, and that `npm run check:tokens` passes. No layout change yet.

## 3. Home: phone (390 px first)

- [x] 3.1 Hero: Ken Burns on the photo, two drifting pale `Jellyfish`, `<Plankton count={6}>`, the surfacing outlined MEDUZA wordmark, the staggered rise of the copy, and the CTA with `JellyGlyph`, breath and `Sheen`. Keep `OpenStatus`, the headline and the links. Verify that none of the decoration is in the accessibility tree, that taps pass through, that the first screen at 390 × 844 shows the status, headline and Book button, and that nothing sits under the status bar. Check at 390 px against `m1-home-elite.dc.html`.
- [x] 3.2 Quick-action tile glow and hover lift, plus the `Marquee` ticker below the actions. Verify that the 44 px targets are kept and there is no horizontal scroll at 375 and 390 px. Check at 390 px against `m1-home-elite.dc.html`.
- [x] 3.3 Featured switch: `SlidingSegmented` (Signature cocktails / Brunch) starting from the daypart. The choice overrides the clock, the accent, eyebrow, title and "See all" follow it, and the cards fade in staggered with paired keyframes. Add a test for the set selection (`choice ?? daypart`). Verify that there are no hydration warnings in the console, that arrow keys switch, that switching at 20:00 shows brunch in Lantern, and that `npm test` passes. Check at 390 px against `m1-home-elite.dc.html`.
- [x] 3.4 Experience cards with outlined 01/02/03 numbers in their accents and hover zoom and arrow nudge, the fanned cover stack with Cocktails in front and the "33 pages" total computed from page counts, and the Pearl Visit card with the bobbing Lantern `Jellyfish` and "sunset." no longer serif. Verify that each cover link is ≥ 44 px at 375 px, that only "Relax." is serif italic on the page, and that Pearl contrast is ≥ 4.5:1. Check at 390 px against `m1-home-elite.dc.html`.
- [x] 3.5 `HomeFooter`: a bobbing glowing `Jellyfish`, an outlined MEDUZA and the tagline, clearing the tab bar. Verify that only the tagline is read by a screen reader and that the footer is fully visible above the tab bar at 390 × 844. Check at 390 px against `m1-home-elite.dc.html`.

## 4. Home: desktop

- [x] 4.1 Desktop hero (three drifting jellyfish, the `clamp` wordmark, larger rise, CTA plus "Open the menu"), the large ticker, the featured head with the switch beside the "See all" link, cards in a 560 px row with numbers top left, the menus panel with glow and the larger fan, the two-column visit block with `VisitMap`, and the desktop footer row with VAT notes and ©. Verify that there is no horizontal scroll at 900, 1280 and 1440 px, that a click on the map opens maps, and that the phone layout is unaffected. Check at 1440 px against `desktop-home-elite.dc.html`.
- [x] 4.2 Desktop nav: `JellyGlyph` + MEDUZA brand, the "Meduza" home link first (current on Home), and glowing underlines on hover and current in `components.css`. Verify that the nav doesn't wrap at 900 px, that the current link is right on Home, Menu, Book and Visit, and that keyboard focus is visible. Check at 1440 px against `desktop-home-elite.dc.html`, and look at the menu, book and visit pages at 1440 px.

## 5. Integration

- [x] 5.1 Add the reduced-motion block in `home.css` and confirm that the library pieces stop. Run `npm run typecheck`, `npm test`, `npm run check:tokens` and `npm run build` at the root, and `npm run build` in `design-system/`. Do a keyboard and screen-reader pass and a reduced-motion pass. Take screenshots of Home at 390 px and 1440 px in the evening (Glow) and the day (Lantern) states, and list every difference from both elite screens in the change summary.

## Workflow follow-up

- Archive `elite-menu-reader` before this change, so the `ui-ambient-pieces` spec exists when this change's ADDED requirements merge into it.
