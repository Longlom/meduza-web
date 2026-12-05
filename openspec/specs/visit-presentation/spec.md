# visit-presentation Specification

## Purpose
Defines how the Visit page looks and moves in the elite direction. The venue facts, links and layout rules stay as they are; only the presentation changes, and it is still for guests who prefer reduced motion.

## Requirements

### Requirement: Elite map pin
The map SHALL keep the real map embed and show the venue as a glowing glass bubble holding a pulsing jellyfish, with two sonar rings spreading from it, a soft bob and a small MEDUZA label beside it. The pin and label are decorative; the map keeps its accessible label and its tap-to-open behaviour.

#### Scenario: Map on a phone
- **WHEN** a guest opens Visit at 390 px
- **THEN** the jellyfish pin sits at the venue on the map with sonar rings, and a tap on the map still opens the place in a maps app

### Requirement: Head
Below the map, the page SHALL show the eyebrow "Nha Trang · Khánh Hòa", the title "Find *Meduza*" with serif italic on "Meduza" only, the confirmed address, and a full-width Directions button carrying a navigation icon and the sheen.

#### Scenario: Head copy
- **WHEN** a guest opens `/en/visit`
- **THEN** the title reads "Find Meduza", the address reads "157 Nguyễn Thiện Thuật, Nha Trang, Khánh Hòa", and Directions is the one filled button

### Requirement: Tonight line
The hours card SHALL show tonight's opening day as a line from 12:00 to 02:00 (Vietnam time), filled up to the current time with a jellyfish glyph at that point, and labelled 12:00, the current time, 00:00 and 02:00. Times after midnight SHALL count toward the previous opening day. When closed, the line SHALL be empty with the glyph at the start. The line SHALL expose one text description, such as "Tonight: open from 12:00 to 02:00, now 18:00".

#### Scenario: Six in the evening
- **WHEN** the Vietnam time is 18:00
- **THEN** the line is filled to 43 % (6 of 14 hours), the glyph sits there, and the description says "now 18:00"

#### Scenario: After midnight
- **WHEN** the Vietnam time is 01:00
- **THEN** the line is filled to 93 % (13 of 14 hours) of the opening day that began at 12:00 the day before

#### Scenario: Closed
- **WHEN** the Vietnam time is 10:00
- **THEN** the line is empty, the glyph rests at the start and the badge reads Closed

### Requirement: Open pulse
While the venue is open, the hours badge dot SHALL pulse softly in the success colour.

#### Scenario: Open badge
- **WHEN** the venue is open
- **THEN** the green dot pulses beside "Open now · until 02:00"

### Requirement: Living contact rows
Each contact row SHALL show its mark in a gradient tile. On pointer devices, hovering a linked row SHALL tint it, glow the mark and nudge the chevron.

#### Scenario: Hover a row
- **WHEN** a guest with a mouse hovers the Telegram row
- **THEN** the row tints, the TG tile glows and the chevron moves forward

### Requirement: Signature
The page SHALL end with the decorative gradient MEDUZA wordmark and the line "See you after sunset", reusing the home footer piece.

#### Scenario: Page end
- **WHEN** a guest scrolls to the end of Visit
- **THEN** the wordmark and "See you after sunset" are shown, and the wordmark is hidden from screen readers

### Requirement: Reduced motion
With `prefers-reduced-motion: reduce`, Visit SHALL not animate: no sonar, bob, pulse, line growth, rise, sheen or plankton. The tonight line SHALL show its filled state at once.

#### Scenario: Still Visit
- **WHEN** reduced motion is on
- **THEN** the pin, line and sections show in place and nothing moves

### Requirement: Tokens only
Every colour, glow, radius, size and duration in the Visit styles SHALL come from tokens or be mixed from them.

#### Scenario: Token check
- **WHEN** `npm run check:tokens` runs
- **THEN** it passes

### Requirement: Mobile first
The elite Visit SHALL be built and checked at 390 px first against `m5-visit-elite.dc.html`. From 900 px the existing two-column layout SHALL carry the same pieces. Controls SHALL stay at least 44 px and clear of the safe areas.

#### Scenario: 390 × 844 Visit
- **WHEN** Visit is opened on a 390 × 844 phone
- **THEN** the map is full width, the title overlaps its fade, and nothing scrolls sideways

#### Scenario: 1440 px Visit
- **WHEN** Visit is opened at 1440 px
- **THEN** the map with the elite pin sits beside the head, hours and contacts without sideways scrolling
