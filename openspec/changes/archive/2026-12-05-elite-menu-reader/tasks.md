# Tasks

## 1. Design-system pieces

- [x] 1.1 Add motion tokens `sheen` 1100ms, `breath` 7s, `glide` 560ms and `title-fade` 520ms, plus the type token `watermark` (phone 96px, desktop clamp), to `tokens.json`, then run `npm run tokens`. Verify that the generated `tokens.css` contains them and that existing tokens are unchanged. No UI yet.
- [x] 1.2 Add the `sliding` option and the `SlidingSegmented` export (gliding pill, 44 px options, accent glow, reduced-motion jump), with styles in `components.css`. Show it in the style guide and document it in the README. Verify arrow keys and roles in the browser, that the pill glides under Mood Glow and Lantern, and that the hex grep is clean. Check at 390 px against the menu switch in `m2-menu-reader-elite.dc.html` and at 1440 px against `desktop-menu-elite.dc.html`.
- [x] 1.3 Build `Plankton` (deterministic presets, count clamped 4–8, `--mz-plankton-rise`, `aria-hidden`, `pointer-events: none`, reduced-motion stop). Show it in the style guide and document it in the README. Verify in the browser that `count={10}` draws 8, that taps pass through, and that the hex grep is clean. Check at 390 px against `m2-menu-reader-elite.dc.html` and at 1440 px against `desktop-menu-elite.dc.html`.

## 2. Mood and copy

- [x] 2.1 Add `menuMood()` to `lib/menu/manifest.ts` with a Vitest test (cocktails is glow, brunch and dinner are lantern). Render `data-mood` on the reader `<main>` and sync `<html data-mood>` in an effect that restores the old value on unmount. Verify that `npm test` passes, that the Menu tab turns amber on Dinner, and that it returns to its home accents after tapping Meduza. Check at 390 px and 1440 px against both elite menu screens.
- [x] 2.2 Add EN and RU strings: logo tagline, desktop eyebrow, `titleWords`, and the jellyfish keys hint. Verify that the i18n test (or a new one) confirms every new key exists in both locales, and that `npm run check:tokens` passes. No layout change yet.

## 3. Reader: phone (390 px first)

- [x] 3.1 Build the elite phone header: logo row with `JellyGlyph`, the serif italic menu name, the Contents, Zoom and Share chips (Zoom moved from the controls row) and `SlidingSegmented`. Verify that Zoom still toggles with `aria-pressed`, and that the header stays clear of the status bar (safe area). Check at 390 px against `m2-menu-reader-elite.dc.html`; at 1440 px confirm the desktop header is unaffected.
- [x] 3.2 Replace the controls row with `JellyfishButton` prev and next around the label, add the progress line with its gliding dot, and keep the hidden "N of M" text. Verify the disabled ends on page 1 and the last page, the 44 px targets, and the screen-reader announcement. Check at 390 px against `m2-menu-reader-elite.dc.html`.
- [x] 3.3 Add the swing-in for button, tap, key and Contents turns (paired keyframes, `--mz-motion-page-turn`), the sheen after every settle (including swipes) and the title fade, without remounting the page image. Verify in the browser that the network shows no new image request on re-entering an already-loaded page, that a swipe gives slide plus sheen and no swing, and that reduced motion turns instantly. Check at 390 px against `m2-menu-reader-elite.dc.html`.
- [x] 3.4 Add the ambience layer (tank glow, watermark, `<Plankton count={8}>`) and the mood-coloured page glow, plus the current Contents row glow in the mood. Verify that it is absent from the accessibility tree, that tap zones still work over it, and that the page does not scroll at 390 × 844 and 390 × 700. Check at 390 px against `m2-menu-reader-elite.dc.html`.

## 4. Reader: desktop

- [x] 4.1 Build the desktop title row (eyebrow, "The *word* menu" with glow, `SlidingSegmented`, Share), move the 84 px jellyfish into the spread card, replace the bar with name plus progress plus the new keys hint, and add the swing and sheen with `--mz-motion-page-turn-lg`. Verify the arrow keys, click-to-zoom and "Back to spread", and the disabled ends. Check at 1440 px against `desktop-menu-elite.dc.html` and at 390 px that the phone layout is unaffected.
- [x] 4.2 Add the desktop ambience (glow, `clamp` watermark, `<Plankton count={6}>`). Verify the accessibility tree and that there is no horizontal scroll at 900, 1280 and 1440 px. Check at 1440 px against `desktop-menu-elite.dc.html`.

## 5. Integration

- [x] 5.1 Run `npm run typecheck`, `npm test`, `npm run check:tokens` and `npm run build` at the root, and `npm run build` in `design-system/`. Then do a keyboard and screen-reader pass across all three menus, and a reduced-motion pass. Take screenshots at 390 px and 1440 px of Cocktails (Glow) and Dinner (Lantern), and list every difference from both elite screens in the change summary.
