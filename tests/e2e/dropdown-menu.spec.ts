import { expect, test } from "./fixtures";

test.describe("Dropdown menu", () => {
    test("opens a menu with items and disabled entries", async ({ dropdownMenu }) => {
        await dropdownMenu.openMenu();

        await dropdownMenu.expectItem("Profile");
        await dropdownMenu.expectItem("Billing");
        await dropdownMenu.expectItem("Settings");
        await dropdownMenu.expectItemDisabled("API access");
    });

    test("opens a submenu and shows its items", async ({ dropdownMenu }) => {
        await dropdownMenu.openMenu();
        await dropdownMenu.openSubmenu("Invite users");

        await expect(dropdownMenu.menuItem("Email invite")).toBeVisible();
        await expect(dropdownMenu.menuItem("Copy link")).toBeVisible();
    });

    test("closes on Escape", async ({ dropdownMenu }) => {
        await dropdownMenu.openMenu();
        await dropdownMenu.dismissWithEscape();
    });
});

test.describe("Dropdown menu / Selection controls", () => {
    test.use({ dropdownMenuStory: "SelectionControls" });

    test("exposes checkbox and radio states", async ({ dropdownMenu }) => {
        await dropdownMenu.expectChecked("Show sidebar", true);
        await dropdownMenu.expectChecked("Show status bar", false);
        await dropdownMenu.expectRadioSelected("Comfortable", true);
        await dropdownMenu.expectRadioSelected("Compact", false);
    });
});
