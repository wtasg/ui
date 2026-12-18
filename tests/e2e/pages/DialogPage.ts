import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type DialogStory = "Default" | "Open";

export class DialogPage extends StoryPage<DialogStory> {
    readonly stories: Record<DialogStory, string> = {
        Default: "components-dialog--default",
        Open: "components-dialog--open",
    };

    readonly defaultStory: DialogStory = "Default";

    get dialog() {
        return this.page.getByRole("dialog");
    }

    get trigger() {
        return this.page.getByRole("button", { name: "Open dialog", exact: true });
    }

    async openFromTrigger(): Promise<void> {
        await this.trigger.click();
        await expect(this.dialog).toBeVisible();
    }

    async expectOpen(): Promise<void> {
        await expect(this.dialog).toBeVisible();
    }

    async expectButton(name: string): Promise<void> {
        await expect(this.dialog.getByRole("button", { name, exact: true })).toBeVisible();
    }

    async expectTitle(title: string): Promise<void> {
        await expect(this.dialog.getByRole("heading", { name: title, exact: true })).toBeVisible();
    }

    async expectDescription(description: string): Promise<void> {
        await expect(this.dialog.getByText(description, { exact: true })).toBeVisible();
    }

    async clickButton(name: string): Promise<void> {
        await this.dialog.getByRole("button", { name, exact: true }).click();
    }

    async dismissWithEscape(): Promise<void> {
        await this.page.keyboard.press("Escape");
    }

    async expectClosed(): Promise<void> {
        await expect(this.dialog).toBeHidden();
    }
}
