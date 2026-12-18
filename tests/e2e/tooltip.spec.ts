import { test } from "./fixtures";

test.describe("Tooltip", () => {
    test("shows on hover and hides when the pointer leaves", async ({ tooltip }) => {
        await tooltip.hoverTrigger("Hover for details");
        await tooltip.expectTooltip("Saved changes sync automatically.");

        await tooltip.moveAway();
        await tooltip.expectHidden();
    });
});

test.describe("Tooltip / Sides", () => {
    test.use({ tooltipStory: "Sides" });

    test("renders a tooltip for each configured side", async ({ tooltip }) => {
        for (const side of ["top", "right", "bottom", "left"] as const) {
            await tooltip.hoverTrigger(side);
            await tooltip.expectTooltip(`Tooltip on ${side}`);
            await tooltip.moveAway();
            await tooltip.expectHidden();
        }
    });
});
