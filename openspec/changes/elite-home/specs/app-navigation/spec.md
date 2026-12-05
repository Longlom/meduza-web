# Spec Delta

## MODIFIED Requirements

### Requirement: Desktop navigation
At 900 px width and above, site pages SHALL show a floating glass navigation bar with the logo, links to Menu, Book and Visit, a language switch and a "Book a table" button, and SHALL NOT show the tab bar. The logo SHALL be the jellyfish glyph with the MEDUZA wordmark, a "Meduza" home link SHALL come before Menu, and each link SHALL show a glowing accent underline on hover and on the current section.

#### Scenario: Desktop nav
- **WHEN** a guest opens any site page at 1280 px width
- **THEN** the floating nav is shown, the tab bar is not, and the current section's link is marked current

#### Scenario: Home is current
- **WHEN** a guest opens Home at 1440 px
- **THEN** the "Meduza" link is marked current, in the accent colour with its underline shown

#### Scenario: Underline on hover
- **WHEN** a guest points at the Menu link
- **THEN** a glowing underline grows under it, and with reduced motion it appears without growing
