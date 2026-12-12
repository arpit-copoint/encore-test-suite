# Ticket 6 — Large seat-count booking through payment (Optional)

Source: [BrowserStack AI × Testing Bootcamp 2026 — Team Edition](https://aixtesting-bootcamp.vercel.app/events/team/#ticket-6)

## Given

The app. No PRD, no pre-built script — pure exploratory testing.

## Plan

1. In Test Companion's chat, point it at the app and ask it to **explore a
   full booking, selecting a larger number of seats**, and carry it all the
   way through to payment. Aim near the PRD's stated cap (up to 10 seats per
   booking) so the test actually stresses the limit rather than a routine
   1-2 seat booking.
2. Watch each step closely, especially once **payment is reached** — this is
   where a large seat count is most likely to expose a problem:
   - Does the payment review correctly list every selected seat, or does it
     truncate/overflow?
   - Does the subtotal/discount/total math still hold at that volume
     (per-seat, per-tier pricing)?
   - Is the "up to 10 seats" limit actually enforced, or can more be added?
   - Does confirming payment (mocked) finalize cleanly, or does it hang,
     error, or produce a confirmation that doesn't match what was booked?
3. After the session ends, click **maximize** on the session run and
   screenshot the **activity feed** as evidence.
4. As a team, agree on:
   - **Text**: what's wrong, and why you think it's happening (root cause,
     not just a description of the symptom)
   - **Severity**: Blocker / Critical / Major / Minor
   - **Call**: Fix it / Ship it with a workaround / Block the release

## Submission checklist

- [ ] Text: what's wrong, and why you think it's happening
- [ ] Severity
- [ ] Call
- [ ] Screenshot of the session activity feed (maximized)
