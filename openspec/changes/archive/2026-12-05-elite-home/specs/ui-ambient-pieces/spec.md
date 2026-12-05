# Spec Delta

## Purpose

Provides reusable decorative and control pieces of the elite direction in `@meduza/ui`, all token-driven and still under reduced motion.

## ADDED Requirements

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
