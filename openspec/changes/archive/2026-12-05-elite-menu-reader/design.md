# Design

## Context

See proposal.md (Why) and the two specs. Current state of the code:

- **`components/menu/MenuReader.tsx` (560 lines)** holds everything:
  - Phone: a three-slot track (`.mr-track`) that follows the finger and settles with a CSS transition (`settle()`). Buttons, tap zones and arrow keys also call `settle(±1)`, so they slide.
  - Desktop: `go()` swaps the spread instantly.
  - Zoom, the Contents sheet, Share, offline prefetch and the failed-image retry all live here.
- **`app/menu.css`** holds the reader styles. Desktop starts at 900 px.
- **Shell:** the tab bar (`SiteTabBar`, using `@meduza/ui` `TabBar`) and the desktop nav sit outside `<main className="mr">`, in the site layout.
- **Mood:** today `data-mood` is only set on home sections. Tokens apply `[data-mood="lantern"]` to any element, `<html>` included.
- **Step 1 left in `@meduza/ui`:** `JellyfishButton`, `JellyGlyph`, `--mz-motion-page-turn(-lg)`, `--mz-motion-stagger`, `--mz-motion-swim`, and a reduced-motion pattern that hard-stops animations.
- **Mockups:** both use the same turn keyframes (`translateX(±34px) rotateY(∓14deg) scale(.96)` to none), a 105° sheen gradient at 10% white, a 2 px progress line with an 8/10 px dot, and a breathing radial glow.

## Goals / Non-Goals

**Goals:**
- Keep every existing interaction (finger slide, pinch, tap zones, keys, deep links, offline) and layer the elite motion on top.
- No flash of the wrong accent on load.
- One way to restart an animation that does not remount the page `<img>`.

**Non-Goals:**
- Restructuring `MenuReader` into many files. It grows by the pieces below, and the turn logic gets a small helper.
- Changing the gesture thresholds.

## Decisions

1. **Turn style depends on the input.**
   - Buttons, tap zones, arrow keys and Contents switch the page at once (`go()`) and play the swing-in on the new page.
   - A swipe keeps today's finger-following slide (`settle`) and plays only the sheen.
   - Alternative: swing on swipes too. Rejected, because after a drag the page is already in place, and a second movement feels like a bounce. The elite rule ("animate from the side you are moving toward") describes discrete turns.
   - Desktop spreads always swing.

2. **Restarting the animation.**
   - A `turn` state `{ dir: 'l' | 'r' | null, tick }` drives `data-turn="r0|r1|l0|l1"` on the current slot (phone) or the spread (desktop).
   - CSS has paired keyframes (`mr-turn-r0`/`mr-turn-r1`, …), as in the mockup. Changing the name restarts the animation without remounting `PageImage`, so the image is not re-requested.
   - The sheen uses a `::after` overlay with paired names (`mr-sheen0`/`mr-sheen1`), started from the same tick: after the swing (delayed by the swing time) or right after a swipe settles.
   - The title fade uses the same parity on the label.
   - Alternative: a React `key` on the page wrapper. Rejected, because remounting reloads `<picture>` and loses the decode.

3. **Turn durations come from tokens.** Phone uses `--mz-motion-page-turn` (620 ms) and desktop `--mz-motion-page-turn-lg` (680 ms), with the Drift easing. New motion tokens:
   - `sheen` 1100 ms
   - `breath` 7 s (tank glow)
   - `glide` 560 ms (segmented pill and progress dot)
   - `title-fade` 520 ms

   The glow alpha, sheen band and watermark stroke are mixed from existing colour tokens (`color-mix(in srgb, var(--mz-accent) 42%, transparent)`, `color-mix(… var(--mz-color-mist-100) 10% …)`, and 5–7% for the watermark), as in step 1, so no new colour tokens are needed. `--mz-accent-soft` is reused for the tank glow.

