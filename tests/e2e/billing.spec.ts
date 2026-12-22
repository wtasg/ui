import { expect, test } from "@playwright/test";
import { openStory } from "./story";

test.describe("Billing components", () => {
    test("toggles pricing intervals and selects plans", async ({ page }) => {
        await openStory(page, "billing-pricingplans--default");

        await expect(page.getByRole("radio", { name: "Annual" })).toHaveAttribute(
            "aria-checked",
            "true",
        );
        await expect(page.getByText("$240.00")).toBeVisible();
        await page.getByRole("radio", { name: "Monthly" }).click();
        await expect(page.getByText("$24.00")).toBeVisible();
        await page.getByRole("radio", { name: "Annual" }).click();
        await expect(page.getByText("$240.00")).toBeVisible();
        await expect(page.getByText("Save up to 17%")).toBeVisible();
    });

    test("shows checkout summary totals and async Stripe action errors", async ({ page }) => {
        await openStory(page, "billing-checkoutsummary--default");

        await expect(page.getByRole("listitem").getByText("$72.00")).toBeVisible();
        await expect(page.getByRole("definition").filter({ hasText: "$65.00" })).toBeVisible();

        await openStory(page, "billing-stripeactions--links-and-errors");
        await expect(
            page.getByRole("link", { name: "Continue to secure checkout" }),
        ).toHaveAttribute("href", "https://checkout.stripe.com/c/pay/cs_example");

        await page.getByRole("button", { name: "Continue to secure checkout" }).click();
        await expect(page.getByRole("alert")).toHaveText("Checkout session could not be created.");
    });
});
