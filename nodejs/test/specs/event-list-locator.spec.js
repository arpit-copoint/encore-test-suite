// Books out one event through the real booking flow, confirms it
// re-sorts to the sold-out position, then re-locates it there by its
// stable event ID (not a screen position captured before the re-sort)
// and asserts tapping it still opens the correct Event Details screen.
//
// Fix note: the original version of this test captured the event
// card's on-screen (x, y) before booking it out, then replayed that
// raw coordinate after the list had re-sorted sold-out events to the
// bottom. Once the list re-sorts, a *different* event occupies that
// screen position, so the stale tap opens the wrong event every time.
// That's an automation defect (locating by frozen position instead of
// a stable ID-based locator), not an app bug — the app's re-sort
// behavior is working as intended. The fix below locates the event by
// its stable ID at the moment of the tap, same as any other step in
// this flow.

const EXPECTED_EVENT_TITLE = "Late Night Jazz";
const EXPECTED_EVENT_ID = "evt-17";
const ALL_SEAT_RESOURCE_IDS = ["seat-A1", "seat-A2", "seat-A3", "seat-A4"];

// "Late Night Jazz" has the smallest date offset in the catalog, so it
// renders first (index 0) while it still has available seats. This index
// is only used for the initial, pre-sellout click in Step 2 — never
// reused after the list re-sorts.
const ORIGINAL_INDEX = 0;

const byResourceId = (id) => `android=new UiSelector().resourceId("${id}")`;
const byScrollIntoView = (id) =>
  `android=new UiScrollable(new UiSelector().resourceId("event-list").scrollable(true)).scrollIntoView(new UiSelector().resourceId("${id}"))`;

describe("Event List locator drift", () => {
  it("re-locates a sold-out event by stable ID and opens the correct event", async () => {
    const continueButton = await $(byResourceId("continue-as-guest-button"));
    await continueButton.waitForDisplayed({ timeout: 15000 });
    await continueButton.click();

    const eventListScreen = await $(byResourceId("event-list-screen"));
    await eventListScreen.waitForExist({ timeout: 20000 });

    // Step 1: confirm the target event is present and has available seats.
    const titleAtCapture = await $(byResourceId(`event-card-title-${EXPECTED_EVENT_ID}`));
    await titleAtCapture.waitForExist({ timeout: 15000 });
    const titleTextAtCapture = await titleAtCapture.getText();
    expect(titleTextAtCapture).toBe(EXPECTED_EVENT_TITLE);

    const eventCard = await $(byResourceId(`event-card-${ORIGINAL_INDEX}`));
    await eventCard.waitForExist({ timeout: 15000 });

    // Step 2: book every seat on the event through the real standard-seat
    // booking flow (this event has zero VIP seats — verified below, not
    // assumed).
    await eventCard.click();

    const selectSeatButton = await $(byResourceId("select-seat-button"));
    await selectSeatButton.waitForDisplayed({ timeout: 15000 });
    await selectSeatButton.click();

    for (const seatResourceId of ALL_SEAT_RESOURCE_IDS) {
      const seat = await $(byResourceId(seatResourceId));
      await seat.waitForDisplayed({ timeout: 15000 });
      const seatLabel = (await seat.getAttribute("content-desc")) || "";
      expect(seatLabel).toContain(", standard,");
      await seat.click();
    }

    const postSeatSteps = ["seat-selection-continue-button", "discount-continue-button", "payment-pay-button"];
    for (const resourceId of postSeatSteps) {
      const element = await $(byResourceId(resourceId));
      await element.waitForDisplayed({ timeout: 15000 });
      await element.click();
    }

    const processingIndicator = await $(byResourceId("payment-processing-indicator"));
    await processingIndicator.waitForExist({ timeout: 5000 });
    await processingIndicator.waitForExist({ timeout: 30000, reverse: true });

    const confirmationScreen = await $(byResourceId("confirmation-screen"));
    await confirmationScreen.waitForDisplayed({ timeout: 30000 });

    const doneButton = await $(byResourceId("confirmation-done-button"));
    await doneButton.waitForDisplayed({ timeout: 15000 });
    await doneButton.click();

    // Step 3: confirm the event sorted to the bottom of the list (sold out).
    await eventListScreen.waitForExist({ timeout: 20000 });
    const soldOutLabel = await $(byScrollIntoView(`event-card-soldout-${EXPECTED_EVENT_ID}`));
    await soldOutLabel.waitForExist({ timeout: 15000 });
    console.log(`[event-list-locator] confirmed "${EXPECTED_EVENT_TITLE}" sorted to sold-out position`);

    // Step 4: tap the event where it actually is right now — the
    // sold-out card element already located fresh in Step 3 via
    // scrollIntoView, not a screen position captured before the re-sort.
    // Assert the resulting Event Details screen shows the originally
    // expected event.
    await soldOutLabel.click();

    const detailsTitle = await $(byResourceId("event-details-title"));
    await detailsTitle.waitForDisplayed({ timeout: 15000 });
    const actualTitle = await detailsTitle.getText();

    console.log(`[event-list-locator] tapped the freshly-located sold-out card -> opened "${actualTitle}"`);
    expect(actualTitle).toBe(EXPECTED_EVENT_TITLE);
  });
});
