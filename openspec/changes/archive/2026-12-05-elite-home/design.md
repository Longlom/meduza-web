# Design

## Context

See proposal.md (Why) and the five spec deltas. Current state of the code:

- **`app/[locale]/(site)/page.tsx`** renders `<main className="hm">` with six server-or-client sections from `components/home/`:
  - `HomeHero`
  - `QuickActions`
  - `FeaturedCarousel` (client; daypart from the server as `initialDaypart`, re-checked every minute)
  - `ExperienceCards`
  - `MenuCovers`
  - `VisitCard` (`<Theme theme="pearl">`)
- **Styles** are in `app/home.css` (244 lines, mobile first; desktop from 900 px via `.hm-desktop-only`/`.hm-phone-only`).
- **The desktop nav** is `SiteNav` → `@meduza/ui` `NavBar` (`.mz-nav*` in `components.css`). The brand is the PNG logo. Links are Menu, Book and Visit.
- **From steps 1–2:**
  - `Jellyfish` (tones glow/lantern/pearl, `speed`, `paused`; its colour is `--mz-jelly`) and `JellyGlyph`
  - `Plankton` (count 4–8, `--mz-plankton-rise`)
  - `SlidingSegmented`
  - tokens `breath`, `glide`, `sheen`, `stagger(-lg)`, `type.watermark`, and the jelly/dot glow shadows
  - the reduced-motion hard-stop pattern
