import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type TooltipStory = "Default" | "Sides";

export class TooltipPage extends StoryPage<TooltipStory> {
    readonly stories: Record<TooltipStory, string> = {
        Default: "components-tooltip--default",
        Sides: "components-tooltip--sides",
    };

    readonly defaultStory: TooltipStory = "Default";

    trigger(name: string) {
        return this.page.getByRole("button", { name, exact: true });
    }

    get tooltip() {
        return this.page.getByRole("tooltip");
    }

    async hoverTrigger(name: string): Promise<void> {
        await this.trigger(name).hover();
    }

    async expectTooltip(text: string): Promise<void> {
        await expect(this.tooltip).toBeVisible();
        await expect(this.tooltip).toHaveText(text);
    }

    async moveAway(): Promise<void> {
        await this.page.mouse.move(10, 10, { steps: 5 });
    }

    async expectHidden(): Promise<void> {
        await expect(this.tooltip).toBeHidden();
    }
}
