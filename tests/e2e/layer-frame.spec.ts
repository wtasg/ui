import { expect, test } from "@playwright/test";
import { openStory } from "./story";

test.describe("LayerFrame", () => {
    test("renders centered top bar controls and cycles layers via z-index", async ({ page }) => {
        await openStory(page, "components-layerframe--default");

        const header = page.locator("[data-layer-header]").first();
        const toolbar = header.getByRole("toolbar");
        const headerBox = await header.boundingBox();
        const toolbarBox = await toolbar.boundingBox();
        expect(headerBox).not.toBeNull();
        expect(toolbarBox).not.toBeNull();

        // Toolbar should be centered within the component header bar
        const headerCenter = (headerBox?.x ?? 0) + (headerBox?.width ?? 0) / 2;
        const toolbarCenter = (toolbarBox?.x ?? 0) + (toolbarBox?.width ?? 0) / 2;
        expect(Math.abs(headerCenter - toolbarCenter)).toBeLessThan(20);

        const overview = page.locator('[data-layer-id="overview"]');
        const details = page.locator('[data-layer-id="details"]');
        const metrics = page.locator('[data-layer-id="metrics"]');

        await expect(overview).toHaveAttribute("data-layer-active", "true");

        // Cycle forward
        await page.getByRole("button", { name: "Next layer" }).click();
        await expect(details).toHaveAttribute("data-layer-active", "true");
        const detailsZ = Number(await details.getAttribute("data-layer-z-index"));
        const overviewZ = Number(await overview.getAttribute("data-layer-z-index"));
        expect(detailsZ).toBeGreaterThan(overviewZ);

        // Open drawer and jump directly to Metrics
        await page.getByRole("button", { name: "Toggle layer drawer" }).click();
        const drawer = page.locator("[data-layer-drawer]");
        await expect(drawer).toBeVisible();
        await drawer.getByRole("button", { name: /Metrics/i }).click();
        await expect(metrics).toHaveAttribute("data-layer-active", "true");

        // Wrap around to Overview
        await page.getByRole("button", { name: "Next layer" }).click();
        await expect(overview).toHaveAttribute("data-layer-active", "true");
    });

    test("works seamlessly inside PanelFrame with a unified top bar", async ({ page }) => {
        await openStory(page, "components-layerframe--with-panel");

        await expect(page.locator("[data-panel-header]")).toHaveCount(1);
        await expect(page.locator("[data-layer-header]")).toHaveCount(0);

        const inspector = page.locator('[data-layer-id="inspector"]');
        await page.getByRole("button", { name: "Next layer" }).click();
        await expect(inspector).toHaveAttribute("data-layer-active", "true");

        // Minimize and restore preserves active layer
        await page.getByRole("button", { name: "Minimize panel" }).click();
        await page.getByRole("button", { name: "Restore panel" }).click();
        await expect(inspector).toHaveAttribute("data-layer-active", "true");

        // Maximize, open drawer, first Escape closes drawer, second exits maximize
        await page.getByRole("button", { name: "Maximize panel" }).click();
        await expect(page.locator("[data-panel-mode='maximized']")).toBeVisible();

        await page.getByRole("button", { name: "Toggle layer drawer" }).click();
        const drawer = page.locator("[data-layer-drawer]");
        await expect(drawer).toBeVisible();

        await page.keyboard.press("Escape");
        await expect(drawer).toBeHidden();
        await expect(page.locator("[data-panel-mode='maximized']")).toBeVisible();

        await page.keyboard.press("Escape");
        await expect(page.locator("[data-panel-mode='normal']")).toBeVisible();
    });
});
