# Spec Delta

## Purpose

Provides reusable decorative and control pieces of the elite direction in `@meduza/ui`: a segmented control with a gliding indicator, and rising plankton specks, both token-driven and still under reduced motion.

## ADDED Requirements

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
