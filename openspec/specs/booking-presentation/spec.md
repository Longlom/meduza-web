# booking-presentation Specification

## Purpose
Defines how the table booking flow, the moment after sending and the My booking ticket look and move in the elite direction. Booking rules stay as they are; only the presentation changes, and it is still for guests who prefer reduced motion.

## Requirements

### Requirement: Progress swimmer
The phone booking header SHALL show a MEDUZA eyebrow above the step label, the step count, and a progress line with a jellyfish glyph riding to the current step: half for step 1 and full for step 2. The line and glyph are decorative, and the step count stays as text.

#### Scenario: Moving to details
- **WHEN** a guest taps Continue on step 1
- **THEN** the jellyfish glides from the middle to the end of the line, and the header reads "Your details" and "2 of 2"

### Requirement: Living picks
A picked date or time SHALL fill with the accent, glow, and pop briefly. Each time group SHALL carry a coloured dot: Day amber, Evening cyan, Late violet. Times too soon stay disabled and struck through.

#### Scenario: Picking 20:30
- **WHEN** a guest taps 20:30
- **THEN** it fills cyan with a glow and a short pop, and the previous pick returns to its outline

### Requirement: Guest jellies
Under the guest count, the flow SHALL show one jellyfish glyph per guest up to 10, followed by "+N" beyond 10. The glyphs are decorative; the number stays the announced value.

#### Scenario: Twelve guests
- **WHEN** a guest raises the count to 12
- **THEN** ten jellyfish and "+2" are shown, and a screen reader announces 12

### Requirement: Step transitions and fields
Changing step SHALL slide the new step in from the right. The details fields SHALL rise in one after another, and a focused field SHALL show an accent ring and glow.

#### Scenario: Details appear
- **WHEN** the details step opens
- **THEN** the name, phone, Instagram and requests fields rise in order, and focusing the name field shows the accent ring

### Requirement: Living send button
The phone sticky button and the desktop summary button SHALL carry the jellyfish glyph and the sheen. The phone button SHALL keep the live summary above it. The final label stays "Book" (RU «Забронировать»), by owner decision.

#### Scenario: Step 2 button
- **WHEN** a guest reaches the details step
- **THEN** the sticky button reads "Book" with the glyph, a light band sweeps across it, and the summary above reads the chosen date, time and guests

### Requirement: Ticket summary on desktop
On desktop, the booking summary SHALL be a ticket card: the tank photo with a drifting jellyfish, the MEDUZA · NHA TRANG label, "Your table" with date, time and guests, a perforation with side notches, and the send button.

#### Scenario: Desktop summary
- **WHEN** a guest picks Saturday 20:30 for 4 at 1440 px
- **THEN** the ticket card beside the form lists those values above the perforation, with the send button below it

### Requirement: Sent moment
Right after a request is sent from this device, the My booking page SHALL play a one-time arrival: the jellyfish surfaces from below with two ripples, and "Request sent" with the MEDUZA eyebrow rises in above the ticket. Opening the ticket again later SHALL show it without the arrival. No personal data SHALL be put in the URL to trigger it.

#### Scenario: After sending
- **WHEN** a guest sends a request and lands on its ticket
- **THEN** the jellyfish surfaces with ripples and "Request sent" appears once

#### Scenario: Reopening
- **WHEN** the guest reopens the same ticket from the Book tab later
- **THEN** the ticket shows without the surfacing animation

### Requirement: Elite ticket
The My booking page SHALL title itself "My *evening*" (serif italic once). The ticket SHALL show the lounge photo with a drifting jellyfish, a status pill, the date and time, guest jellies with the guest count, a perforation with notches, the reference and the status note. A waiting timeline step SHALL pulse softly.

#### Scenario: Request sent ticket
- **WHEN** a pending booking is opened
- **THEN** the pill reads "Request sent" with a live pulse, the jellyfish drifts on the photo, and the "Your evening at Meduza" step pulses as waiting

### Requirement: Closed tickets fade
A Changed or Cancelled ticket SHALL desaturate its photo, strike through its date, and hide or dim the jellyfish. Changed SHALL use an amber pill and Cancelled a grey one. Statuses SHALL stay *Request sent*, *Changed* and *Cancelled* only, never "Confirmed".

#### Scenario: Cancelled ticket
- **WHEN** a cancelled booking is opened
- **THEN** the photo is grey, the date is struck through, the pill reads "Cancelled", and no jellyfish is shown

### Requirement: Inline cancel confirm behind the flag
When the cancel feature is switched on, tapping Cancel booking SHALL open an inline confirm in place, "Send Meduza a cancellation request for MDZ-…?", with Keep it and Yes, cancel, instead of a bottom sheet. While the flag is off, guests SHALL see no Change or Cancel control.

#### Scenario: Flag off
- **WHEN** a guest opens a pending ticket with the cancel flag off
- **THEN** no Cancel or Change control is shown

#### Scenario: Flag on
- **WHEN** the cancel flag is on and the guest taps Cancel booking
- **THEN** the inline confirm appears, Keep it closes it, and Yes, cancel sends the request and greys the ticket

### Requirement: Reduced motion
With `prefers-reduced-motion: reduce`, the booking flow and ticket SHALL not animate: no swimmer glide, pop, slide, rise, sheen, plankton, surfacing, ripples, drift or pulse. The sent heading and the ticket SHALL show at once.

#### Scenario: Still booking
- **WHEN** reduced motion is on and a guest sends a request
- **THEN** the ticket page shows "Request sent" and the ticket immediately, and nothing moves

### Requirement: Tokens only
Every colour, glow, radius, size and duration in the booking and ticket styles SHALL come from tokens or be mixed from them.

#### Scenario: Token check
- **WHEN** `npm run check:tokens` runs
- **THEN** it passes

### Requirement: Mobile first
The elite booking flow and ticket SHALL be built and checked at 390 px first, against `m3-booking-elite.dc.html` and `m4-my-booking-elite.dc.html`. Desktop from 900 px SHALL match `desktop-booking-elite.dc.html`. The sticky button and header SHALL stay clear of the safe areas, and every control SHALL be at least 44 px.

#### Scenario: 390 × 844 booking
- **WHEN** the booking flow is opened on a 390 × 844 phone
- **THEN** the header with the swimmer sits below the status bar, the sticky button sits above the home indicator, and nothing scrolls sideways

#### Scenario: 1440 px booking
- **WHEN** the booking page is opened at 1440 px
- **THEN** the date and time card, the details card and the ticket summary are shown side by side without sideways scrolling