- **`VisitMap`** (OSM embed plus the app's own pin; a tap opens maps) is used on `/visit`. It can be reused as is.
- **`VENUE`** has confirmed values for brunch end and hours, dinner hours, phone and address. The VAT notes exist as `menu.vatFood`/`vatDrinks` in both locales.

## Goals / Non-Goals

**Goals:**
- One reusable implementation per decorative piece: no copied SVG.
- Motion only through CSS, gated on `prefers-reduced-motion: no-preference` (or hard-stopped under `reduce`).
- No hydration mismatch and no layout shift from entry animations.
- No change to the phone tab bar, the booking flow or the data.

**Non-Goals:**
- The rooms grid and the scroll cue (left out by the owner).
- Restructuring Home into new routes.

## Decisions

1. **Drifting hero jellyfish reuse `Jellyfish`.**
   - The pale look comes from setting `--mz-jelly` on a wrapper to `color-mix(in srgb, var(--mz-color-glow-400) 45%, var(--mz-color-mist-100))` (close to the mockup's #B5E9F7). No new tone or prop.
   - The wrapper (`.hm-drift`) does the drift (`translate`) with a drop-shadow glow mixed from the accent. The inner component keeps its own pulse.
   - Phone: two jellyfish (about 120 px and 64 px). Desktop: three (180, 90 and 56 px), as in the mockups.
   - Alternative: a `tone="pale"` prop. Rejected, because a CSS variable already covers it and keeps the API small.
   - Known difference: the component's bell has a radial-gradient fill, while the mockup's is flat at 18%.

2. **Wordmark.**
   - An `aria-hidden` `.hm-wordmark` with six `<span>`s, each with `--_i` for the delay (`calc(var(--_i) * var(--mz-motion-stagger-lg) * 1.5)` plus a base delay).
   - The keyframe `hm-letter` animates `opacity`, `transform` and `filter: blur()`.
   - The fill is transparent with a `-webkit-text-stroke` mixed from the accent and Mist.
   - Size: a new `type.wordmark` token (phone 84 px, desktop `clamp(90px, 17vw, 260px)`).

3. **Entry stagger.**
   - Hero copy items get `.hm-rise` with `--_i`, sharing one keyframe `hm-rise` (translateY 18–22 px → none) and the Drift easing.
   - Under reduced motion the animation is removed. Because the keyframes use `both` fill only inside the motion media query, content is visible by default, so the page never starts invisible without motion.

4. **CTA.**
   - The hero `Link` keeps `mz-btn--primary mz-btn--glow` and adds `.hm-cta`. It contains `<JellyGlyph />`, the label and `<Sheen />`.
   - The breath is a `box-shadow` keyframe between two glow sizes (new shadow tokens `cta-breath` / `cta-breath-lg` for geometry; the colour is `--mz-accent-glow`), lasting `--mz-motion-breath-cta` (3.6 s).

5. **`Sheen` (`@meduza/ui`).**
   - `<span class="mz-sheen" aria-hidden>`, absolutely positioned and clipped by the parent (the component sets `overflow: hidden` on its parent through `.mz-sheen-host` or documents that the parent must have it; we add `.mz-sheen-host` to `.mz-btn` usage).
   - A 40% wide linear gradient of `color-mix(var(--mz-color-mist-100) 55%, transparent)`, keyframe `mz-sweep` (0–60% held off-left, then a skewed sweep across).
   - Props: `interval` (default `--mz-motion-sheen-loop` 4.5 s) and `delay` (2.4 s). Reduced motion: `display: none`.

6. **`Marquee` (`@meduza/ui`).**
   - Props: `items: string[]`, `size?: 'md' | 'lg'`.
   - It renders the list twice in one inline-flex track, with alternating `.mz-marquee__word--outline`, separated by `SparkIcon`, and animates `translateX(0 → -50%)` over `--mz-motion-marquee` (30 s; `-lg` 40 s).
   - The wrapper is `aria-hidden`, `overflow: hidden`, and has the hairline borders.
   - Reduced motion: no animation (it shows the first words, cut off at the edge).
   - Words come from i18n (`home.ticker`), with RU forms written in `ru.ts`.

7. **Featured switch.**
   - `FeaturedCarousel` keeps `part` from the clock and adds `choice: 'sig' | 'brunch' | null`. The shown set is `choice ?? (part === 'evening' ? 'sig' : 'brunch')`, so the server and first render are unchanged.
   - A `SlidingSegmented` (tabs role, two options) sits under the titles. Picking an option sets `choice` and bumps a `tick`.
   - Cards get `data-beat={tick % 2}` and `--_i`, with paired keyframes `hm-fade0`/`hm-fade1` and a delay of `--_i * --mz-motion-stagger-lg`. This is the same restart trick as the reader. On the first render `tick` is 0 and the cards don't animate (`data-beat` is only set after a switch).
   - The section's `data-mood` follows the shown set. "See all" targets the cocktails or brunch menu.
   - The desktop previous/next IconButtons stay (the spec requires them; the mockup drops them, which is a listed difference).

8. **Experience numbers.**
   - `.hm-card__num`: `aria-hidden`, outlined with a stroke mixed from `--mz-accent` at 70% (Lantern cards already carry `data-mood="lantern"`).
   - Placement: top right on phones, top left at 54/88 px on desktop.
   - Hover (under `(hover: hover)`): image scale 1.08 over 1200 ms, arrow `translateX(4px)`. Desktop cards become `min-height: 560px` with a bottom-up scrim.

9. **Fanned covers.**
   - `.hm-covers` becomes `position: relative` with fixed heights (236 px phone, 400 px desktop). The covers are absolutely placed: `--a` Brunch at −6°, `--c` Dinner at +6°, `--b` Cocktails in front with a glow shadow mixed from the Glow colour.
   - DOM order stays Brunch, Cocktails, Dinner for reading and tab order. `z-index` puts Cocktails in front.
   - Hover on `.hm-covers` (with a pointer) spreads them.
   - The phone heading note becomes the total (`t.pages(33)`, computed from the MENUS page counts, not typed).
   - Desktop wraps the intro and stack in `.hm-menus--panel` (gradient from `--mz-bg-raised` tokens, `--mz-radius-2xl`, a radial accent glow).

10. **Visit.**
    - The title drops `mz-accent-serif`, and the accent word becomes `<span class="hm-visit__accent">` coloured `--mz-secondary-text` (Lantern 700 in Pearl).
    - The ornament is `<Jellyfish tone="lantern" size={120|200} />` in an `aria-hidden` `.hm-bob` wrapper at 0.18 opacity.
    - Desktop: `.hm-visit-grid` with two auto-fit columns holds the Pearl card and `<VisitMap locale />` (reusing `vs-map` styles, imported from the visit stylesheet or moved to a shared file).

11. **Footer.**
    - A new `components/home/HomeFooter.tsx`, rendered last in `page.tsx` inside `<main>`, containing:
      - an `aria-hidden` `<Jellyfish size={56} />` with bob and glow
      - an `aria-hidden` outlined MEDUZA (`type.watermark` sizes)
      - the tagline text (from i18n)
      - desktop only: a row with JellyGlyph, MEDUZA · Cocktails & Cuisine, the VAT notes and © with the current year
    - Bottom padding includes `--site-tabbar-space` so it clears the tab bar on phones.

12. **Desktop nav.**
    - `NavBar` in `@meduza/ui` stays generic. `SiteNav` passes:
      - the brand `<JellyGlyph size={26} filled glow />` with `<span class="site-logo__word">MEDUZA</span>`
      - a first link `{ href: /{locale}, label: t.homeLink, current: section === 'home' }` (`sectionOf` already returns `home` for `/{locale}`; check it)
    - The underline is added in `components.css` on `.mz-nav__link::after` (accent, `--mz-shadow-dot-glow`, `scaleX` over `--mz-motion-glide`; reduced motion has no transition), so every page gets it.

13. **Tokens to add:**
    - motion: `ken` 22 s / `ken-lg` 24 s, `drift-a` 16 s / `drift-b` 20 s / `drift-c` 24 s, `letter` 1100 ms / `letter-lg` 1300 ms, `rise` 800 ms, `breath-cta` 3.6 s, `sheen-loop` 4.5 s, `sheen-delay` 2.4 s, `marquee` 30 s / `marquee-lg` 40 s, `bob` 6 s / `bob-fast` 4 s, `live` 1.8 s (if the badge doesn't already pulse)
    - type: `wordmark` (84 px / clamp)
    - shadow: `cta-breath` "0 0 28px" / `cta-breath-lg` "0 0 52px", `cover-glow` "0 0 40px -6px"
    - The drift distances stay in keyframes as px offsets (geometry, like the reader's 34 px turn). They are not colours or type, so they are allowed in app CSS.

14. **Reduced motion.**
    - One `@media (prefers-reduced-motion: reduce)` block in `home.css` sets `animation: none; transition: none` on every Home class listed above, and hides the Sheen.
    - Library pieces stop themselves.
    - JS: the featured switch doesn't bump `tick` when reduced motion is on, so no `data-beat` is set.

## Risks / Trade-offs

- [Several always-running animations on a phone (ken, drifts, plankton, sheen, breath, marquee) can cost battery] → All use `transform`, `opacity` or `box-shadow` on few layers. Plankton is limited to the hero (6 on phone). The marquee and drifts pause off screen through `content-visibility: auto` on sections below the fold. An IntersectionObserver is not used, to keep it CSS-only.
- [`filter: blur()` on six large letters is expensive] → It runs once on load and is gone after 1.3 s.
- [Nav restyle touches every page] → It is limited to the brand, an extra link and the underline. Check menu, book and visit at 1440 px.
- [The "Meduza" link adds width] → The desktop nav starts at 900 px. Check at 900 px that the links and actions don't wrap; if they do, hide the "Vietnam time" note between 900 and 1100 px.
- [Hover-spread covers overlap their names on narrow phones] → Hover only applies under `(hover: hover)`. Names sit below each cover, and the 44 px link height is checked at 375 px.

## Migration Plan

Additive UI change, behind no flag. To roll back, revert. The delta to `ui-ambient-pieces` is ADDED-only, so it merges after `elite-menu-reader` creates that spec on archive (archive that change first).
