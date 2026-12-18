import { test } from "./fixtures";

const SHIPPING = "How long does shipping take?";
const RETURNS = "What is your return policy?";
const SHIPPING_CONTENT = "Standard orders arrive within two to four business days.";
const RETURNS_CONTENT = "Returns are accepted within 30 days of delivery in original condition.";

test.describe("Accordion", () => {
    test("expands a section and collapses it again", async ({ accordion }) => {
        await accordion.expectExpanded(SHIPPING, false, SHIPPING_CONTENT);

        await accordion.toggle(SHIPPING);
        await accordion.expectExpanded(SHIPPING, true, SHIPPING_CONTENT);

        await accordion.toggle(SHIPPING);
        await accordion.expectExpanded(SHIPPING, false, SHIPPING_CONTENT);
    });

    test("closes the previous section in single mode", async ({ accordion }) => {
        await accordion.toggle(SHIPPING);
        await accordion.expectExpanded(SHIPPING, true, SHIPPING_CONTENT);

        await accordion.toggle(RETURNS);
        await accordion.expectExpanded(RETURNS, true, RETURNS_CONTENT);
        await accordion.expectExpanded(SHIPPING, false, SHIPPING_CONTENT);
    });
});

test.describe("Accordion / Multiple", () => {
    test.use({ accordionStory: "Multiple" });

    test("keeps sections independent", async ({ accordion }) => {
        const first = "First section";
        const second = "Second section";

        await accordion.expectExpanded(first, true, "This section starts expanded.");
        await accordion.expectExpanded(second, false, "This section starts collapsed.");

        await accordion.toggle(second);
        await accordion.expectExpanded(second, true, "This section starts collapsed.");

        await accordion.toggle(first);
        await accordion.expectExpanded(first, false);
        await accordion.expectExpanded(second, true);
    });
});
