# Spec Delta

## MODIFIED Requirements

### Requirement: Hours card
The hours card SHALL show a live open or closed badge, "Every day 12:00 – 02:00", a Brunch row, a "Kitchen closes" row and the note "Vietnam time (GMT+7)". A row whose value is still a placeholder SHALL show the bracketed placeholder as plain text.

#### Scenario: Open now
- **WHEN** the Vietnam time is 22:00
- **THEN** the badge reads Open now and the card shows "Every day 12:00 – 02:00"

#### Scenario: Unconfirmed rows
- **WHEN** the brunch hours or kitchen closing time are placeholders
- **THEN** their rows show the bracketed placeholder as plain text

#### Scenario: Confirmed rows
- **WHEN** the brunch hours and kitchen closing time are confirmed
- **THEN** their rows show "12:00 – 16:00" and "00:30"

### Requirement: Contacts
A "Talk to Meduza" list SHALL offer Telegram, Zalo, Instagram and Call. Each entry SHALL be a link only when its value is confirmed; otherwise it SHALL show the placeholder as plain text. Each row SHALL be at least 44 px tall.

#### Scenario: Confirmed Telegram handle
- **WHEN** the Telegram handle is confirmed
- **THEN** the Telegram row links to the handle and shows it

#### Scenario: Unconfirmed Zalo
- **WHEN** the Zalo number is a placeholder
- **THEN** the Zalo row shows `[ZALO NUMBER]` and is not a link
