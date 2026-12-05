# home-presentation Specification

## Purpose
Defines how Home looks and moves in the elite direction: a living hero, decorative Meduza branding, motion that rewards attention without carrying information, and a fully still version for guests who prefer reduced motion.

## Requirements

### Requirement: Living hero
The hero photo SHALL zoom slowly. Pale jellyfish SHALL drift over it and plankton SHALL rise, two jellyfish on a phone and three on desktop. None of these SHALL carry information, receive focus or intercept taps.

#### Scenario: Hero ambience
- **WHEN** a guest opens Home at 390 px
- **THEN** the tank photo slowly zooms, two pale jellyfish drift and specks rise, and the open status, headline and Book button stay readable above them

#### Scenario: Not announced
- **WHEN** a screen reader reads the hero
- **THEN** the jellyfish, plankton and photo motion are not announced, and the photo keeps its alt text

### Requirement: Surfacing wordmark
An outlined MEDUZA wordmark SHALL sit across the hero, with its letters surfacing one after another (rising out of a blur) on first load. It is decorative and hidden from assistive technology.

#### Scenario: Letters surface
- **WHEN** Home first loads
- **THEN** the letters M, E, D, U, Z and A appear one after another within about 2 seconds and then stay still

### Requirement: Hero copy rises in order
On first load, the status row, the headline words, the intro and the Book button SHALL rise into place in that order.

#### Scenario: Staggered entry
- **WHEN** Home first loads
- **THEN** "Smoke.", "Sip." and "Relax." rise one after another, followed by the intro and the Book button

### Requirement: Living Book button
The hero's "Book a table" button SHALL carry the jellyfish glyph, breathe with a soft accent glow, and have a light band sweep across it about every 4.5 seconds. It SHALL stay the only filled, glowing button on the screen.

#### Scenario: Sheen on the CTA
- **WHEN** a guest watches the hero for 10 seconds
- **THEN** a light band crosses the Book button at least twice, and its glow grows and fades

### Requirement: Meduza ticker
A decorative ticker SHALL scroll MEDUZA, COCKTAILS, CUISINE, HOOKAH and NHA TRANG (Russian words under `/ru`) in a loop, with alternating solid and outlined words and a small star between them. It SHALL be hidden from assistive technology.

#### Scenario: Ticker on a phone
- **WHEN** a guest scrolls past the quick actions at 390 px
- **THEN** the ticker loops slowly between two hairlines, and a screen reader skips it

### Requirement: Numbered experience cards
Each experience card SHALL show a large outlined number (01 Brunch, 02 Dinner, 03 Lounge) in that card's accent. With a pointer, hovering SHALL slowly zoom the photo and nudge the arrow.

#### Scenario: Card numbers
- **WHEN** a guest views "Brunch to last call"
- **THEN** the cards read 01, 02 and 03, with 01 and 02 in Lantern and 03 in Glow

### Requirement: Fanned menu covers
The three menu covers SHALL be fanned: Brunch tilted left, Dinner tilted right and Cocktails in front with a glow. With a pointer, hovering the stack SHALL spread it. Each cover SHALL stay a link with its menu name as visible text.

#### Scenario: Fanned stack on a phone
- **WHEN** a guest views "Our menus" at 390 px
- **THEN** Cocktails sits in front and the other two covers peek out tilted, and each name is a link of at least 44 px

### Requirement: Pearl jellyfish
The Pearl Visit card SHALL show a faint Lantern jellyfish in its top corner that bobs slowly. It is decorative.

#### Scenario: Visit card ornament
- **WHEN** a guest reaches the Visit card
- **THEN** a faint amber jellyfish bobs in its corner without covering the hours, address or button

### Requirement: Signature footer
Home SHALL end with a signature footer: a glowing jellyfish that bobs, an outlined MEDUZA and the "Cocktails & Cuisine · Nha Trang" tagline. On desktop it SHALL also show the brand row, the VAT notes from the locale files and the copyright.

#### Scenario: Phone footer
- **WHEN** a guest scrolls to the end of Home at 390 px
- **THEN** the jellyfish, outlined MEDUZA and tagline are shown above the tab bar, and only the tagline is read by a screen reader

### Requirement: Accents from tokens
Every colour, glow, radius, size and duration on Home SHALL come from design-system tokens or be mixed from them. No hex, `rgb()` or `hsl()` literals are allowed in app styles.

#### Scenario: Token check
- **WHEN** `npm run check:tokens` runs
- **THEN** it passes with no literal colours in Home styles

### Requirement: Reduced motion
With `prefers-reduced-motion: reduce`, nothing on Home SHALL move: no zoom, drift, plankton, letter or copy entry, breath, sheen, ticker, bob, stagger or hover lift. All content SHALL be visible at once.

#### Scenario: Still Home
- **WHEN** reduced motion is on and a guest opens Home
- **THEN** the full wordmark, headline and Book button are shown immediately, and nothing on the page animates

### Requirement: Mobile first
The elite Home SHALL be built and checked at 390 px first, matching `m1-home-elite.dc.html`. The desktop version from 900 px SHALL match `desktop-home-elite.dc.html`. Neither SHALL scroll horizontally.

#### Scenario: 390 px
- **WHEN** Home is opened on a 390 × 844 phone
- **THEN** the status, headline and Book button are in the first screen, nothing sits under the status bar, and the page does not scroll sideways

#### Scenario: 1440 px
- **WHEN** Home is opened at 1440 px
- **THEN** the hero, ticker, featured switch, numbered cards in a row, menus panel, visit block with map and footer are shown without sideways scrolling
