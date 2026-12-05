# @meduza/ui — Abyss & Lantern

The design system for **Meduza — Cocktails & Cuisine**, Nha Trang. It includes tokens, CSS and React + TypeScript components for the website, menu and booking app.

Two lights in one room. **Abyss** is the deep blue of the jellyfish tank, and it is the default dark theme. **Pearl** is the cream plaster and rattan, used as the light theme for brunch, print and receipts. Each theme has two **moods** that change the leading accent. **Glow** (cyan) is for the lounge, bar and hookah. **Lantern** (amber) is for dining and brunch.

## Quick start

```bash
npm install
npm run dev      # style guide at http://localhost:5173 (demo/)
npm run build    # regenerates tokens, typechecks, builds the style guide
```

Use it in an app (React 18+, any bundler that handles CSS and PNG imports, such as Vite or Next.js):

```tsx
import '@meduza/ui/styles.css';            // tokens + base + components
import { Button, MenuItem, Stepper } from '@meduza/ui';

<html data-theme="abyss">                  // or "pearl"
<section data-mood="lantern">…</section>   // amber accent for a dining/brunch block
```

Load the fonts once in `<head>`. They cover Latin, Vietnamese and Cyrillic, and on Apple devices they fall back to SF Pro:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Inter+Tight:wght@500;600;700&family=Instrument+Serif:ital@0;1&display=swap&subset=vietnamese,cyrillic">
```

## Structure

| Path | What |
|---|---|
| `tokens/tokens.json` | **The source of truth.** Edit colours, type, space, radius and motion here. |
| `scripts/build-tokens.mjs` | Generates `src/styles/tokens.css` (CSS variables) and `src/tokens.ts` (typed values). Run it with `npm run tokens`. |
| `src/styles/` | `tokens.css` (generated), `base.css` (reset, type classes, layout), `components.css`, `fonts.css` (optional) |
| `src/components/` | React components |
| `src/icons.tsx` | Line icons with the jellyfish glyph |
| `src/utils.ts` | `cx`, `formatPrice`, `formatPriceCompact`, `buildSlots`, `VENUE_TIME_ZONE` |
| `assets/` | Logo PNGs. **Temporary:** they are traced from a menu photo, so replace them with the vector master. |
| `demo/` | Living style guide (Vite). Its photos live in `demo/public/photos`. |

## Tokens

Product code should use the **semantic** variables, never raw hex values:

| Role | Variable | Abyss | Pearl |
|---|---|---|---|
| Page ground | `--mz-bg` | #05070E | #F5F3EF |
| Card | `--mz-surface` | #0B1020 | #FFFFFF |
| Field / raised | `--mz-surface-raised` | #131A2E | #EFE7D8 |
| Text | `--mz-text` | #F5F5F7 (18.5:1) | #1D1D1F (15.2:1) |
| Secondary text | `--mz-text-secondary` | #A7ABB8 (8.8:1) | #5E5E63 (5.8:1) |
| Primary action | `--mz-accent` | Glow #7AD7F0 | Glow Deep #0B6A88 |
| Text on accent | `--mz-on-accent` | #05070E | #FFFFFF |
| Lantern accent | `--mz-secondary` | #F0A860 | #8A4E12 |

The rest of the scales:

- **Type:** use `.mz-display`, `.mz-title-1..3`, `.mz-headline`, `.mz-body`, `.mz-callout`, `.mz-footnote`, `.mz-caption`, `.mz-eyebrow`, and `.mz-accent-serif` for one italic phrase.
- **Space:** a 4-pt scale from `--mz-space-1` (4px) to `--mz-space-32` (128px), plus the fluid `--mz-space-page-x` and `--mz-space-section-y`.
- **Radius:** xs 10, sm 14, md 18, lg 22, xl 28, 2xl 32, pill.
- **Motion:** Tide is 240 ms `cubic-bezier(.2,.8,.2,1)`, for UI. Drift is 700 ms `cubic-bezier(.16,1,.3,1)`, for reveals. Both are disabled under `prefers-reduced-motion`.
  - Jellyfish (elite direction):
    - `--mz-motion-pulse` 2.8 s is the bell and tentacles; `-pulse-glyph` 3.4 s is the small glyph; `-pulse-fast` 1.1 s is hover; `-swim` 520 ms (with the Drift ease) is hover, press and disabled moves.
    - `--mz-motion-page-turn` 620 ms (phone) and `-page-turn-lg` 680 ms (desktop).
    - `--mz-motion-stagger` 35 ms and `-stagger-lg` 60 ms.
    - `--mz-motion-sheen` 1100 ms (page sheen), `-breath` 7 s (tank glow), `-glide` 560 ms (sliding pill, progress dot), `-title-fade` 520 ms.
  - Type: `--mz-type-watermark-size(-lg)` for the outlined MEDUZA watermark, and `--mz-type-serif-title-m-size` 42 px for the phone serif title.
    - `--mz-motion-pulse-duration` (4 s) is still the status-badge pulse.
  - Jellyfish colour: `--mz-jelly-glow`, `--mz-jelly-lantern`, `--mz-jelly-pearl` and `--mz-jelly-highlight` (the chevron and bell sheen), each with an Abyss and a Pearl value.
  - Jellyfish sizes and glow: `--mz-size-jelly-btn` 64 px, `--mz-size-jelly-btn-lg` 84 px, `--mz-size-jelly-glyph` 24 px; `--mz-shadow-jelly-blur(-glyph|-lg)` is the drop-glow radius.

## Components

| Component | Notes |
|---|---|
| `Button` | Variants `primary`, `secondary`, `inverse` and `ghost`; sizes `sm` 44, `md` 52, `lg` 56. It becomes an `<a>` when given `href`. `glow` adds the accent halo. |
| `IconButton` | 44×44. `aria-label` is required. |
| `Tag`, `StatusBadge` | Pills for Signature, Chef's pick and Vegetarian. `StatusBadge` is the live "Open now". |
| `SegmentedControl` | iOS-style. Arrow keys move the selection. Use `role="tabs"` to switch content and `"radio"` for a form value. |
| `SlidingSegmented` | The same control with one pearl pill that glides to the selection (`--mz-motion-glide`, Drift ease) and glows in the accent. Options are 44 px. It jumps without gliding under reduced motion. |
| `ChipGroup` | Scrolling filter chips for menu categories. |
| `Stepper` | Guest counter, 1–12 by default. |
| `TextField`, `TextArea` | Label, hint and error, with aria wired up. |
| `DateStrip`, `TimeSlots`, `nextDays`, `venueDateKey` | Booking pickers in Vietnam time. Unavailable slots are struck through. A pick fills with the accent, glows and pops (`--mz-motion-pop`). A slot group's `tone` (`lantern`, `glow`, `violet`) adds a glowing dot before its label: Day, Evening, Late. `--mz-color-violet-300` is only for the Late dot, not a mood. |
| `MenuSection`, `MenuItem`, `PriceTable`, `StrengthMeter` | Menu rows with veg, spicy and strength markers. Prices are formatted per locale (`260,000 ₫`, `260 000 ₫`, `260.000 ₫`). |
| `Card`, `Glass`, `MediaCard` | Surfaces. `MediaCard` is a full-bleed photo tile with a scrim. |
| `NavBar`, `TabBar`, `Logo` | Floating glass nav. Its links hide below 760 px, so pair it with `TabBar`, which has four items at most. |
| `Theme` | Scopes `theme` and `mood` to a subtree. |
| `Jellyfish` | Animated SVG (bell, 4 tentacles, 2 oral arms). Props `size`, `tone` (`glow`, `lantern` or `pearl`; by default it follows the accent, so it follows `data-mood`), `speed` (multiplier), `paused`. Decorative unless given `title`. |
| `JellyGlyph` | The 24 px brand glyph for the logo row, tab bar, CTAs and guest counter. It uses `currentColor` unless toned; `filled` tints the bell, `glow` adds the drop glow. |
| `Plankton` | Decorative rising specks in the accent colour (4–8, `count`). Fills its positioned parent, is `aria-hidden` and never takes pointer events. Tune the travel with `--mz-plankton-rise`. Still under reduced motion. |
| `Sheen` | A light band that sweeps across the primary CTA every ~4.5 s (`interval`, `delay`). Put it inside the button and add `mz-sheen-host` to the button so it clips. `aria-hidden`, no pointer events, hidden under reduced motion. |
| `Marquee` | The MEDUZA ✦ COCKTAILS ✦ … ticker (`items`, `size` md/lg). Alternates solid and outlined words with `SparkIcon` between them and loops seamlessly. `aria-hidden`, so it never carries information. Still under reduced motion. |
| `ProgressSwimmer` | A progress line (`value` 0–1) with a jellyfish glyph riding at the fraction, rotated to swim forward. Glides over `--mz-motion-swim-glide`. `aria-hidden`: keep the step count as text. Jumps under reduced motion. |
| `GuestJellies` | One filled glyph per guest up to `max` (10), then `+N`. A new glyph fades and rises in. `aria-hidden`; the number stays the announced value. |
| `TicketCard` | A ticket: optional `media` header, `top` and `bottom` slots split by a dashed perforation with round notches. `tone` `accent`/`lantern`/`muted` sets border and glow. Notches use `--mz-ticket-notch` (default `--mz-bg`); set it when the card sits on another surface. |
| `JellyfishButton` | Page-turn button for the menu readers: a real `<button>` with a required `label` (its `aria-label`). `direction` `prev`/`next` rotates it so it swims bell-first; `size` `md` 64 / `lg` 84. Hover swims forward and pulses faster (pointer devices only), press darts, disabled fades to 0.28 and sinks. |

## Rules

1. **One filled button per view.** Glow is the primary action at night, Lantern on dining and brunch surfaces.
2. **One accent leads a screen.** Never put Glow and Lantern as equals side by side.
3. **Serif italic once per screen**, and only for an editorial phrase, never for UI.
4. **Tap targets are 44 px or more**, and every control is a real `<button>`, `<a>` or `<input>`.
5. **Prices** always go through `formatPrice` and use tabular figures.
6. **Photography:** night only and no flash. Let the tank or the lanterns be the light source.
7. **Contrast** is 4.5:1 for text. Every pair in the tokens table passes in both themes.
8. **Jellyfish motion stops completely** under `prefers-reduced-motion: reduce`: no pulse, sway, halo or swim.

## To do when the owner's files arrive

- Replace `assets/logo-white.png` and `assets/logo-ink.png` with exports from the vector logo, and add an SVG.
- Add the brunch menu, address, phone, messenger handles and booking policies (these are placeholders in the designs).
