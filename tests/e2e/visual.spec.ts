import { expect, test } from "@playwright/test";
import { openStory } from "./story";

test.use({ viewport: { width: 1280, height: 900 } });

interface VisualSnapshot {
    id: string;
    snapshot: string;
}

const SNAPSHOTS: VisualSnapshot[] = [
    { id: "primitives-button--primary", snapshot: "button-primary" },
    { id: "primitives-card--variants", snapshot: "card-variants" },
    { id: "components-dialog--open", snapshot: "dialog-open" },
    { id: "components-tabs--default", snapshot: "tabs-default" },
    { id: "forms-contact-form--default", snapshot: "contact-form-default" },
    { id: "layouts-marketing-sections--hero", snapshot: "marketing-hero" },
    { id: "layouts-page-chrome--navbar-default", snapshot: "navbar-default" },
    { id: "theming-themeprovider--dark-mode", snapshot: "theme-dark" },
];

for (const { id, snapshot } of SNAPSHOTS) {
    test(`matches visual snapshot: ${snapshot}`, async ({ page }) => {
        await openStory(page, id);
        await page.evaluate(async () => {
            await document.fonts.ready;
        });

        await expect(page).toHaveScreenshot(`${snapshot}.png`, {
            animations: "disabled",
            caret: "hide",
            maxDiffPixelRatio: 0.01,
        });
    });
}
