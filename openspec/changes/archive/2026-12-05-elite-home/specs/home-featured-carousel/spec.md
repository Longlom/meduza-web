# Spec Delta

## MODIFIED Requirements

### Requirement: Evening content
From the evening start, the carousel SHALL show the 10 signature cocktails, titled "Signature cocktails" with the eyebrow "Rated in jellyfish". Each card SHALL show the menu page image, the name, the jellyfish strength and the price.

#### Scenario: Evening carousel
- **WHEN** the Vietnam time is after the evening start
- **THEN** the carousel lists the 10 signature cocktails in menu order, each with its strength and price

#### Scenario: Evening starts on Signatures
- **WHEN** a guest opens Home after the evening start
- **THEN** the featured switch has "Signature cocktails" selected

### Requirement: Daytime content
Before the evening start, the carousel SHALL show brunch highlights, titled "Brunch today" with the eyebrow "Until [BRUNCH END]", using the Lantern accent.

#### Scenario: Day carousel
- **WHEN** the Vietnam time is 11:00
- **THEN** the carousel shows brunch highlight cards and uses the Lantern accent

#### Scenario: Day starts on Brunch
- **WHEN** a guest opens Home at 11:00 Vietnam time
- **THEN** the featured switch has "Brunch" selected

## ADDED Requirements

### Requirement: Guest switches the featured set
Above the carousel, a sliding switch with "Signature cocktails" and "Brunch" SHALL let the guest change the set. Switching SHALL change the cards, title, eyebrow, accent (Glow or Lantern) and the "See all" target, and the new cards SHALL fade in one after another. Once the guest has chosen, the time of day SHALL not override it during that visit.

#### Scenario: Switch to Brunch in the evening
- **WHEN** a guest taps "Brunch" at 20:00
- **THEN** brunch highlights fade in, the title reads "Brunch today", the accent turns amber, and "See all" opens the Brunch menu

#### Scenario: Keyboard
- **WHEN** focus is on the selected option and the guest presses →
- **THEN** the other option is selected and its set is shown

#### Scenario: Choice is kept
- **WHEN** a guest has picked Signatures and the time of day changes while Home is open
- **THEN** Signatures stays selected
