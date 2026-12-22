import { expect, test } from "@playwright/test";
import { openStory } from "./story";

test.describe("PanelFrame", () => {
    test("collapses to topbar height when minimized, restores, maximizes with Escape, and closes", async ({
        page,
    }) => {
        await openStory(page, "components-panelframe--default");

        const frame = page.locator("[data-panel-mode]").first();
        const header = page.locator("[data-panel-header]").first();
        const expandedBox = await frame.boundingBox();
        const headerBox = await header.boundingBox();
        expect(expandedBox).not.toBeNull();
        expect(headerBox).not.toBeNull();
        expect((expandedBox?.height ?? 0) > (headerBox?.height ?? 0) + 10).toBe(true);

        // Minimize collapses height to header bar
        await page.getByRole("button", { name: "Minimize panel" }).click();
        await expect(frame).toHaveAttribute("data-panel-minimized", "true");
        const minimizedBox = await frame.boundingBox();
        expect(minimizedBox).not.toBeNull();
        expect(Math.abs((minimizedBox?.height ?? 0) - (headerBox?.height ?? 0))).toBeLessThan(6);

        // Restore expands back
        await page.getByRole("button", { name: "Restore panel" }).click();
        await expect(frame).not.toHaveAttribute("data-panel-minimized", "true");

        // Maximize & exit with Escape
        await page.getByRole("button", { name: "Maximize panel" }).click();
        await expect(page.locator("[data-panel-mode='maximized']")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(page.locator("[data-panel-mode='normal']")).toBeVisible();

        // Close hides the panel
        await page.getByRole("button", { name: "Close panel" }).click();
        await expect(page.locator("[data-panel-mode]")).toHaveCount(0);
    });

    test("shows destructive Toast notification when async panel callback fails", async ({
        page,
    }) => {
        await openStory(page, "components-panelframe--with-callbacks-and-error-toast");

        // The story's play function clicks "Minimize panel" automatically; if not
        // yet minimized, trigger it manually so the test is resilient either way.
        const minimizeBtn = page.getByRole("button", { name: "Minimize panel" });
        if (await minimizeBtn.isVisible().catch(() => false)) {
            await minimizeBtn.click();
        }
        await expect(page.getByText("Failed to save panel state", { exact: true })).toBeVisible();
        await expect(
            page.getByText("Server returned 503 while saving minimized state.", { exact: true }),
        ).toBeVisible();
    });

    test("supports opt-in keyboard resizing via separator controls", async ({ page }) => {
        await openStory(page, "components-panelframe--resizable");

        const frame = page.locator("[data-panel-mode='normal']").first();
        await expect(frame).toBeVisible();

        const widthSep = page.getByRole("separator", {
            name: "Resize Resizable Inspector width",
        });
        await expect(widthSep).toBeVisible();

        const initialBox = await frame.boundingBox();
        expect(initialBox).not.toBeNull();

        await widthSep.focus();
        await page.keyboard.press("Shift+ArrowRight");

        const resizedBox = await frame.boundingBox();
        expect(resizedBox).not.toBeNull();
        expect((resizedBox?.width ?? 0) > (initialBox?.width ?? 0)).toBe(true);
    });
});

test.describe("PanelDock", () => {
    test("groups 2+ minimized and closed panels into drawers inside the floating footer dock", async ({
        page,
    }) => {
        await openStory(page, "components-paneldock--grouped-drawers");

        const tray = page.getByRole("region", { name: "Minimized and closed panels" });
        await expect(tray).toBeVisible();

        const minDrawerBtn = tray.getByRole("button", { name: "Minimized panels (2)" });
        const closedDrawerBtn = tray.getByRole("button", { name: "Closed panels (2)" });
        await expect(minDrawerBtn).toBeVisible();
        await expect(closedDrawerBtn).toBeVisible();

        // Open minimized drawer and restore one panel -> remaining item returns inline
        await minDrawerBtn.click();
        const minDrawer = page.locator("[data-panel-dock-drawer='minimized']");
        await expect(minDrawer).toBeVisible();
        await minDrawer.getByRole("button", { name: "Restore Metrics" }).click();
        await expect(tray.getByRole("button", { name: "Restore Logs" })).toBeVisible();

        // Open closed drawer and restore one panel -> remaining item returns inline
        await closedDrawerBtn.click();
        const closedDrawer = page.locator("[data-panel-dock-drawer='closed']");
        await expect(closedDrawer).toBeVisible();
        await closedDrawer.getByRole("button", { name: "Restore Alerts" }).click();
        await expect(tray.getByRole("button", { name: "Restore Billing" })).toBeVisible();
    });
});
