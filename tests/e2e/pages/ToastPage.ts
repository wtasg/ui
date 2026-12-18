import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type ToastStory = "Default" | "Variants" | "WithAction";

export class ToastPage extends StoryPage<ToastStory> {
    readonly stories: Record<ToastStory, string> = {
        Default: "components-toast--default",
        Variants: "components-toast--variants",
        WithAction: "components-toast--with-action",
    };

    readonly defaultStory: ToastStory = "Default";

    get viewport() {
        return this.page.getByRole("region", { name: "Notifications (F8)" });
    }

    toast(title: string) {
        return this.viewport.getByRole("listitem").filter({ hasText: title });
    }

    async expectToast(title: string, description: string): Promise<void> {
        const toast = this.toast(title);
        await expect(toast).toBeVisible();
        await expect(toast).toContainText(description);
        await expect(toast.getByRole("button", { name: "Close" })).toBeVisible();
    }

    async expectAction(label: string): Promise<void> {
        await expect(this.page.getByRole("button", { name: label, exact: true })).toBeVisible();
    }
}
