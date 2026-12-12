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
