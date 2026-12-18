import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type NavigationMenuStory = "Default";

export class NavigationMenuPage extends StoryPage<NavigationMenuStory> {
    readonly stories: Record<NavigationMenuStory, string> = {
        Default: "components-navigation-menu--default",
    };

    readonly defaultStory: NavigationMenuStory = "Default";

    trigger(name: string) {
        return this.page.getByRole("button", { name, exact: true });
    }

    link(name: string) {
        return this.page.getByRole("link", { name });
    }

    async openMenu(name: string): Promise<void> {
        await this.trigger(name).click();
    }

    async hoverMenu(name: string): Promise<void> {
        await this.trigger(name).hover();
    }

    async expectLink(name: string): Promise<void> {
        await expect(this.link(name)).toBeVisible();
    }

    async expectClosed(): Promise<void> {
        await expect(this.link("Analytics")).toBeHidden();
        await expect(this.link("Documentation")).toBeHidden();
    }
}
