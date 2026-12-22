import { test } from "@playwright/test";
import { expectNoAccessibilityViolations } from "./axe";
import { openStory } from "./story";

interface StoryAudit {
    id: string;
    name: string;
    disabledRules?: string[];
}

const STORIES: StoryAudit[] = [
    { id: "primitives-button--primary", name: "Button / Primary" },
    { id: "primitives-card--basic", name: "Card / Basic" },
    { id: "components-accordion--single", name: "Accordion / Single" },
    { id: "components-dialog--open", name: "Dialog / Open" },
    {
        id: "components-dropdown-menu--selection-controls",
        name: "Dropdown menu / Selection controls",
        // Radix marks the app root aria-hidden while a modal menu is open;
        // its focus guards keep keyboard focus inside the portalled menu.
        disabledRules: ["aria-hidden-focus"],
    },
    { id: "components-navigation-menu--default", name: "Navigation menu / Default" },
    { id: "components-tabs--default", name: "Tabs / Default" },
    { id: "components-panelframe--default", name: "PanelFrame / Default" },
    { id: "components-paneldock--default", name: "PanelDock / Default" },
    { id: "components-toast--with-action", name: "Toast / With action" },
    { id: "components-tooltip--default", name: "Tooltip / Default" },
    { id: "billing-pricingplans--default", name: "Pricing plans / Default" },
    { id: "billing-subscriptionstatuscard--active", name: "Subscription status / Active" },
    { id: "billing-usagemeter--default", name: "Usage meter / Default" },
    { id: "billing-invoicelist--default", name: "Invoice list / Default" },
    { id: "billing-paymentmethodcard--default", name: "Payment method / Default" },
    { id: "billing-checkoutsummary--default", name: "Checkout summary / Default" },
    { id: "billing-stripeactions--default", name: "Stripe actions / Default" },
    { id: "billing-paymentstatusalert--succeeded", name: "Payment status / Succeeded" },
    { id: "features-offering-comparison--default", name: "Offering comparison / Default" },
    {
        id: "features-offering-comparison--overlays-and-media",
        name: "Offering comparison / Overlays and media",
    },
    { id: "forms-contact-form--default", name: "Contact form / Default" },
    { id: "layouts-marketing-sections--hero", name: "Layouts / Marketing hero" },
    { id: "layouts-page-chrome--navbar-default", name: "Layouts / Navbar" },
    { id: "layouts-page-chrome--footer-default", name: "Layouts / Footer" },
    { id: "theming-themeprovider--dark-mode", name: "ThemeProvider / Dark mode" },
    {
        id: "theming-themeprovider--high-contrast",
        name: "ThemeProvider / High contrast",
    },
    { id: "theming-themeprovider--rtl", name: "ThemeProvider / RTL" },
];

for (const story of STORIES) {
    test(`has no WCAG A/AA violations: ${story.name}`, async ({ page }) => {
        await openStory(page, story.id);

        await expectNoAccessibilityViolations(page, {
            disabledRules: story.disabledRules,
        });
    });
}
