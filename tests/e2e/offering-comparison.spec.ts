import { expect, test } from "@playwright/test";
import { openStory } from "./story";

test.describe("OfferingComparison", () => {
    test("applies group-owned minimum heights and stretches every card equally", async ({
        page,
    }) => {
        await page.setViewportSize({ width: 1280, height: 900 });

        for (const [storyId, expectedHeight] of [
            ["features-offering-comparison--short", 500],
            ["features-offering-comparison--two-offerings", 700],
            ["features-offering-comparison--long", 900],
        ] as const) {
            await openStory(page, storyId);

            const region = page.getByRole("region");
            await expect(region).toBeVisible();
            await expect(region).toHaveAttribute("tabindex", "0");

            const layout = await page.evaluate(() => {
                const regionElement = document.querySelector("#storybook-root [role='region']");
                const cards = Array.from(regionElement?.children ?? []);
                return {
                    heights: cards.map((card) => Math.round(card.getBoundingClientRect().height)),
                    internalScroll: cards.some((card) => {
                        const style = getComputedStyle(card);
                        return (
                            ["auto", "scroll"].includes(style.overflowY) ||
                            card.scrollHeight > card.clientHeight + 1
                        );
                    }),
                    pageOverflow:
                        document.documentElement.scrollWidth > document.documentElement.clientWidth,
                };
            });

            expect(layout.heights.length).toBeGreaterThanOrEqual(2);
            for (const height of layout.heights) {
                expect(height).toBe(expectedHeight);
            }
            expect(layout.internalScroll).toBe(false);
            expect(layout.pageOverflow).toBe(false);
        }
    });

    test("grows all cards together when one card gains taller content", async ({ page }) => {
        await page.setViewportSize({ width: 1280, height: 900 });
        await openStory(page, "features-offering-comparison--short");

        const heights = await page.evaluate(() => {
            const region = document.querySelector("#storybook-root [role='region']");
            const cards = Array.from(region?.children ?? []);
            const firstBody = cards[0]?.querySelector<HTMLElement>(".flex-1");
            if (!firstBody) {
                return [];
            }

            const filler = document.createElement("div");
            filler.style.height = "900px";
            firstBody.appendChild(filler);

            return cards.map((card) => Math.round(card.getBoundingClientRect().height));
        });

        expect(heights.length).toBeGreaterThanOrEqual(2);
        expect(new Set(heights).size).toBe(1);
        expect(heights[0]).toBeGreaterThan(900);
    });

    test("scrolls the track horizontally on narrow viewports without scrolling the page", async ({
        page,
    }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await openStory(page, "features-offering-comparison--five-offerings");

        const layout = await page.evaluate(() => {
            const region = document.querySelector("#storybook-root [role='region']");
            if (!region) {
                return null;
            }

            const cards = Array.from(region.children);
            return {
                regionScrollWidth: region.scrollWidth,
                regionClientWidth: region.clientWidth,
                pageScrollWidth: document.documentElement.scrollWidth,
                pageClientWidth: document.documentElement.clientWidth,
                heights: cards.map((card) => Math.round(card.getBoundingClientRect().height)),
            };
        });

        expect(layout).not.toBeNull();
        expect(layout?.regionScrollWidth ?? 0).toBeGreaterThan(layout?.regionClientWidth ?? 0);
        expect(layout?.pageScrollWidth ?? 1).toBeLessThanOrEqual(layout?.pageClientWidth ?? 0);
        expect(layout?.heights).toEqual([500, 500, 500, 500, 500]);
    });

    test("renders the recommended outline and typed action semantics", async ({ page }) => {
        await openStory(page, "features-offering-comparison--two-offerings");

        const recommendedCard = page.locator('[data-recommended="true"]');
        await expect(recommendedCard).toBeVisible();
        await expect(recommendedCard.getByText("Recommended", { exact: true })).toBeAttached();

        const outline = await recommendedCard.evaluate((element) => {
            const style = getComputedStyle(element);
            return {
                style: style.outlineStyle,
                width: style.outlineWidth,
            };
        });
        expect(outline.style).toBe("solid");
        expect(outline.width).toBe("2px");

        const popup = recommendedCard.getByRole("button", { name: "Learn more" });
        await expect(popup).toHaveAttribute("type", "button");
        await expect(popup).toHaveAttribute("aria-haspopup", "dialog");
        await expect(popup.locator("svg")).toHaveAttribute("aria-hidden", "true");

        const accept = recommendedCard.getByRole("button", { name: "Accept plan" });
        await expect(accept).toHaveAttribute("type", "button");

        await openStory(page, "features-offering-comparison--minimal-cards");
        const link = page.getByRole("link", { name: "Read the guide" }).first();
        await expect(link).toHaveAttribute("href", "#offering-comparison-guide");
        await expect(link).not.toHaveAttribute("target");
    });

    test("opens a consumer-owned dialog and updates status from card actions", async ({ page }) => {
        await openStory(page, "features-offering-comparison--two-offerings");

        const status = page.getByRole("status");
        await expect(status).toHaveText("No plan selected yet.");

        const recommendedCard = page.locator('[data-recommended="true"]');
        await recommendedCard.getByRole("button", { name: "Learn more" }).click();

        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();
        await expect(
            dialog.getByRole("heading", { name: "Team plan details", exact: true }),
        ).toBeVisible();

        await dialog.getByRole("button", { name: "Close details", exact: true }).click();
        await expect(dialog).toBeHidden();

        await recommendedCard.getByRole("button", { name: "Accept plan" }).click();
        await expect(status).toHaveText("Team is now the selected plan.");
    });
});
