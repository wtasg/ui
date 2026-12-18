import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type DropdownMenuStory = "Default" | "SelectionControls";

export class DropdownMenuPage extends StoryPage<DropdownMenuStory> {
    readonly stories: Record<DropdownMenuStory, string> = {
        Default: "components-dropdown-menu--default",
        SelectionControls: "components-dropdown-menu--selection-controls",
    };

    readonly defaultStory: DropdownMenuStory = "Default";

    get menu() {
        return this.page.getByRole("menu");
    }

    trigger(name: string) {
        return this.page.getByRole("button", { name, exact: true });
    }

    menuItem(name: string) {
        return this.menu.getByRole("menuitem", { name });
    }

    async openMenu(triggerName = "Open menu"): Promise<void> {
        await this.trigger(triggerName).click();
        await expect(this.menu).toBeVisible();
    }

    async expectItem(name: string): Promise<void> {
        await expect(this.menuItem(name)).toBeVisible();
    }

    async expectItemDisabled(name: string): Promise<void> {
        await expect(this.menuItem(name)).toHaveAttribute("data-disabled", "");
    }

    async openSubmenu(name: string): Promise<void> {
        await this.menuItem(name).hover();
    }

    async expectChecked(name: string, checked: boolean): Promise<void> {
        await expect(this.menu.getByRole("menuitemcheckbox", { name })).toHaveAttribute(
            "aria-checked",
            String(checked),
        );
    }

    async expectRadioSelected(name: string, selected: boolean): Promise<void> {
        await expect(this.menu.getByRole("menuitemradio", { name })).toHaveAttribute(
            "aria-checked",
            String(selected),
        );
    }

    async dismissWithEscape(): Promise<void> {
        await this.page.keyboard.press("Escape");
        await expect(this.menu).toBeHidden();
    }
}
