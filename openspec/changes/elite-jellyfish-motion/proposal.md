# Proposal

## Why

The elite direction (`design/ELITE-HANDOFF.md`) puts a moving jellyfish on every screen: the page-turn buttons in the menu readers, the logo row, the tab bar, CTAs and the guest counter. The mockups copy the same SVG and inline keyframes, with raw hex values, into each file. Before any screen moves to the elite look (step 2 is the menu reader), `@meduza/ui` needs one tokenised, accessible version of the jellyfish that every page reuses.

## What Changes

- Add motion tokens to `design-system/tokens/tokens.json` and regenerate `tokens.css` / `tokens.ts`:
  - `--mz-motion-pulse` 2.8 s (jellyfish bell and tentacles), plus a slower glyph pulse and a fast hover pulse.
  - `--mz-motion-page-turn` 620 ms and `--mz-motion-page-turn-lg` 680 ms.
  - `--mz-motion-stagger` 35 ms and `--mz-motion-stagger-lg` 60 ms.
  - `--mz-motion-swim` 520 ms, the move used for hover, press and disabled.
  - The jellyfish button sizes (64 px phone, 84 px desktop) as size tokens.
  - Drift (`--mz-motion-drift-ease`, `cubic-bezier(.16,1,.3,1)`) already exists and is reused, not duplicated.
- Add three components to `@meduza/ui`:
  - **`Jellyfish`**: the animated SVG (bell, 4 tentacles, 2 oral arms). Props: `size`, `tone` (glow | lantern | pearl, default follows the current accent and `data-mood`), `speed`, `paused`. Decorative by default.
  - **`JellyGlyph`**: the small 24 px brand glyph (logo row, tab bar, CTAs, guest counter), outline or filled.
  - **`JellyfishButton`**: the page-turn button, a real `<button>` with a required `label` (used as `aria-label`). Direction `prev`/`next` rotates it ±90° so it swims bell-first, with halo, chevron in the bell, and hover, press and disabled states. Size `md` 64 px, `lg` 84 px.
- Add jellyfish CSS (keyframes and classes) to `components.css`, with colours from `--mz-*` tokens only and every animation and transition off under `prefers-reduced-motion: reduce`.
- Show all three in the style guide (`design-system/demo`) with theme and mood switching, states and a reduced-motion note; document them in the design-system README.

## Capabilities

### New Capabilities
- `jellyfish-motion`: the design-system jellyfish (animated figure, brand glyph and page-turn button), its motion tokens, tones that follow the mood, button states and accessibility, and reduced-motion behaviour.

### Modified Capabilities
<!-- none: site-theming's tokens-only rule already covers this; the app is not changed in this step -->

## Impact

- Changed: `design-system/tokens/tokens.json`, generated `design-system/src/styles/tokens.css` and `design-system/src/tokens.ts`, `design-system/src/styles/components.css`, `design-system/src/index.ts`, `design-system/demo/App.tsx`, `design-system/README.md`.
- New: `design-system/src/components/Jellyfish.tsx`.
- No app routes or screens change. The existing `JellyfishIcon` and `StrengthMeter` stay as they are. The existing `--mz-motion-pulse-duration` (4 s, status badge) is kept.
- No new dependencies.

## Out of Scope

- Wiring the jellyfish into the menu reader, home, booking or visit screens (steps 2–5 of the elite handoff).
- The other new pieces: `Plankton`, `Sheen`, `Ticket`, `ProgressSwimmer`, `GuestJellies`, `Marquee`, `SlidingSegmented`.
- Page-turn animations themselves. This step only adds their tokens.
- Copy: the components take their labels as props, and the app's i18n strings ("Previous page", "Next page") are added in step 2.

## New placeholders

None.
