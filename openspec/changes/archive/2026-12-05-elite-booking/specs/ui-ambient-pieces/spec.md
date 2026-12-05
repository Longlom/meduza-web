# Spec Delta

## Purpose

Provides reusable decorative and control pieces of the elite direction in `@meduza/ui`, all token-driven and still under reduced motion.

## ADDED Requirements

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
