# Proposal: Elite booking and My booking (step 4)

## Why

Booking is where a guest commits, and it still has the pre-elite look while Home and the menu reader now swim. Step 4 of `design/ELITE-HANDOFF.md` brings the elite direction to the booking flow and the My booking ticket. The sources are `m3-booking-elite.dc.html` and `m4-my-booking-elite.dc.html` at 390 px, and `desktop-booking-elite.dc.html` at 1440 px. Sending a request should feel like a small moment, without adding a step.

## What Changes

- **Booking flow, phone:**
  - The header gets a MEDUZA eyebrow over the step label, and a **progress swimmer**: a jellyfish glyph rides the progress line to the current step.
  - Selected dates and times glow and pop when picked.
  - Each time group carries a coloured dot: Day in amber, Evening in cyan and Late in a soft violet (a new colour token).
  - The guest counter shows **one jellyfish per guest** (up to 10, then `+N`).
  - Steps slide in from the right.
  - Details fields rise in one after another, and focused fields glow.
  - The sticky "Send request to Meduza" button gets the jellyfish glyph and the `Sheen`.
  - Plankton rises behind the form.
- **Booking flow, desktop:**
  - The two cards and the summary aside take the elite look.
  - The aside becomes a **ticket card**: tank photo with a drifting jellyfish, a perforation with side notches, and the summary.
- **Sent moment:** there is still no separate screen.
  - Right after a guest sends a request, the My booking page opens as today and plays a one-time arrival: the jellyfish surfaces from below with two ripples, and "Request sent" rises in.
  - Opening the same ticket later shows it plainly.
- **My booking ticket:**
  - "My *evening*" title, with the ticket card's perforation and notches.
  - Status pill: live pulse on *Request sent*, amber *Changed*, grey *Cancelled*. The image desaturates and the date is struck through for Changed or Cancelled.
  - A drifting jellyfish on the photo, a timeline whose waiting step pulses softly, and elite action tiles.
- **Change and Cancel stay hidden behind their flags**, as decided with the owner. Behind the flag, the cancel bottom sheet is replaced by the mockup's inline confirm ("Send Meduza a cancellation request for MDZ-…?", with Keep it / Yes, cancel), ready to switch on with `restore-hidden-features`.
- **`@meduza/ui`** gains the remaining handoff pieces:
  - `TicketCard` (piece 6)
  - `ProgressSwimmer` (piece 7)
  - `GuestJellies` (piece 8)
  - a `tone` dot on `TimeSlots` groups
  - a selection pop on `DateStrip` and `TimeSlots`
- **Everything moves only without `prefers-reduced-motion`.**

**Out of scope:**
- Seating choice: it stays removed (CLAUDE.md).
- Backend confirmation.
- Showing Change or Cancel to guests.
- Hold or deposit policy text: the desktop mockup's `[HOLD POLICY]` stays out, as the owner has not supplied it.
- Visit (step 5).

## Capabilities

### New Capabilities

- `booking-presentation`: how the booking flow, the sent moment and the My booking ticket look and move in the elite direction, including reduced motion and mobile first.

### Modified Capabilities

- `ui-ambient-pieces` (introduced by `elite-menu-reader`, extended by `elite-home`, neither archived yet): adds `TicketCard`, `ProgressSwimmer` and `GuestJellies`.

The booking behaviour specs (`table-booking`, `my-booking-ticket`, `booking-changes`) live in the unarchived `my-booking` change. Their rules are unchanged: same steps, fields, validation, statuses, 1.5 h rule and flags. The sent moment is presentation only.

## Impact

- **Code:**
  - `components/BookingFlow.tsx`, `components/booking/Ticket.tsx`, `app/booking.css`, `app/ticket.css`
  - `@meduza/ui`: new `Ticket.tsx`, `ProgressSwimmer.tsx` and `GuestJellies.tsx`; updates to `DateTime.tsx` and `Stepper` usage; `components.css`, `index.ts`, the style guide and the README
  - `tokens.json`: a violet colour, plus motion and shadow tokens
  - `lib/i18n/en.ts` and `ru.ts`: eyebrows, "My evening", the sent-moment copy and the inline cancel confirm
- **Data:** the sent moment is signalled by a one-time marker set on submit. Nothing is stored on a server and no URL parameter carries personal data.
- **Placeholders:** none invented. `[HOLD POLICY]` stays out.
- **No new dependencies.**
