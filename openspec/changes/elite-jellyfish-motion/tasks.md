# Tasks

## 1. Tokens

- [x] 1.1 Add motion tokens to `design-system/tokens/tokens.json` (`pulse` 2.8s, `pulse-glyph` 3.4s, `pulse-fast` 1.1s, `swim` 520ms, `page-turn` 620ms, `page-turn-lg` 680ms, `stagger` 35ms, `stagger-lg` 60ms), size tokens `jelly-btn` 64px and `jelly-btn-lg` 84px, and theme tokens `jelly-glow`, `jelly-lantern`, `jelly-pearl` and `jelly-highlight` for Abyss and Pearl. Run `npm run tokens` and verify that `tokens.css` contains `--mz-motion-pulse: 2.8s` and the Pearl overrides, and that `--mz-motion-drift-ease` and `--mz-motion-pulse-duration` are unchanged. No UI yet, so there is no screen check.

## 2. Components

- [x] 2.1 Build `Jellyfish` and the shared body in `design-system/src/components/Jellyfish.tsx` with `size`, `tone`, `speed`, `paused` and `title`, plus its CSS in `components.css` (keyframes, `--mz-jelly` colour, reduced-motion stop). Verify that `npm run typecheck` passes and that `grep -nE '#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\('` finds nothing in the new TSX or CSS. Check at 390 px and 1440 px against the `.jelly` figure in `m1-home-elite.dc.html`.
- [x] 2.2 Build `JellyGlyph` (24 px default, outline or filled, `currentColor` unless toned). Verify the typecheck and the hex grep. Check at 390 px against the logo-row glyph in `m2-menu-reader-elite.dc.html`, and at 1440 px against `desktop-menu-elite.dc.html`.
- [x] 2.3 Build `JellyfishButton` (`direction`, `size` md/lg, required `label`, halo, chevron, hover, press and disabled, focus ring, `useId` gradient ids). Export all three from `src/index.ts`. Verify in the browser that the accessible name is the label, that the button is keyboard-operable and that disabled is inert. Check at 390 px against `.jf` in `m2-menu-reader-elite.dc.html` and at 1440 px against `desktop-menu-elite.dc.html`.

## 3. Style guide and docs

- [x] 3.1 Add a "Jellyfish" section to `design-system/demo/App.tsx`: figure sizes, tones, speed and pause, glyph variants, and a mock reader row with prev (disabled) and next buttons at md and lg, all following the toolbar's theme and mood. Verify that switching Mood to Lantern turns the untoned ones amber, and that emulating `prefers-reduced-motion: reduce` stops all motion. Check at 390 px against `m2-menu-reader-elite.dc.html` and at 1440 px against `desktop-menu-elite.dc.html`.
- [x] 3.2 Document the three components and the new tokens in `design-system/README.md`. Verify that `npm run build` in `design-system/` passes and that the root `npm run typecheck` and `npm run check:tokens` still pass.

## 4. Comparison

- [x] 4.1 Screenshot the style-guide jellyfish row at 390 px and 1440 px next to the mockup controls, and list every difference (size, glow strength, stroke weight, timing, state behaviour) in the change summary.
