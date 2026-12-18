import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type AccordionStory = "Single" | "Multiple";

export class AccordionPage extends StoryPage<AccordionStory> {
    readonly stories: Record<AccordionStory, string> = {
        Single: "components-accordion--single",
        Multiple: "components-accordion--multiple",
    };

    readonly defaultStory: AccordionStory = "Single";

    trigger(name: string) {
        return this.page.getByRole("button", { name, exact: true });
    }

    async toggle(name: string): Promise<void> {
        await this.trigger(name).click();
    }

    async expectExpanded(name: string, expanded: boolean, content?: string): Promise<void> {
        await expect(this.trigger(name)).toHaveAttribute("aria-expanded", String(expanded));
        if (content) {
            const text = this.page.getByText(content);
            if (expanded) {
                await expect(text).toBeVisible();
            } else {
                await expect(text).toBeHidden();
            }
        }
    }
}
