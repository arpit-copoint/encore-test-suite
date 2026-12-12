# Ticket 3 — Cross-Device Date Display Check

Plan for the "Required" Ticket 3 task from the Testing Bootcamp mission brief
(events/team, #ticket-3). Track: **nodejs**.

## What's being tested

[`nodejs/test/specs/event-date-display.spec.js`](../nodejs/test/specs/event-date-display.spec.js)
(Java equivalent: [`EventDateDisplayTest.java`](../java/src/test/java/com/encore/smoke/EventDateDisplayTest.java))
opens the app as a guest, scrolls to the fixed event "Neon Skyline" (`evt-01`),
opens its Event Details screen, and captures whatever text renders in the
`event-details-date` field. It asserts only that the field is non-empty — it
does not check the value against an expected date. The actual test is
comparing that captured text across devices.

This matters because of a note in [`PRD-NOTES.md`](PRD-NOTES.md#data):
event dates are generated relative to "today" at build/run time, not
hardcoded. Relative-date logic is a common source of device-specific bugs —
timezone handling, locale-based formatting, or OS date API differences
between an older and newer Android build can all render the same event with
a different date or time string.

## Setup

- [ ] Confirm Test Companion has access to BrowserStack credentials (either
  via its own extension settings, or by filling in the placeholders in
  [`wdio.conf.js`](../nodejs/wdio.conf.js): `YOUR_USERNAME`, `YOUR_ACCESS_KEY`,
  `YOUR_APP_ID`, `YOUR_DEVICE_NAME`, `YOUR_PLATFORM_VERSION`).

## Steps

1. In Test Companion chat, ask it to run
   `test/specs/event-date-display.spec.js` on BrowserStack App Automate.
2. Run it once per device, 4 runs total:
   - An older Android phone (Android 11)
   - A recent Android phone (Android 14+)
   - A tablet
   - A phone from a third manufacturer, different from the other two phones
   - (Exact models don't matter — OS version and device type do.)
3. After each run, record the logged rendered date/time string for
   "Neon Skyline."
4. Compare the 4 strings for differences in: date value, time zone offset,
   12-hour vs 24-hour format, or an off-by-one-day date.
5. Write up what's wrong and why it's likely happening (for example, a
   timezone conversion bug or a locale-dependent date formatter).
6. Ask Test Companion for the links to each device session, then go to
   app-automate.browserstack.com/dashboard, filter by "My Builds," and copy
   the public link for each of the 4 runs.
7. Screenshot the Event Details screen on any device where the text differs.

## Results

| Device | OS version | Rendered date/time text | BrowserStack link |
|---|---|---|---|
| Android 11 phone |  |  |  |
| Android 14+ phone |  |  |  |
| Tablet |  |  |  |
| Phone (3rd manufacturer) |  |  |  |

## Submission checklist

- [ ] Write-up: what's wrong and why
- [ ] Severity: Blocker / Critical / Major / Minor
- [ ] Call: Fix it / Ship it with a workaround / Block the release
- [ ] 4 BrowserStack public session links
- [ ] Screenshot of the differing screen
