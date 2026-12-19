import type { Page } from "@playwright/test";

/**
 * Opens a Storybook story in the preview iframe and waits until its content
 * has rendered. Most stories render inside `#storybook-root`, while
 * portal-only stories (such as an open Dialog) render into the document body.
 */
export async function openStory(page: Page, storyId: string): Promise<void> {
    await page.goto(`/iframe.html?id=${storyId}&viewMode=story`);
    await page.locator("#storybook-root").waitFor({ state: "attached" });
    await page.waitForFunction(() => {
        const root = document.querySelector("#storybook-root");
        if (!root) {
            return false;
        }

        if (root.childElementCount > 0) {
            return true;
        }

        return Boolean(
            document.querySelector(
                '[data-radix-popper-content-wrapper], [role="dialog"], [role="menu"], [role="listbox"], [role="tooltip"]',
            ),
        );
    });
    await page.waitForLoadState("networkidle");
}
