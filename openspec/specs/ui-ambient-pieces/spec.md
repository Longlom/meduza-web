# ui-ambient-pieces Specification

## Purpose
Provides reusable decorative and control pieces of the elite direction in `@meduza/ui`: a segmented control with a gliding indicator, and rising plankton specks, both token-driven and still under reduced motion.

## Requirements

### Requirement: Sliding segmented control
The design system SHALL offer a segmented control whose selected pill glides to the chosen option (Drift easing, about 560 ms) and glows in the accent. Its roles, labels and arrow-key behaviour SHALL match the existing segmented control, for both tabs and radio use.

#### Scenario: Choosing an option
- **WHEN** a guest taps the third of three options
- **THEN** the pill slides from the current option to the third, and that option becomes selected and focusable

#### Scenario: Keyboard
- **WHEN** focus is on the selected tab and the guest presses →
- **THEN** the next option is selected and focused, and the pill moves to it

#### Scenario: Tokens only
- **WHEN** the component's styles are searched for hex, `rgb()` or `hsl()` literals
- **THEN** none are found

### Requirement: Plankton
The design system SHALL offer decorative plankton: 4–8 small specks in the accent colour that rise and fade on staggered loops. It SHALL be hidden from assistive technology, never take pointer events, and follow `data-mood`.

#### Scenario: Count
- **WHEN** plankton is rendered with a count of 10
- **THEN** 8 specks are drawn

#### Scenario: Pass-through
- **WHEN** a guest taps a control behind the plankton layer
- **THEN** the control receives the tap

### Requirement: Still under reduced motion
With `prefers-reduced-motion: reduce`, the sliding pill SHALL move instantly and the plankton SHALL not animate.

#### Scenario: Reduced motion
- **WHEN** reduced motion is on and the guest changes the selected option
- **THEN** the pill jumps to the new option without gliding, and no plankton speck moves

### Requirement: Mobile first
Both pieces SHALL be shown in the style guide at 390 px first. Every option of the sliding segmented control SHALL be at least 44 px tall at every width, which is 4 px taller than the 40 px option in the phone mockup, to keep the 44 px tap-target rule.

#### Scenario: 390 px style guide
- **WHEN** the style guide is viewed at 390 px
- **THEN** a three-option sliding segmented control fits the width, and the plankton demo does not cause horizontal scrolling

### Requirement: Sheen
The design system SHALL offer a sheen: a soft light band that sweeps across its parent control on a repeating interval (about 4.5 s, after an initial delay). It SHALL be hidden from assistive technology, never take pointer events, and stay inside the control's rounded shape.

#### Scenario: Sheen inside a button
- **WHEN** a sheen is placed inside a primary button
- **THEN** a light band crosses the button periodically, the button still receives clicks, and its accessible name is unchanged

### Requirement: Marquee
The design system SHALL offer a marquee that loops a list of words seamlessly. Words SHALL alternate between solid and outlined, with a separator icon between them. The whole marquee SHALL be hidden from assistive technology and SHALL not cause horizontal page scrolling.

#### Scenario: Seamless loop
- **WHEN** a marquee with five words runs for a full cycle
- **THEN** the words scroll continuously with no visible jump or gap

#### Scenario: No sideways scroll
- **WHEN** a marquee is shown at 390 px
- **THEN** the page does not scroll horizontally

### Requirement: Still pieces under reduced motion
With `prefers-reduced-motion: reduce`, the sheen SHALL not appear and the marquee SHALL stand still.

#### Scenario: Reduced motion
- **WHEN** reduced motion is on
- **THEN** no light band crosses the button and the marquee words do not move

### Requirement: Shown in the style guide
Both pieces SHALL be shown in the style guide at 390 px first, under Glow and Lantern moods.

#### Scenario: Style guide
- **WHEN** the style guide is viewed at 390 px
- **THEN** a button with a sheen and a marquee are shown without horizontal scrolling, and both follow the mood accent

### Requirement: Ticket card
The design system SHALL offer a ticket card: a rounded card with an optional image header, a dashed perforation with round notches cut into both sides, and slots for content above and below the perforation. Its border and glow SHALL be able to follow a status (accent, amber, muted).

#### Scenario: Notches on any background
- **WHEN** a ticket card is placed on the Abyss page background
- **THEN** the side notches show the page background, and the perforation spans between them

### Requirement: Progress swimmer
The design system SHALL offer a progress line with a jellyfish glyph riding at the current fraction, rotated to swim forward. The fill and the glyph SHALL glide to a new value (Drift easing). The component is decorative and hidden from assistive technology.

#### Scenario: Half way
- **WHEN** the swimmer is given a value of 0.5
- **THEN** the line is filled to the middle and the glyph sits there

### Requirement: Guest jellies
The design system SHALL offer a row of jellyfish glyphs, one per count up to 10, followed by "+N" beyond 10. A newly added glyph SHALL fade and rise in. The row is decorative.

#### Scenario: Count of 3
- **WHEN** guest jellies are given 3
- **THEN** three glyphs are shown and no "+N"

### Requirement: Slot group tone and pick pop
Time slot groups SHALL accept a tone shown as a small glowing dot beside the group label. A newly picked date or slot SHALL pop briefly.

#### Scenario: Tone dot
- **WHEN** a group is given the violet tone
- **THEN** a violet dot with a soft glow sits before its label

### Requirement: New pieces still under reduced motion
With `prefers-reduced-motion: reduce`, the swimmer SHALL jump to its value, guest jellies SHALL appear without rising, and picks SHALL not pop.

#### Scenario: Reduced motion
- **WHEN** reduced motion is on and the value changes
- **THEN** the swimmer, jellies and picks update without animation

### Requirement: Booking pieces shown in the style guide
The ticket card, progress swimmer, guest jellies and slot tones SHALL be shown in the style guide at 390 px first, without horizontal scrolling.

#### Scenario: Style guide at 390 px
- **WHEN** the style guide is viewed at 390 px
- **THEN** all four pieces are shown, and the page does not scroll sideways
