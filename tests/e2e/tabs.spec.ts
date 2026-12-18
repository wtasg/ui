import { expect, test } from "./fixtures";

test.describe("Tabs", () => {
    test("switches panels when selecting a tab", async ({ tabs }) => {
        await tabs.expectPanel("Preview", "Component preview");

        await tabs.select("Code");
        await tabs.expectPanel("Code", "<Button>Save changes</Button>");
        await expect(tabs.panel("Preview")).toBeHidden();

        await tabs.select("Notes");
        await tabs.expectPanel("Notes", "Use tabs to switch between related views");
    });

    test("moves between tabs with arrow keys", async ({ tabs, page }) => {
        await tabs.tab("Preview").focus();
        await page.keyboard.press("ArrowRight");

        await expect(tabs.tab("Code")).toBeFocused();
        await expect(tabs.tab("Code")).toHaveAttribute("aria-selected", "true");
        await tabs.expectPanel("Code", "<Button>Save changes</Button>");
    });
});

test.describe("Tabs / Disabled", () => {
    test.use({ tabsStory: "DisabledTab" });

    test("does not activate a disabled tab", async ({ tabs }) => {
        await expect(tabs.tab("Disabled")).toBeDisabled();
        await tabs.tab("Disabled").click({ force: true });

        await expect(tabs.tab("Active")).toHaveAttribute("aria-selected", "true");
        await tabs.expectPanel("Active", "The disabled tab cannot be selected.");
        await expect(tabs.panel("Disabled")).toBeHidden();
    });
});
