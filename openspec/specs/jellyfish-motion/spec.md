# jellyfish-motion Specification

## Purpose
Gives every Meduza screen one shared, tokenised jellyfish: an animated figure, a small brand glyph and a page-turn button. It follows the active mood and stays still for guests who ask for reduced motion.

## Requirements

### Requirement: Motion tokens
The design system SHALL provide motion tokens for the jellyfish pulse (2.8 s), a slower glyph pulse, a fast hover pulse, the swim move, page turns (620 ms phone, 680 ms desktop) and stagger steps (35 ms and 60 ms). These are CSS variables generated from the token source. The Drift easing SHALL be reused rather than duplicated.

#### Scenario: Tokens are generated
- **WHEN** the token build runs
- **THEN** the generated CSS defines `--mz-motion-pulse: 2.8s`, `--mz-motion-page-turn: 620ms`, `--mz-motion-page-turn-lg: 680ms`, `--mz-motion-stagger: 35ms` and `--mz-motion-stagger-lg: 60ms`, and the existing `--mz-motion-drift-ease` is unchanged

### Requirement: Animated jellyfish figure
The design system SHALL offer an animated jellyfish (bell, four tentacles, two oral arms) at any size. The bell SHALL pulse (widest at 40% of the cycle) and the tentacles SHALL sway, both on one pulse cycle, ease-in-out, looping. The speed SHALL be adjustable and the motion SHALL be pausable.

#### Scenario: Default figure
- **WHEN** a jellyfish is rendered with no options
- **THEN** its bell pulses and its tentacles sway once every 2.8 s, looping

#### Scenario: Paused figure
- **WHEN** a jellyfish is rendered paused
- **THEN** it is drawn in its resting pose and does not move

#### Scenario: Decorative by default
- **WHEN** a jellyfish is rendered without a title
- **THEN** it is hidden from assistive technology and cannot be focused

### Requirement: Tone follows the mood
The jellyfish, the glyph and the button SHALL take their colour from design-system tokens only. By default they follow the current accent, so they are cyan under Glow and amber under Lantern. An explicit tone (glow, lantern or pearl) SHALL override the mood. The halo and drop glow SHALL be derived from the same colour.

#### Scenario: Lantern mood
- **WHEN** a jellyfish with no tone is inside a `data-mood="lantern"` block
- **THEN** its strokes, fill and glow use the Lantern accent

#### Scenario: Explicit tone
- **WHEN** a jellyfish has tone `glow` inside a Lantern block
- **THEN** it stays Glow

#### Scenario: No hardcoded colours
- **WHEN** the jellyfish source and styles are searched for hex, `rgb()` or `hsl()` colour literals
- **THEN** none are found

### Requirement: Brand glyph
The design system SHALL offer a small jellyfish glyph, 24 px by default, for the logo row, tab bar, CTAs and guest counter. It SHALL be outline or filled, inherit the current text colour unless a tone is set, and pulse more slowly than the large figure.

#### Scenario: Glyph in a tab bar item
- **WHEN** a glyph is placed in a link with the accent text colour
- **THEN** it draws in that colour at 24 px and pulses gently

### Requirement: Jellyfish page-turn button
The design system SHALL offer a page-turn button that is a real `<button>` with a required accessible label. The previous direction SHALL face left and the next direction right, so the jellyfish swims bell-first. A chevron SHALL sit in the bell, inside a soft halo.

#### Scenario: Screen reader
- **WHEN** a screen reader reaches a next-page jellyfish button labelled "Next page"
- **THEN** it announces a button named "Next page", and the SVG inside is not announced

#### Scenario: Keyboard
- **WHEN** the button has keyboard focus and the guest presses Enter or Space
- **THEN** the button activates and a visible accent focus ring is shown

### Requirement: Button states
On hover the jellyfish SHALL swim 6–8 px forward and pulse faster. On press it SHALL squeeze and dart further. When disabled it SHALL fade to 0.28 opacity, sink and stop moving, and it SHALL not activate.

#### Scenario: Hover
- **WHEN** a pointer hovers an enabled jellyfish button
- **THEN** the jellyfish moves forward in its swimming direction and its pulse speeds up

#### Scenario: Disabled at the first page
- **WHEN** the previous button is disabled
- **THEN** it is drawn at 0.28 opacity, shifted back, motionless, and clicks do nothing

### Requirement: Reduced motion
When the guest prefers reduced motion, every jellyfish animation and transition SHALL stop: no pulse, sway, halo breathing, swim or dart. States SHALL still be shown through opacity and focus.

#### Scenario: Reduced motion preference
- **WHEN** `prefers-reduced-motion: reduce` is set and a page shows jellyfish, glyphs and buttons
- **THEN** none of them animate, and hovering or pressing a button does not move it

### Requirement: Mobile first
The jellyfish button SHALL be 64 px at phone width, which is at least the 44 px tap target, with an 84 px large size for desktop readers. The style guide SHALL show all three components at 390 px first.

#### Scenario: 390 px phone
- **WHEN** the style guide is viewed at 390 px wide
- **THEN** the jellyfish section fits without horizontal scrolling and each button's tap area is 64 × 64 px

#### Scenario: Desktop
- **WHEN** the style guide is viewed at 1440 px wide
- **THEN** the large 84 px button is shown alongside the 64 px one
