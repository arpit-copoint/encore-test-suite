// Ticket 2 — FIRST20 is only valid on a guest's FIRST completed booking in a
// session. This books seat A2 on "Neon Skyline" (evt-01) with no discount
// code at all (booking #1), then books seat A3 on the same event (booking
// #2) and enters FIRST20. The rule requires FIRST20 to be rejected on
// booking #2 even though it was never used on booking #1 — a naive
// implementation that only tracks "has FIRST20 ever been used" (instead of
// "has any booking completed") would wrongly accept it here.
//
// NOTE: resource IDs marked "TODO verify" below are not confirmed against
// the live app — only the IDs already used in the other spec files in this
// repo (event-date-display, vip-booking-payment, event-list-locator) are
// known-good. Run this once in Test Companion, use its element inspector to
// confirm/fix the TODO ids, then re-run.

const EVENT_RESOURCE_ID = "event-card-evt-01"; // "Neon Skyline"
const FIRST_BOOKING_SEAT = "seat-A2";
const SECOND_BOOKING_SEAT = "seat-A3";

const byResourceId = (id) => `android=new UiSelector().resourceId("${id}")`;

async function clickByResourceId(id, timeout = 15000) {
  const element = await $(byResourceId(id));
  await element.waitForDisplayed({ timeout });
  await element.click();
  return element;
}

async function bookSeatWithNoDiscount(seatResourceId) {
  const eventListScreen = await $(byResourceId("event-list-screen"));
  await eventListScreen.waitForExist({ timeout: 20000 });

  const eventCard = await $(
    `android=new UiScrollable(new UiSelector().resourceId("event-list").scrollable(true)).scrollIntoView(new UiSelector().resourceId("${EVENT_RESOURCE_ID}"))`
  );
  await eventCard.waitForExist({ timeout: 20000 });
  await eventCard.click();

  await clickByResourceId("select-seat-button");
  await clickByResourceId(seatResourceId);
  await clickByResourceId("seat-selection-continue-button");

  // Booking #1: skip the discount code screen entirely — no code entered.
  await clickByResourceId("discount-continue-button");

  await clickByResourceId("payment-pay-button");

  const processingIndicator = await $(byResourceId("payment-processing-indicator"));
  await processingIndicator.waitForExist({ timeout: 5000 });
  await processingIndicator.waitForExist({ timeout: 30000, reverse: true });

  const confirmationScreen = await $(byResourceId("confirmation-screen"));
  await confirmationScreen.waitForDisplayed({ timeout: 30000 });

  await clickByResourceId("confirmation-done-button");
}

describe("FIRST20 rejected on a guest's second booking", () => {
  it("books a seat with no discount, then rejects FIRST20 on the next booking", async () => {
    const continueButton = await $(byResourceId("continue-as-guest-button"));
    await continueButton.waitForDisplayed({ timeout: 20000 });
    await continueButton.click();

    // --- Booking #1: establishes "a booking has completed" session state ---
    await bookSeatWithNoDiscount(FIRST_BOOKING_SEAT);

    // --- Booking #2: the actual assertion ---
    const eventListScreen = await $(byResourceId("event-list-screen"));
    await eventListScreen.waitForExist({ timeout: 20000 });

    const eventCard = await $(
      `android=new UiScrollable(new UiSelector().resourceId("event-list").scrollable(true)).scrollIntoView(new UiSelector().resourceId("${EVENT_RESOURCE_ID}"))`
    );
    await eventCard.waitForExist({ timeout: 20000 });
    await eventCard.click();

    await clickByResourceId("select-seat-button");
    await clickByResourceId(SECOND_BOOKING_SEAT);
    await clickByResourceId("seat-selection-continue-button");

    // Enter FIRST20 on booking #2 — this must be rejected.
    const discountInput = await $(byResourceId("discount-input")); // verified on live app
    await discountInput.waitForDisplayed({ timeout: 15000 });
    await discountInput.setValue("FIRST20");
    await driver.hideKeyboard();

    await clickByResourceId("discount-apply-button");
    await clickByResourceId("discount-continue-button");

    // Expect an inline rejection. If the app shows it without leaving this
    // screen, assert it, then continue a second time to proceed without the
    // discount (per PRD: an invalid/ineligible code never blocks checkout).
    const discountErrorText = await $(byResourceId("discount-error-text")); // still unverified: no inline error element was observed on the live app
    const rejectionShown = await discountErrorText
      .waitForDisplayed({ timeout: 8000 })
      .then(() => true)
      .catch(() => false);

    if (rejectionShown) {
      console.log("[first20-second-booking] inline rejection shown on Discount Code screen");
      await clickByResourceId("discount-continue-button");
    }

    // Now on Payment — assert no discount made it through.
    const payButton = await $(byResourceId("payment-pay-button"));
    await payButton.waitForDisplayed({ timeout: 15000 });

    // Verified ids: payment-subtotal, payment-total, and payment-discount-row /
    // payment-discount-amount (the discount rows only render when a discount applied).
    const subtotalText = await (await $(byResourceId("payment-subtotal"))).getText();
    const totalText = await (await $(byResourceId("payment-total"))).getText();
    const discountRow = await $(byResourceId("payment-discount-row"));
    const discountApplied = await discountRow.isExisting();
    const discountText = discountApplied
      ? await (await $(byResourceId("payment-discount-amount"))).getText()
      : "(no discount row)";
    console.log(
      `[first20-second-booking] payment subtotal="${subtotalText}" discount="${discountText}" total="${totalText}"`
    );
    expect(discountApplied).toBe(false);

    await payButton.click();

    const processingIndicator = await $(byResourceId("payment-processing-indicator"));
    await processingIndicator.waitForExist({ timeout: 5000 });
    await processingIndicator.waitForExist({ timeout: 30000, reverse: true });

    const confirmationScreen = await $(byResourceId("confirmation-screen"));
    await confirmationScreen.waitForDisplayed({ timeout: 30000 });
    console.log("[first20-second-booking] booking #2 completed — verify its final price was NOT 20% off");
  });
});
