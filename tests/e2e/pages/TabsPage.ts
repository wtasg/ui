import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type TabsStory = "Default" | "DisabledTab";

export class TabsPage extends StoryPage<TabsStory> {
    readonly stories: Record<TabsStory, string> = {
        Default: "components-tabs--default",
        DisabledTab: "components-tabs--disabled-tab",
    };

    readonly defaultStory: TabsStory = "Default";

    tab(name: string) {
        return this.page.getByRole("tab", { name, exact: true });
    }

    panel(name: string) {
        return this.page.getByRole("tabpanel", { name, exact: true });
    }

    async select(name: string): Promise<void> {
        await this.tab(name).click();
        await expect(this.tab(name)).toHaveAttribute("aria-selected", "true");
    }

    async expectPanel(name: string, text: string): Promise<void> {
        const panel = this.panel(name);
        await expect(panel).toBeVisible();
        await expect(panel).toContainText(text);
    }
}
