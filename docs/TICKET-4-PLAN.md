# Ticket 4 — VipBookingPaymentTest: App Bug or Automation Issue?

Plan for the "Required" Ticket 4 task from the Testing Bootcamp mission brief
(events/team, #ticket-4). Track: **nodejs**. This script is built to fail
every time — the job is to run it unmodified, read the RCA, and classify it.

## What's being tested

[`vip-booking-payment.spec.js`](../nodejs/test/specs/vip-booking-payment.spec.js)
(Java equivalent: [`VipBookingPaymentTest.java`](../java/src/test/java/com/encore/smoke/VipBookingPaymentTest.java))
does a full booking of a VIP-tier seat and asserts checkout completes:

Continue as Guest -> open "Neon Skyline" (`event-card-evt-01`) -> select
`seat-A1` (row A is the VIP row for this venue) -> skip discount -> tap
Pay Now -> wait for `payment-processing-indicator` to disappear -> assert
`confirmation-screen` appears, within a 30s bound.

Per [`PRD-NOTES.md`](PRD-NOTES.md#screen-by-screen-flow), Payment "confirming
finalizes the booking" and Booking Confirmation should follow immediately —
there's no step in the spec between a successful payment tap and the
confirmation screen that should take 30s to resolve.

## Setup

- [ ] `cd nodejs && npm install` (already installed in this repo's
  `node_modules`, re-run only if `npm install` hasn't happened on this
  machine).
- [ ] Confirm Test Companion has access to BrowserStack credentials (either
  via its own extension settings, or by filling in the placeholders in
  [`wdio.conf.js`](../nodejs/wdio.conf.js): `YOUR_USERNAME`,
  `YOUR_ACCESS_KEY`, `YOUR_APP_ID`, `YOUR_DEVICE_NAME`,
  `YOUR_PLATFORM_VERSION`).
- [ ] Fork [github.com/pujagani/encore-test-suite](https://github.com/pujagani/encore-test-suite)
  if an Automation Issue fix needs to be pushed (skip if already forked as
  this repo).

## Steps

1. In Test Companion's chat, ask it to run `vip-booking-payment.spec.js` on
   BrowserStack App Automate, on a single device. Tell it explicitly: **don't
   fix or modify the test — just run it and report what happens.**
   (Command-line equivalent, once `wdio.conf.js` has real credentials:
   `npx wdio run wdio.conf.js --spec test/specs/vip-booking-payment.spec.js`.)
2. Open **Failure Analysis** in Test Companion and let the RCA load.
   Screenshot it — this is required evidence regardless of classification.
3. Read the RCA's classification, root cause, and evidence (session
   video/screenshot at the point of failure).
4. Decide using the table below, then confirm against the actual run —
   don't classify from the test code alone.

| Signal in the RCA / session video | Classification |
|---|---|
| Pay Now is tapped, the spinner clears or hangs, but the Confirmation screen never renders (or renders a different screen) even though the app otherwise behaved correctly | **App Bug** |
| The booking actually completes correctly on-device, but the script fails on a stale/wrong locator, a timing race, or a hardcoded test ID (`event-card-evt-01` / `seat-A1`) that no longer matches the running build | **Automation Issue** |

5a. **If App Bug**: don't touch the test. Write the bug report (what's
   wrong, repro steps, expected vs. actual, pointing at the screenshot).

5b. **If Automation Issue**: fix the script, re-run it in Test Companion,
   confirm it passes, then ask Test Companion: *"Give me the link to the
   re-run that now passes."* Push the fix to your fork.

6. As a team, agree on:
   - **Severity**: Blocker / Critical / Major / Minor
   - **Classification**: App Bug / Automation Issue
   - **Call**: Fix it / Ship it with a workaround / Block the release

## Results

| Field | Value |
|---|---|
| Classification |  |
| Root cause (from RCA) |  |
| Severity |  |
| Call |  |

## Submission checklist

- [ ] Text: what's wrong (one sentence)
- [ ] Severity
- [ ] Classification: App Bug or Automation Issue
- [ ] Call
- [ ] RCA screenshot (always)
- [ ] If App Bug: bug report + screenshot
- [ ] If Automation Issue: GitHub link to the fix (on your fork) + BrowserStack
  link to the re-run that passes
