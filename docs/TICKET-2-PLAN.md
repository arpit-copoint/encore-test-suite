# Ticket 2 Plan — The `FIRST20` Discount Rule Across Two Bookings

Working plan for [Ticket 2](https://aixtesting-bootcamp.vercel.app/events/team/#ticket-2)
of the BrowserStack AI x Testing Bootcamp. Builds on [PRD.md](../PRD.md) and
[docs/PRD-NOTES.md](PRD-NOTES.md#discount-codes--the-trickiest-rule-in-the-prd).

## The rule being tested

> `FIRST20` gives 20% off any seat, but only on a guest's first completed
> booking in a session. Once any booking completes, `FIRST20` must be
> rejected on every booking after that — even if it was never actually used
> on that first booking.

## Why this one, and why it's the harder option

`SAVE10` only needs one booking to test (mixed Standard/VIP cart, check the
discount applies to Standard seats only). `FIRST20` needs a **sequence of
two bookings** in the same session to prove anything, which is the kind of
scenario [`docs/TICKET-1-PLAN.md`](TICKET-1-PLAN.md) flags as easy for a
single-flow test generator to skip entirely.

The specific bug this test is built to catch: an implementation that tracks
"has `FIRST20` ever been *used* successfully" instead of "has *any* booking
completed yet" would wrongly still allow `FIRST20` on booking #2 if booking
#1 completed with no code at all. This test's booking #1 deliberately uses
*no* discount code, to isolate that exact mistake.

## Prerequisites (do once)

| Item | Status check |
|---|---|
| Test Companion extension installed in VS Code | Activity Bar icon present |
| Signed in with BrowserStack | Shows your account in the panel |
| Encore APK connected in App mode | App selected in Test Companion |
| PRD.md available to attach | [PRD.md](../PRD.md) in this repo |

## Steps

1. **Booking #1 — establish session state, no discount code**
   In Test Companion chat, walk through: Continue as Guest -> pick any
   event -> select 1 seat -> note its tier and price (`P1`) -> skip the
   Discount Code screen entirely -> Payment -> confirm. Subtotal = Total =
   `P1`, Discount = $0.

2. **Booking #2 — the actual assertion**
   Return to the event list -> select 1 seat again (same or different
   event) -> note its tier and price (`P2`) -> on the Discount Code screen,
   enter `FIRST20`.
   - **Expected:** inline rejection error, no discount applied — this is
     booking #2, not #1.
   - Continue to Payment: total must equal full price `P2`, **not**
     `P2 * 0.8`.
   - Confirm payment.

3. **Check My Bookings**
   Booking #2's entry must show total = `P2`, confirming no discount slipped
   through after the fact either.

4. **Ask Test Companion to automate it**
   Have it save the recorded flow as a script (language track: nodejs, per
   the pattern in [`TICKET-3-PLAN.md`](TICKET-3-PLAN.md)), with the price
   assertion from step 2 built in so the test fails if the rule breaks.

5. **Run on BrowserStack App Automate**
   Ask Test Companion for the session link, then go to
   app-automate.browserstack.com/dashboard, filter by "My Builds," and copy
   the public link.

## Results

| Field | Value |
|---|---|
| Event / seat used for booking #1 (`P1`) | |
| Event / seat used for booking #2 (`P2`) | |
| Did the app reject `FIRST20` on booking #2? | |
| Payment total shown on booking #2 | |
| Verdict (rule held / rule broken) | |

## Submission checklist

- [ ] Text: "Guest completes booking #1 with no discount code, then attempts
  `FIRST20` on booking #2 in the same session. Code must be rejected and the
  total must stay at full price."
- [ ] Severity: Critical if broken (every guest could get 20% off every
  order by simply skipping the code on their first booking)
- [ ] Call: Fix it / Ship it with a workaround / Block the release
- [ ] BrowserStack public Automation Run link
- [ ] GitHub link: this fork, with the saved test script pushed
