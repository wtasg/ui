import { expect, test } from "@playwright/test";
import { openStory } from "./story";
import { expectNoAccessibilityViolations } from "./axe";

test.describe("AppShell kit", () => {
    test("navigates sidebar, switches workspaces, opens notifications, and passes axe", async ({
        page,
    }) => {
        await openStory(page, "layouts-appshell--default");

        // The story's play function navigates to "billing" on load; click Overview
        // explicitly so the test verifies navigation in both directions deterministically.
        await page.getByRole("button", { name: /^Overview$/i }).click();
        await expect(page.getByRole("heading", { name: "overview" })).toBeVisible();
        await page.getByRole("button", { name: /Billing/i }).click();
        await expect(page.getByRole("heading", { name: "billing" })).toBeVisible();

        await page.getByRole("button", { name: /Switch workspace/i }).click();
        await page.getByRole("button", { name: /Northwind/i }).click();

        await page.getByRole("button", { name: /Notifications/i }).click();
        await expect(page.getByText("Deployment completed")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.getByRole("dialog")).toBeHidden();

        await expectNoAccessibilityViolations(page);
    });
});
