# Proposal

## Why

The menu reader is the first screen to get the elite look (`design/ELITE-HANDOFF.md`, step 2). The visual source is now `m2-menu-reader-elite.dc.html` at 390 px and `desktop-menu-elite.dc.html` at 1440 px. Step 1 (`elite-jellyfish-motion`) built the jellyfish in `@meduza/ui`, but the app does not use it yet. Today's reader still has plain chevron buttons, one fixed accent, and pages that switch with no sense of a turn.

## What Changes

- **Jellyfish page turning.** Replace the previous and next chevron buttons with `JellyfishButton`: 64 px in the phone controls row and 84 px on either side of the desktop spread. Disabled at the first and last page.
- **Page turns feel like turns.**
  - A turn by button, tap zone, arrow key or Contents brings the new page in from the side you are moving toward, with a slight 3D swing (620 ms phone, 680 ms desktop), followed by one sheen sweep.
  - Swiping on a phone keeps today's finger-following slide and adds the sheen when the page settles.
  - The page name and label fade in after each turn.
- **Mood follows the menu.**
  - Cocktails use Glow (cyan); Brunch and Dinner use Lantern (amber).
  - The jellyfish, page glow, progress line, tank glow, plankton, menu-switch glow and the active tab-bar item all change with it, through `data-mood`.
- **Phone header (elite):**
  - A logo row: `JellyGlyph` + MEDUZA linking home, and "Cocktails & Cuisine".
  - The current menu's name as the one serif italic title ("Cocktails").
  - Contents, Zoom and Share buttons. Zoom moves up from the controls row into the header.
  - The menu switch.
- **Controls row (phone)** and **bar (desktop):** the page name, plus a progress line with a glowing dot at the current position, between the two jellyfish. On desktop, the keys hint mentions the jellyfish.
- **Desktop title** becomes "The *cocktail* menu". The serif italic word follows the menu and glows in its accent. The eyebrow reads "MEDUZA · COCKTAILS & CUISINE".
- **New `@meduza/ui` pieces:**
  - **`SlidingSegmented`**: a segmented control whose pearl indicator glides between options. Same keyboard and ARIA behaviour as `SegmentedControl`. It replaces the reader's menu switch.
  - **`Plankton`**: 6–8 rising specks in the accent colour. Decorative, `aria-hidden` and `pointer-events: none`.
- **Ambience behind the reader:** a breathing tank glow in the mood colour, and an outlined MEDUZA watermark. Both are decorative and `aria-hidden`.
- **New tokens** where needed (for example the page glow alpha, sheen and watermark stroke opacity, and the tank-glow breathing duration), added to `tokens.json` and not inlined.
- **EN and RU strings** for the new copy (eyebrow, desktop title words, keys hint, logo row tagline).
- All motion is off under `prefers-reduced-motion`.

## Capabilities

### New Capabilities
- `menu-reader-presentation`: how the reader looks and moves. Jellyfish page controls, the page-turn swing and sheen, mood per menu, elite header and title, the progress line, ambience, and reduced-motion behaviour, at 390 px first and then on desktop.
- `ui-ambient-pieces`: the reusable design-system pieces `SlidingSegmented` and `Plankton`.

### Modified Capabilities
<!-- None in openspec/specs. The reader's original behaviour lives in the unarchived `menu-reader` change (capability `menu-page-reader`); see Impact for the two details this change supersedes there. -->

## Impact

- **App:**
  - `components/menu/MenuReader.tsx`, `components/menu/ContentsList.tsx` (current-row glow in the mood), `app/menu.css`.
  - `components/SiteTabBar.tsx` and its styles: the active item follows the page mood.
  - `lib/i18n/en.ts`, `lib/i18n/ru.ts`.
- **Design system:**
  - New `src/components/SlidingSegmented.tsx` and `src/components/Plankton.tsx`.
  - `src/styles/components.css`, `tokens/tokens.json` and the generated token files.
  - `src/index.ts`, the style guide (`demo/App.tsx`) and `README.md`.
- **Supersedes two details of `menu-reader` / `menu-page-reader` "Reader layout on a phone":**
  - The phone title is the menu's name, not "Menu".
  - The zoom button sits in the header, not in the controls row.
  - The elite screen wins (ELITE-HANDOFF). When `menu-reader` is archived, that requirement's wording needs the same update.
- **Unchanged:** routes, deep links (`?page=N`), the default menu by time, swipe, pinch and tap zones, the Contents sheet, desktop spreads, offline caching, the hidden text layer and Open Graph images.

## Out of Scope

- Home, booking, My booking and Visit (elite steps 3–5).
- `Sheen` (the CTA band), `Ticket`, `ProgressSwimmer`, `GuestJellies` and `Marquee`. The page sheen here is the reader's own one-off sweep, not the CTA `Sheen` component.
- Replacing `SegmentedControl` elsewhere in the app. Only the reader uses `SlidingSegmented` for now.
- The desktop floating nav's restyle (glyph, underline links). It belongs to the shared shell and comes with Home.
- A page-turn sound or haptics.

## New placeholders

None.
