import { expect, test } from "@playwright/test";
import { openStory } from "./story";
import { expectNoA11yViolations } from "./axe";

test.describe("AppShell kit", () => {
    test("navigates sidebar, switches workspaces, opens notifications, and passes axe", async ({
        page,
    }) => {
        await openStory(page, "layouts-appshell--default");

        await expect(page.getByRole("heading", { name: "overview" })).toBeVisible();
        await page.getByRole("button", { name: /Billing/i }).click();
        await expect(page.getByRole("heading", { name: "billing" })).toBeVisible();

        await page.getByRole("button", { name: "Switch workspace" }).click();
        await page.getByRole("button", { name: /Northwind/i }).click();

        await page.getByRole("button", { name: /Notifications/i }).click();
        await expect(page.getByText("Deployment completed")).toBeVisible();
        await page.keyboard.press("Escape");

        await expectNoA11yViolations(page, "#storybook-root");
    });
});
