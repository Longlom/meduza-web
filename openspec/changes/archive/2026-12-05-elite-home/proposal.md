# Proposal: Elite Home (step 3)

## Why

Home is the first screen guests see, and it still has the pre-elite look. Steps 1 and 2 built the jellyfish, plankton and mood pieces and brought them to the menu reader. Step 3 of `design/ELITE-HANDOFF.md` brings the same bioluminescent direction to Home on phones (`m1-home-elite.dc.html`, 390 px) and desktop (`desktop-home-elite.dc.html`, 1440 px), so the first impression matches the rest of the app.

## What Changes

- **Hero:**
  - a slow Ken Burns zoom on the tank photo
  - drifting pale jellyfish and rising plankton
  - a giant outlined MEDUZA whose letters surface one by one
  - the copy rising in a stagger
  - a breathing glow and a sweeping sheen on the "Book a table" button, which also gets a `JellyGlyph`

  The live open status, headline, intro and links stay as they are.
- **Ticker:** a decorative MEDUZA ✦ COCKTAILS ✦ CUISINE ✦ HOOKAH ✦ NHA TRANG marquee under the quick actions (phone) or under the hero (desktop).
- **Featured:** a sliding Signatures / Brunch switch over the carousel.
  - It starts on the set for the current Vietnam time, as today, and the guest can switch.
  - Switching changes the accent (Glow or Lantern), the eyebrow, the title and the "See all" target, and the cards fade in with a stagger.
- **Experience cards:** large outlined numbers 01, 02 and 03, a hover zoom on the photo and a nudge on the arrow.
- **Our menus:** a fanned stack of the three covers, with Cocktails in front and glowing; the stack spreads on hover. Desktop puts it in a dark panel with a glow.
- **Visit:**
  - The Pearl card gets a faint, bobbing Lantern jellyfish.
  - "sunset." is no longer serif italic, because "Relax." in the hero is the screen's one serif phrase.
  - On desktop, the existing OpenStreetMap `VisitMap` sits beside the card in two columns.
- **Signature footer** at the end of Home:
  - a bobbing jellyfish, an outlined MEDUZA and the tagline
  - on desktop, also a row with the glyph, MEDUZA · Cocktails & Cuisine, the VAT notes already in the i18n files, and ©
- **Desktop navigation** (shared by every site page):
  - The brand becomes `JellyGlyph` + MEDUZA, and a "Meduza" home link is added first.
  - The links get a glowing underline that grows on hover and stays on the current section.
- **`@meduza/ui`** gains two pieces from the handoff list, `Sheen` (piece 5) and `Marquee` (piece 9), plus a `SparkIcon` for the ticker separator, so no emoji or dingbat is used as an icon.
- **Everything moves only without `prefers-reduced-motion`.** With it, Home is fully still and the content is shown at once.

**Out of scope:**
- The desktop "Inside Meduza" rooms grid and the "Dive in" scroll cue (the owner chose not to include them in this step).
- Booking and Visit pages (steps 4 and 5).
- Phone tab bar changes.

## Capabilities

### New Capabilities

- `home-presentation`: how Home looks and moves in the elite direction: hero ambience, surfacing wordmark, CTA sheen and breath, ticker, featured stagger, numbered cards, fanned covers, Pearl jellyfish, signature footer, the reduced-motion version, and mobile-first layout.

### Modified Capabilities

- `home-featured-carousel`: the guest can switch between Signatures and Brunch. The time of day only picks the starting set.
- `home-sections`: the menu covers become a fanned stack, the Visit card loses its serif accent and gains the jellyfish, and the desktop visit block shows the map beside the card.
- `app-navigation`: the desktop navigation gets the jellyfish brand, a "Meduza" home link and glowing underlines.
- `ui-ambient-pieces` (introduced by `elite-menu-reader`, not yet archived): adds `Sheen` and `Marquee`.

## Impact

- **Code:**
  - `components/home/*` (all six sections), `app/[locale]/(site)/page.tsx` (ticker and footer), `app/home.css`
  - `components/SiteNav.tsx` and its nav styles
  - `@meduza/ui`: `Sheen.tsx`, `Marquee.tsx`, `icons.tsx`, `components.css`, `index.ts`, the style guide and the README
  - `tokens.json`: motion durations and drift distances
  - `lib/i18n/en.ts` and `ru.ts`: switch labels, ticker words, footer, "Meduza" nav link and "See all" targets
- **Facts:** every fact Home shows comes from `VENUE`, which already holds confirmed values: brunch end, brunch and dinner hours, phone and the address 157 Nguyễn Thiện Thuật. The mockups' `[BRUNCH END]`, `[HOURS]` and `[PHONE]` are therefore filled from `VENUE`, not typed in. Nothing new is invented, and any value that becomes a placeholder again shows as such.
- **No new dependencies.** No API or data changes.
