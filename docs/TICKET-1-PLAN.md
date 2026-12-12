# Ticket 1 Plan — Generate Test Cases for the Full Booking Flow

Working plan for [Ticket 1](https://aixtesting-bootcamp.vercel.app/events/team/#ticket-1)
of the BrowserStack AI x Testing Bootcamp. Builds on [PRD.md](../PRD.md) and
[docs/PRD-NOTES.md](PRD-NOTES.md).

## Prerequisites (do once)

| Item | Status check |
|---|---|
| Test Companion extension installed in VS Code | Activity Bar icon present |
| Signed in with BrowserStack | Shows your account in the panel |
| Encore APK connected in App mode | App selected in Test Companion |
| PRD.md available to attach | [PRD.md](../PRD.md) in this repo |

## Steps

1. **Generate cases**
   Open Test Companion's chat, attach `PRD.md`, and ask it to generate test
   cases for the full booking flow (guest entry -> browse -> filter -> event
   details -> seat selection -> discount -> payment -> confirmation -> My
   Bookings).

2. **Review against the PRD**
   Go through the generated list against the PRD's User Flow (sections 1-8)
   and Business Rules. Most AI-generated sets cover the straightforward
   single-booking path well.

3. **Find the missing rule**
   The rule most likely to be skipped is one that needs a sequence of
   bookings in one session, not a single pass through the flow. Candidates,
   in order of likelihood:

   | Candidate rule | Why it's easy to miss |
   |---|---|
   | `FIRST20` is only valid on the guest's first completed booking, and becomes invalid on every booking after that, even if booking #1 never used it | Requires two bookings in sequence to test; a single-flow generator usually stops after one checkout |
   | `WELCOME15` is invalid on booking #1, valid from booking #2 onward, then becomes invalid again after one successful use | Same reason, needs 3 bookings to fully prove (invalid -> valid -> invalid again) |
   | Seat locking: a booked seat disappears from "available" for other guests browsing the same event | Needs two concurrent guest sessions; a single-user flow can't surface this at all |

   Check the actual generated set first. If it already covers one of these,
   move to the next. Add whichever one is genuinely missing as a new test
   case.

4. **Verify manually on the app**
   Run that exact scenario yourself in App Live / an Appium session and note
   whether Encore handles it correctly or not.

5. **Sync and export**
   Sync the test cases to Test Management, then use the export button to
   download the `.csv`.

## Submission checklist

| Field | What to put |
|---|---|
| Text | One sentence on what's wrong (based on what you found in step 4) |
| Severity | Blocker / Critical / Major / Minor, based on impact |
| Call | Fix it / Ship it with workaround / Block the release |
| Attachment | The exported `.csv` file |
