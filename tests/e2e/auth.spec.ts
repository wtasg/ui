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
        // The story's play function leaves the revoke confirmation dialog open,
        // which hides background headings from the accessibility tree.
        const dialog = page.getByRole("dialog");
        if (await dialog.isVisible()) {
            await page.keyboard.press("Escape");
            await expect(dialog).toBeHidden();
        }
        await expect(page.getByRole("heading", { name: "API keys" })).toBeVisible();
        await expect(page.getByRole("heading", { name: "Team members" })).toBeVisible();
        await expectNoAccessibilityViolations(page);
    });
});
