import { expect, test } from "@playwright/test";
import { openStory } from "./story";
import { expectNoA11yViolations } from "./axe";

test.describe("DataGrid", () => {
    test("filters, selects rows, switches density, and passes axe", async ({ page }) => {
        await openStory(page, "primitives-datagrid--default");

        await expect(page.getByRole("region", { name: "Data grid" })).toBeVisible();
        await page.getByLabel("Filter by Plan").selectOption("Enterprise");
        await expect(page.getByText("Acme Corp")).toBeVisible();
        await expect(page.getByText("Globex")).toHaveCount(0);

        await page.getByRole("button", { name: /Clear filters/i }).click();
        await expect(page.getByText("Globex")).toBeVisible();

        await page.getByRole("checkbox", { name: "Select row acc-1" }).click();
        await expect(page.getByRole("region", { name: "Bulk actions" })).toBeVisible();

        await page.getByRole("button", { name: "compact" }).click();
        await expect(page.locator("[data-data-grid]")).toHaveAttribute("data-density", "compact");

        await expectNoA11yViolations(page, "#storybook-root");
    });
});
