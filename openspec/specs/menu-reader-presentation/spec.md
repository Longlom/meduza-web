# menu-reader-presentation Specification

## Purpose
Defines how the printed-menu reader looks and moves in the elite direction: jellyfish page controls, page turns that swing in from the side you move toward, an accent that follows the menu, and a calm, still version for guests who prefer reduced motion.

## Requirements

### Requirement: Jellyfish page controls
The reader SHALL use jellyfish buttons for previous and next: 64 px in the phone controls row and 84 px on either side of the desktop spread, each swimming toward its direction. The previous button SHALL be disabled on the first page or spread, and the next button on the last.

#### Scenario: Middle page on a phone
- **WHEN** a guest opens `/en/menu/cocktails?page=5` at 390 px
- **THEN** a 64 px jellyfish labelled "Previous page" sits left of the page name and a 64 px "Next page" jellyfish sits right of it, both enabled

#### Scenario: First page
- **WHEN** the reader shows page 1
- **THEN** the previous jellyfish is disabled, faded and does not respond

#### Scenario: Russian labels
- **WHEN** the reader is opened under `/ru`
- **THEN** the jellyfish buttons carry the Russian labels from the i18n files

### Requirement: Page-turn swing
Turning a page by button, tap zone, arrow key or Contents SHALL bring the new page in from the side the guest is moving toward. It SHALL slide about 34 px with a slight 3D swing and settle in 620 ms on a phone and 680 ms on desktop. The page name SHALL fade in with it.

#### Scenario: Forward turn
- **WHEN** a guest taps the next jellyfish on page 4
- **THEN** page 5 enters from the right with a slight swing and settles in about 620 ms

#### Scenario: Backward turn on desktop
- **WHEN** a guest presses ← on the spread for pages 4–5
- **THEN** the spread for pages 2–3 enters from the left and settles in about 680 ms

#### Scenario: Swipe keeps following the finger
- **WHEN** a guest drags the page on a phone
- **THEN** the page follows the finger as before, and after it settles no extra swing is played

### Requirement: Page sheen
After a page or spread settles, one soft light band SHALL sweep across it once. Each turn SHALL restart the sweep.

#### Scenario: Sheen after a turn
- **WHEN** a new page has finished settling
- **THEN** a light band crosses it once and the page is then plain

### Requirement: Mood follows the menu
The Cocktails menu SHALL use the Glow accent, and Brunch and Dinner SHALL use Lantern. The jellyfish, page glow, progress line, menu-switch glow, ambience, the current Contents row and the active tab-bar item SHALL follow it. Leaving the reader SHALL restore the default accent.

#### Scenario: Switching to Dinner
- **WHEN** a guest switches from Cocktails to Dinner
- **THEN** the jellyfish, progress line, glow and active Menu tab change from cyan to amber

#### Scenario: Leaving the reader
- **WHEN** a guest on the Brunch menu taps the Meduza tab
- **THEN** the home screen uses its own accents and not the reader's Lantern

### Requirement: Elite phone header
At 390 px the header SHALL show a logo row (jellyfish glyph and MEDUZA linking home, plus "Cocktails & Cuisine"), and the current menu's name as the screen's single serif italic title. It SHALL also show Contents, Zoom and Share buttons and a sliding menu switch.

#### Scenario: Header on the Brunch menu
- **WHEN** the Brunch menu is open at 390 px
- **THEN** the title reads "Brunch" in serif italic, and Contents, Zoom and Share are 44 px buttons beside it

#### Scenario: Zoom from the header
- **WHEN** a guest taps the header Zoom button
- **THEN** the page zooms in, and the button shows its pressed state and the "Zoom out" label

### Requirement: Elite desktop title
On desktop the title SHALL read "The *cocktail* menu" (EN; RU from i18n). The menu word SHALL be the screen's single serif italic phrase, in the accent with a soft glow. An eyebrow "MEDUZA · COCKTAILS & CUISINE" SHALL sit above it.

#### Scenario: Desktop title follows the menu
- **WHEN** a guest switches to Brunch at 1440 px
- **THEN** the title reads "The brunch menu" with "brunch" in Lantern serif italic

### Requirement: Progress line
Under or beside the page name, the reader SHALL show the current and total page numbers (tabular figures) and a line filled to the current position, with a glowing dot at the end. The dot SHALL glide to its new position when the page changes. The line is decorative, and the page number stays announced as text.

#### Scenario: Page 6 of 12
- **WHEN** page 6 of 12 is shown
- **THEN** the line is filled to about 45% and the dot sits at that point, between "06" and "12"

### Requirement: Ambience
Behind the reader the screen SHALL show a slowly breathing tank glow in the mood colour, an outlined MEDUZA watermark and a few rising plankton specks. None of these SHALL carry information, receive focus or intercept taps.

#### Scenario: Screen reader pass
- **WHEN** a screen reader reads the menu page
- **THEN** the watermark, glow and plankton are not announced

#### Scenario: Taps pass through
- **WHEN** a guest taps the page area over a plankton speck
- **THEN** the tap reaches the page's tap zone

### Requirement: Reduced motion
With `prefers-reduced-motion: reduce`, pages SHALL change without swing, sheen or slide. The jellyfish, glow, plankton and progress dot SHALL be still. The mood colour SHALL still change.

#### Scenario: Turn with reduced motion
- **WHEN** reduced motion is on and a guest taps next
- **THEN** the next page appears at once, with no animation, and nothing else on the screen moves

### Requirement: Mobile first
The elite reader SHALL be built and checked at 390 px first. The page, header and controls row SHALL fit between the safe areas, above the tab bar, without scrolling. Desktop (from 900 px) adds the spread, contents column and title row.

#### Scenario: 390 × 844 phone
- **WHEN** the reader is opened on a 390 × 844 screen
- **THEN** the header, the page at A4 ratio and the jellyfish controls row are all visible above the tab bar, and nothing sits under the status bar or home indicator

#### Scenario: 1440 px desktop
- **WHEN** the reader is opened at 1440 px
- **THEN** the contents column, the spread with an 84 px jellyfish on each side, and the progress line are shown, matching `desktop-menu-elite.dc.html`