4. **Mood.**
   - `lib/menu/manifest.ts` gains `menuMood(menu)`: `cocktails` → `glow`, `brunch` and `dinner` → `lantern`, with a unit test.
   - The server renders `data-mood` on `<main className="mr">`, so there is no flash.
   - For the shell (the tab bar's active Menu item, plus the desktop nav and CTA, which use the accent), the reader sets `document.documentElement.dataset.mood` in an effect and restores the previous value on unmount and on menu change.
   - Alternative: pass the mood through the layout. Rejected, because the layout is a server component shared by all pages, and the reader is the only screen that changes mood dynamically.
   - Risk: the tab bar is amber for one frame after a client-side navigation to Brunch. Acceptable.

5. **Header markup.**
   - **Phone:** the logo row (`JellyGlyph` toned by the mood, MEDUZA linking `/{locale}`, and the tagline) sits above a row with the serif italic menu name and the three 44 px chip buttons (Contents, Zoom, Share).
   - The Zoom button moves from `.mr-controls` to the header, keeping its `aria-pressed` and label swap.
   - **Desktop:** an eyebrow, then "The *{word}* menu". The word comes from a new i18n entry `menu.titleWords` (EN cocktail/brunch/dinner; RU forms chosen in RU strings), with a glow from `text-shadow` using the mixed accent.
   - The Contents chip stays phone-only, as today, because desktop has the aside.

6. **Controls.**
   - **Phone `.mr-controls`:** `JellyfishButton` prev, then the label button (name, plus a `.mr-progress` row with numbers and a line), then `JellyfishButton` next.
   - **Desktop:** the 84 px jellyfish move inside the spread card on either side of the pages (`.mr-spread` becomes `prev | pages | next`). The bar below shows the name and progress, and the old "Previous" and "Next" pill buttons go away.
   - **Progress:** `(page - 1) / (count - 1)`. The dot's `left` transitions with `--mz-motion-glide`. The line is `aria-hidden`, and the existing `aria-live` label keeps announcing "6 of 12".
   - **Numbers:** zero-padded in the visible line (`06`/`12`), as in the mockup. The existing `pageOf` text stays in a visually hidden span for screen readers.

7. **`SlidingSegmented` in `@meduza/ui`.**
   - Implemented inside `SegmentedControl.tsx` as a `sliding` option, with `export const SlidingSegmented = (p) => <SegmentedControl {...p} sliding />`, so keyboard and ARIA logic stays in one place.
   - The indicator is an `aria-hidden` span positioned with `--_i` (selected index) and `--_n` (count): `width: calc((100% - 2*pad - (n-1)*gap)/n)` and `transform: translateX(calc(i * (100% + gap)))`.
   - The pill uses `--mz-inverse`, and the selected text uses `--mz-inverse-text`. The glow is mixed from the accent.
   - Options are 44 px everywhere (the mockup uses 40 px on phones; the tap rule wins).

8. **`Plankton` in `@meduza/ui`.**
   - A fixed table of 8 speck presets (left %, size 2–4 px, duration 10–17 s, negative delay, accent or highlight colour). `count` is clamped to 4–8.
   - The table is deterministic, with no `Math.random`, so there is no hydration mismatch.
   - The rise distance comes from `--mz-plankton-rise` (default 520px) so each screen can tune it.
   - A wrapper with `aria-hidden`, `pointer-events: none` and `overflow: hidden`.
   - Keyframe: rise plus fade, as in the mockup's `mzRise`.

9. **Ambience.** One `aria-hidden` `.mr-ambience` layer behind the reader holds:
   - the breathing radial glow, using `--mz-accent-soft` and transitioning with the mood
   - the outlined MEDUZA watermark: text with a transparent fill and a `-webkit-text-stroke` mixed from Mist 100, with sizes from type tokens and a new `type.watermark` token (96 px phone, `clamp(120px, 20vw, 300px)` desktop)
   - `<Plankton count={8} />` on phone and 6 on desktop

   It sits at `z-index` 0 under the header and page, never takes focus, and does not intercept taps.

10. **Reduced motion.**
    - **CSS:** inside `@media (prefers-reduced-motion: reduce)`, `animation: none` on `[data-turn]`, the sheen, the title fade, ambience and the progress transition. The library pieces already stop themselves.
    - **JS:** `settle()` already skips the slide. `go()` skips setting `turn.dir`, so no `data-turn` is rendered.

## Risks / Trade-offs

- [The 3D swing on a large spread can cost frames on low-end laptops] → It animates only `transform` and `opacity` on one element, with `perspective` on the parent. It runs once per turn.
- [`html[data-mood]` can leak if the reader unmounts unexpectedly] → The effect cleanup always restores the previous value. Home sets its own `data-mood` on blocks, so a leftover on `<html>` would only tint home's default-Glow parts. That case is covered by a test that navigates from the reader to home.
- [The header grows by the logo row (24 px) on phones] → The mockup budget fits at 844 px: header 50–200, stage 212–664, controls about 680–744, tab bar from 750. Verify on a 390 × 700 viewport too: the page shrinks, since it is fitted to the height.
- [RU title word forms] → They are written in `ru.ts` by hand ("Меню *коктейлей*" style). This is grammar, not facts, so it needs no placeholder, but it is worth an owner glance.

## Migration Plan

Additive UI change, behind no flag. To roll back, revert. The `menu-reader` change's phone-layout requirement wording needs updating when it is archived (see proposal Impact).
