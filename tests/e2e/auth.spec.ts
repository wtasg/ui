import { expect, test } from "@playwright/test";
import { openStory } from "./story";
import { expectNoAccessibilityViolations } from "./axe";

test.describe("Auth and account flows", () => {
    test("SignIn shows accessible validation error and passes axe", async ({ page }) => {
        await openStory(page, "auth-overview--sign-in");
        await page.getByRole("button", { name: "Sign in" }).click();
        await expect(page.getByRole("alert")).toBeVisible();
        await expectNoAccessibilityViolations(page);
    });

    test("Account and onboarding panel passes axe", async ({ page }) => {
        await openStory(page, "auth-overview--account-and-onboarding");
        await expect(page.getByText("API keys")).toBeVisible();
        await expect(page.getByText("Team members")).toBeVisible();
        await expectNoAccessibilityViolations(page);
    });
});
