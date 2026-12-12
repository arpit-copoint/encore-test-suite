# Ticket 6 — Large seat-count booking through payment (Optional)

Source: [BrowserStack AI × Testing Bootcamp 2026 — Team Edition](https://aixtesting-bootcamp.vercel.app/events/team/#ticket-6)

The two docs linked from the ticket:

- [Generate test cases](https://www.browserstack.com/docs/test-companion/app-testing/generate-test-cases)
  — "Generate by exploring the app" flow, used here (no PRD, no script).
- [Prompt guide](https://www.browserstack.com/docs/test-companion/best-practices/prompts)
  — Task / Scope / Constraints prompt structure.

## Given

The app. No PRD, no pre-built script — pure exploratory testing.

## How "explore by app" actually works (from the docs)

Test Companion launches the app on a BrowserStack device, navigates the
screens itself based on the prompt, captures the UI it encounters, and
writes up what happened — there's no scripted assertion to run, so the
prompt itself has to carry all the detail about what to do and what to
check.

Steps before prompting:
1. Confirm **App mode** is on and Encore is the connected app (Select App
   dropdown → Recently Uploaded Apps, it should already be there from Setup).
2. Open the chat `+` menu — no file/PRD attachment needed for this ticket,
   since Ticket 6 is deliberately "no PRD, no script."

## The prompt (Task / Scope / Constraints)

Per the Prompt guide, a vague prompt ("test my app") routes unpredictably
and burns credits re-discovering context Test Companion doesn't have. Use
this instead:

> **Task:** Explore a complete booking end to end, from event selection
> through payment confirmation.
> **Scope:** Pick any available event, select 10 seats (the app's stated
> maximum per booking) across mixed tiers if available, skip the discount
> code step, and proceed straight to payment.
> **Constraints:** At each screen, confirm the selected seat count and
> running total are correct before moving on. On the payment screen,
> verify every one of the 10 seats appears in the review list and the
> subtotal/total match what was selected. Confirm payment and report
> exactly what the confirmation screen shows — the confirmation number,
> every seat listed, and the final price — compared to what was actually
> booked.

This follows the guide's "Explore X and generate test cases, focus on Y"
pattern, but points it at execution/observation rather than test-case
generation, which is what the ticket asks for.

## What to watch for

Based on the app's stated seat/payment rules (max 10 seats, per-seat
per-tier pricing, mocked payment with no external processor):

- Does the seat map actually stop you at 10, or can you over-select?
- Does the payment review list all 10 seats without truncating,
  collapsing rows, or overflowing the layout?
- Does the subtotal/total math hold at 10 seats (not just at 1-2, where
  a rounding or accumulation bug could be invisible)?
- Does confirming payment finalize cleanly, or hang/error at that volume?
- Does the confirmation screen's seat list and final price match exactly
  what was selected, with nothing dropped or duplicated?

## After the run

1. Click **maximize** on the session run once it ends and screenshot the
   **activity feed** — this is the required evidence, there's no
   BrowserStack link or script to push for this ticket.
2. As a team, agree on:
   - **Text**: what's wrong, and why you think it's happening (root cause,
     not just a description of the symptom)
   - **Severity**: Blocker / Critical / Major / Minor
   - **Call**: Fix it / Ship it with a workaround / Block the release

## Submission checklist

- [ ] Text: what's wrong, and why you think it's happening
- [ ] Severity
- [ ] Call
- [ ] Screenshot of the session activity feed (maximized)

## Findings (actual run)

Environment: Samsung Galaxy S23 (Android), `encore-release.apk`,
package `com.hackathonqa.encore`.
BrowserStack session: `7a00c2a5ad9e5e4c42f30ab8f034ebbd754b03f0`.

Ran the prompt above against **City Derby Night** (Sports, Metro Sports
Complex): selected A1-A4 (VIP, $135) + C1-C6 (Standard, $72) = 10 seats,
$972.00.

**Issue 1 — 10-seat cap is not enforced.** After 10 seats were already
selected, tapping an 11th seat (C7) still selected it: the summary
updated to "11 seats selected" / $1044.00, and Continue stayed enabled.
Expected per the screen's own "Select up to 10 seats." note: the 11th
tap should be blocked. On its own this would be **Major / Fix it** — a
real rule violation, but it doesn't crash or block checkout.

**Issue 2 — 10-seat mixed-tier payment never completes.** Proceeding
with exactly 10 seats (within the stated limit), skipping the discount
step, to a Payment screen correctly showing all 10 seats and
Total USD 972.00, then tapping **Pay Now**: the screen stuck on
"Processing payment" with the button disabled for 2+ minutes (three
30s waits plus earlier time), never reaching Confirmation. Backing out
showed the event still at "48 of 48 left" and My Bookings still empty
("You haven't booked anything yet.") — the booking was silently lost,
not just slow. A control 1-seat booking (F8, $72) on the same event
completed normally in well under 30s and reached Confirmation
`BK-VFADZF`, so the failure is specific to the larger/mixed order, not
payment in general — points at something in how the 10-seat payload is
processed/serialized at checkout, not a general outage.

**Combined submission** (the form has one Severity/Call slot for the
ticket, so the worse defect drives the label; issue 1 is flagged
separately below for the team):

- **Text:** Two issues found during a 10+ seat exploratory booking. (1)
  Seat selection accepts an 11th seat past the stated "up to 10 seats"
  cap — summary updates to "11 seats selected"/$1044.00 with Continue
  still enabled. (2) More seriously: a legitimate 10-seat mixed-tier
  booking ($972.00, within the limit) never completes — Pay Now spins
  indefinitely (2+ min, no timeout/error), no confirmation appears, and
  no booking is recorded. A 1-seat control booking on the same event
  completed normally in seconds, so this looks like a bug specific to
  processing larger multi-seat orders at payment time, not a general
  payment failure.
- **Severity:** Blocker (stops the release) — the payment hang means a
  guest cannot complete a valid, in-spec booking at all, with silent
  data loss (no booking created).
- **Call:** Block the release until it's resolved — checkout is the
  PRD's core user journey; a hard failure on any legitimate max-size
  booking isn't shippable even with a workaround.
- **Screenshot:** maximized activity feed from session
  `7a00c2a5ad9e5e4c42f30ab8f034ebbd754b03f0`.

**Flag for the team:** issue 1 (the 10-seat cap not being enforced) is
real but distinct from issue 2, and would independently be
**Major / Fix it** — don't let it get lost under the Blocker label used
for the combined submission.
