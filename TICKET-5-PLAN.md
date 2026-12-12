# Ticket 5 — Accessibility scan (Seat Selection screen)

Source: [BrowserStack AI × Testing Bootcamp 2026 — Team Edition](https://aixtesting-bootcamp.vercel.app/events/team/#ticket-5)

## Given

The app.

## Plan

1. Get to the **Seat Selection** screen in a live session: Guest Entry →
   pick any event → Event Details → Seat Selection.
2. In Test Companion's chat, ask it to **scan the seat selection screen for
   accessibility issues**.
3. Review the results and pick the **most severe** issue reported. Note its
   **WCAG rule/criterion** and the **recommended fix** Test Companion
   suggests.
4. Ask Test Companion: *"Give me the link to this scan."*
5. Open that link, confirm it's public (check in incognito), and copy the
   link — or download the **.csv** export as a fallback.
6. Screenshot the **flagged element** on the seat selection screen itself
   (separate from the scan report — this should visually show the problem,
   e.g. a low-contrast seat, an unlabeled icon, or a too-small touch target).
7. As a team, agree on:
   - **Severity**: Blocker / Critical / Major / Minor
   - **Call**: Fix it / Ship it with a workaround / Block the release

Candidates worth checking first, based on how the PRD (seat map, §4)
describes tier and status conveyed visually: color-only status/tier
differentiation (WCAG 1.4.1), missing accessible names/roles on seat
elements (WCAG 4.1.2), and touch target size on a dense seat grid
(WCAG 2.5.5). Treat these as a starting hypothesis — go with whatever the
scan actually flags as most severe.

## Submission checklist

- [ ] Text: what's wrong, WCAG rule, recommended fix
- [ ] Severity
- [ ] Call
- [ ] BrowserStack link to the scan, or the exported `.csv`
- [ ] Screenshot of the flagged element
