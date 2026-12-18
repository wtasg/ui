import { test } from "./fixtures";

test.describe("Navigation menu", () => {
    test("shows links when a menu trigger is clicked", async ({ navigationMenu }) => {
        await navigationMenu.openMenu("Products");

        await navigationMenu.expectLink("Analytics");
        await navigationMenu.expectLink("Automation");
    });

    test("switches content when hovering another trigger and closes on Escape", async ({
        navigationMenu,
        page,
    }) => {
        await navigationMenu.hoverMenu("Products");
        await navigationMenu.expectLink("Analytics");

        await navigationMenu.hoverMenu("Resources");
        await navigationMenu.expectLink("Documentation");
        await navigationMenu.expectLink("Guides");

        await page.keyboard.press("Escape");
        await navigationMenu.expectClosed();
    });
});
