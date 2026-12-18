import { expect, type Locator, type Page } from "@playwright/test";

export type StoryName = string;

/**
 * Base class for Storybook-backed browser tests.
 *
 * A subclass owns one component's stories and exposes intent-level actions and
 * assertions. Tests never build Storybook URLs or selectors themselves.
 */
export abstract class StoryPage<Story extends StoryName> {
    protected readonly page: Page;
    protected readonly root: Locator;

    abstract readonly stories: Record<Story, string>;
    abstract readonly defaultStory: Story;

    constructor(page: Page) {
        this.page = page;
        this.root = page.locator("#storybook-root");
    }

    async open(story: Story = this.defaultStory): Promise<this> {
        await this.page.goto(`/iframe.html?id=${this.stories[story]}&viewMode=story`);
        await this.root.waitFor({ state: "attached" });
        return this;
    }

    protected async expectVisible(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
    }
}
