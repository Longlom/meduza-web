# Proposal: Elite Visit (step 5)

## Why

Visit is the last screen still in the pre-elite look. Step 5 of `design/ELITE-HANDOFF.md` brings the elite direction to it, so a guest finding Meduza meets the same jellyfish, glow and branding as on Home, the menu and booking. The source is `m5-visit-elite.dc.html` at 390 px. There is no desktop elite Visit screen, so desktop keeps today's two-column layout and takes the same pieces.

## What Changes

- **Map:** the real OpenStreetMap embed stays.
  - The app's pin becomes the elite pin: a glass bubble with a pulsing `Jellyfish`, two sonar rings, a soft bob, and a small MEDUZA label beside it.
  - The mockup's drawn route line is left out. It is a picture of a made-up street on a placeholder map and would be wrong over the real one.
- **Head:**
  - The eyebrow "Nha Trang · Khánh Hòa".
  - The title "Find *Meduza*", with serif italic on "Meduza" only, glowing.
  - The confirmed address.
  - A full-width Directions button with a navigation icon and the `Sheen`.
- **Hours card:**
  - The elite gradient card.
  - The live badge gets a green pulse while open.
  - A new **tonight line** shows the opening day from 12:00 to 02:00, filled up to now with a jellyfish glyph at the current Vietnam time, and labels 12:00 · now · 00:00 · 02:00. Times after midnight count toward the previous opening day. When closed, the line is empty and the glyph rests at the start.
  - The rows stay as today (Every day, Brunch, Kitchen closes, Vietnam time).
- **Contacts:**
  - Elite rows: gradient mark tile, hover glow on the mark and a nudging chevron (pointer devices only).
  - The EN heading becomes "Talk to Meduza", as in the mockup. RU already reads «Связь с нами».
- **Signature footer:** the home footer's gradient MEDUZA wordmark with the line "See you after sunset". `HomeFooter` gains a tagline option so it is reused, not copied.
- **Ambience:** three plankton specks, and the sections rise in one after another.
- **Everything moves only without `prefers-reduced-motion`.**

**Out of scope:**
- "Good to know" tiles and "Open in Grab". Both were removed on purpose (commits 549f6ea and 08630d9) and stay removed.
- The drawn route.
- A desktop elite redesign beyond the shared pieces.
- Any new venue facts.

## Capabilities

### New Capabilities

- `visit-presentation`: how the Visit page looks and moves in the elite direction. It covers the elite pin, the head, the tonight line, the contact rows, the signature, reduced motion and mobile first.

### Modified Capabilities

- `visit-practical-info`: the contacts list heading reads "Talk to Meduza" (EN) instead of "Talk to the hostess". The hours card requirement still names the `[BRUNCH HOURS]`/`[KITCHEN CLOSES]` placeholders, which are confirmed now; the scenario is updated to the confirmed values.

## Impact

- **Code:**
  - `app/[locale]/(site)/visit/page.tsx`, `components/visit/VisitMap.tsx`, `VisitHours.tsx` and `VisitContacts.tsx`, and `app/visit.css`
  - a new client `components/visit/TonightLine.tsx` and `lib/tonight.ts` (pure, tested)
  - `components/home/HomeFooter.tsx` (tagline prop)
- **Tokens:** motion `sonar` 3 s and `grow` 1600 ms; `--mz-color-success-400` is reused for the open pulse.
- **Copy:** EN and RU for the eyebrow, title parts, tonight label, contact heading and sign-off.
- **Placeholders:** none left on Visit, and none invented.
- **No new dependencies.**
