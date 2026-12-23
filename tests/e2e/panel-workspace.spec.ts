import { expect, test } from "@playwright/test";
import { openStory } from "./story";
import { expectNoA11yViolations } from "./axe";

test.describe("PanelWorkspace and SplitPane", () => {
    test("SplitPane horizontal resizes via keyboard and passes axe", async ({ page }) => {
        await openStory(page, "components-splitpane--horizontal");

        const separator = page.getByRole("separator");
        await expect(separator).toBeVisible();
        await separator.focus();
        const initial = Number(await separator.getAttribute("aria-valuenow"));
        await page.keyboard.press("ArrowRight");
        const updated = Number(await separator.getAttribute("aria-valuenow"));
        expect(updated).toBeGreaterThan(initial);

        await expectNoA11yViolations(page, "#storybook-root");
    });

    test("PanelWorkspace switches tabs, toggles presets, opens command palette, and passes axe", async ({
        page,
    }) => {
        await openStory(page, "components-panelworkspace--default");

        await expect(page.getByRole("region", { name: "Workspace" })).toBeVisible();
        await page.getByRole("tab", { name: "Preview" }).click();
        await expect(page.getByText(/Live preview tab content/i)).toBeVisible();

        await page.getByRole("button", { name: "Focus" }).click();
        await expect(page.getByText("Project files")).toHaveCount(0);

        await page.getByRole("button", { name: "Default" }).click();
        await expect(page.getByText("Project files")).toBeVisible();

        await page.getByRole("button", { name: "Commands" }).click();
        await expect(page.getByRole("combobox", { name: "Workspace commands" })).toBeVisible();
        await page.keyboard.press("Escape");

        await expectNoA11yViolations(page, "#storybook-root");
    });
});
