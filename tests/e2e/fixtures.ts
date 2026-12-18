import { test as base } from "@playwright/test";
import { AccordionPage, type AccordionStory } from "./pages/AccordionPage";
import { ContactFormPage, type ContactFormStory } from "./pages/ContactFormPage";
import { DialogPage, type DialogStory } from "./pages/DialogPage";
import { DropdownMenuPage, type DropdownMenuStory } from "./pages/DropdownMenuPage";
import { NavigationMenuPage, type NavigationMenuStory } from "./pages/NavigationMenuPage";
import { TabsPage, type TabsStory } from "./pages/TabsPage";
import { ToastPage, type ToastStory } from "./pages/ToastPage";
import { TooltipPage, type TooltipStory } from "./pages/TooltipPage";

interface ComponentFixtures {
    accordion: AccordionPage;
    contactForm: ContactFormPage;
    dialog: DialogPage;
    dropdownMenu: DropdownMenuPage;
    navigationMenu: NavigationMenuPage;
    tabs: TabsPage;
    toast: ToastPage;
    tooltip: TooltipPage;
}

interface StoryOptions {
    accordionStory: AccordionStory;
    contactFormStory: ContactFormStory;
    dialogStory: DialogStory;
    dropdownMenuStory: DropdownMenuStory;
    navigationMenuStory: NavigationMenuStory;
    tabsStory: TabsStory;
    toastStory: ToastStory;
    tooltipStory: TooltipStory;
}

/**
 * Tests receive a ready-to-use component page object. To exercise another
 * story, override its option with `test.use({ ...Story: "StoryName" })`.
 */
export const test = base.extend<ComponentFixtures & StoryOptions>({
    accordionStory: ["Single", { option: true }],
    contactFormStory: ["Default", { option: true }],
    dialogStory: ["Default", { option: true }],
    dropdownMenuStory: ["Default", { option: true }],
    navigationMenuStory: ["Default", { option: true }],
    tabsStory: ["Default", { option: true }],
    toastStory: ["Default", { option: true }],
    tooltipStory: ["Default", { option: true }],

    accordion: async ({ page, accordionStory }, use) => {
        await use(await new AccordionPage(page).open(accordionStory));
    },
    contactForm: async ({ page, contactFormStory }, use) => {
        await use(await new ContactFormPage(page).open(contactFormStory));
    },
    dialog: async ({ page, dialogStory }, use) => {
        await use(await new DialogPage(page).open(dialogStory));
    },
    dropdownMenu: async ({ page, dropdownMenuStory }, use) => {
        await use(await new DropdownMenuPage(page).open(dropdownMenuStory));
    },
    navigationMenu: async ({ page, navigationMenuStory }, use) => {
        await use(await new NavigationMenuPage(page).open(navigationMenuStory));
    },
    tabs: async ({ page, tabsStory }, use) => {
        await use(await new TabsPage(page).open(tabsStory));
    },
    toast: async ({ page, toastStory }, use) => {
        await use(await new ToastPage(page).open(toastStory));
    },
    tooltip: async ({ page, tooltipStory }, use) => {
        await use(await new TooltipPage(page).open(tooltipStory));
    },
});

export { expect } from "@playwright/test";
