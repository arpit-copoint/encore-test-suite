# PRD Notes — Encore (Event Ticket Booking)

Working notes on [`PRD.md`](../PRD.md), organized for test planning. This is
not a replacement for the PRD — it restates the rules in testable terms and
flags the parts most likely to trip up an implementation or a test script.

See [TICKET-1-PLAN.md](TICKET-1-PLAN.md) for the plan built on these notes.

## App shape

- No accounts. One entry action ("Continue as Guest") drops the guest
  straight into the event catalog.
- All bookings are session-scoped. Nothing persists once the session ends —
  there is no backend, all data ships with the app.
- Single-event bookings only: one booking = one event, up to 10 seats.

## Screen-by-screen flow

| # | Screen | Key checks |
|---|--------|------------|
| 1 | Guest Entry | Single CTA, no form fields |
| 2 | Event List | Category chips ("All" + each type present); sold-out events shown but not selectable; each row shows title, category, venue, date/time, starting price |
| 3 | Event Details | Full description, venue, date/time, Standard vs VIP seat counts + remaining |
| 4 | Seat Selection | Seat map by row; seat state = available / booked / selected; max 10 seats per booking |
| 5 | Discount Code | Optional; invalid code → inline error, does **not** block checkout |
| 6 | Payment | Shows every selected seat + subtotal/discount/total; mocked, no card fields, no external call; confirming finalizes the booking |
| 7 | Booking Confirmation | Confirmation number, event, seats, final price paid |
| 8 | My Bookings | Session history, most recent first, same fields as confirmation |

## Business rules worth testing deliberately

- **Seat locking**: once a seat is booked, it must disappear from "available"
  for every other guest browsing that same event — this is the only
  concurrency-sensitive rule in the spec.
- **Tier pricing**: VIP > Standard for the same event. Always a per-event
  comparison, not a global one (different events can price differently).
- **Booking only finalizes on payment**: seats selected but not paid for
  should not be held indefinitely and should not appear as "booked" to other
  guests.
- **One seat map per venue**: shared across all events at that venue. Seat
  layout is constant; availability and price are what vary per event.

### Discount codes — the trickiest rule in the PRD

Codes are free text, case-insensitive, matched against a small fixed set.
Each code is a flat percentage off a seat's *base price*, applied **per
seat**, so a single multi-seat booking can have some seats discounted and
others not.

| Code | Discount | Applies to | Eligibility |
|------|----------|------------|-------------|
| `SAVE10` | 10% | Standard-tier seats only (VIP seats in the same booking are untouched) | Any booking |
| `FIRST20` | 20% | Any tier | Only the guest's **first completed booking** in the session — invalid on every booking after that, win or lose (even if it was never successfully used on booking #1) |
| `WELCOME15` | 15% | Any tier | Invalid on booking #1; valid from booking #2 onward; **becomes invalid again** the first time it's used successfully (effectively a one-time code, usable only once per session and never on the first booking) |

Edge cases this table implies and that tests should cover explicitly:
- `SAVE10` applied to a booking with both tiers → only Standard seats get the
  discount; VIP seats in the same order pay full price.
- `FIRST20` entered on booking #2+ → rejected, regardless of whether booking
  #1 ever completed with a discount applied.
- `WELCOME15` entered on booking #1 → rejected.
- `WELCOME15` used successfully once, then entered again later in the same
  session → rejected the second time.
- Entering an invalid/unrecognized code → inline error, checkout still
  proceeds without a discount if the guest continues.
- Code matching is case-insensitive (`save10`, `Save10`, `SAVE10` all match).

## Explicitly out of scope (don't test for these, and flag if seen)

- Account creation / login / persisted identity across sessions.
- Real payment processing or stored payment methods.
- Editing or cancelling a booking after it's made.
- Free-text search (only category filtering exists).
- Multi-event bookings.

## Data

- Bundled with the app, no backend, no network dependency.
- 30 events, 5 categories (Music, Theater, Comedy, Classical, Sports), ~12
  recurring venues.
- Event dates are generated relative to "today" at build/run time, not
  hardcoded — so test assertions on dates should be relative (e.g. "within
  the next N months"), never pinned to a specific calendar date.
