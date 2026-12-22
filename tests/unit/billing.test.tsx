/* eslint-disable no-script-url -- test fixtures intentionally contain unsafe URL schemes */
import * as React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    formatBillingDate,
    formatBillingInterval,
    formatCurrency,
    formatStripeAmount,
    getStripeCurrencyMultiplier,
    InvoiceList,
    PaymentMethodCard,
    PricingPlanCard,
    PricingPlans,
    planCardVariants,
    SubscriptionStatusCard,
    UsageMeter,
    type InvoiceRecord,
    type PaymentMethodSummary,
    type PricingPlan,
    type SubscriptionStatus,
} from "@repo/ui";

describe("billing formatters", () => {
    it("formats currency, Stripe minor units, intervals, and dates", () => {
        expect(formatCurrency(1234.5)).toBe("$1,234.50");
        expect(formatCurrency(1234.5, { currency: "EUR", locale: "de-DE" })).toContain("1.234,50");
        expect(
            formatCurrency(12.3, {
                currency: "USD",
                minimumFractionDigits: 3,
                maximumFractionDigits: 3,
            }),
        ).toBe("$12.300");
        expect(formatCurrency(Number.NaN)).toBe("$0.00");

        expect(getStripeCurrencyMultiplier()).toBe(100);
        expect(getStripeCurrencyMultiplier("usd")).toBe(100);
        expect(getStripeCurrencyMultiplier("JPY")).toBe(1);
        expect(getStripeCurrencyMultiplier("jpy")).toBe(1);
        expect(getStripeCurrencyMultiplier("BHD")).toBe(1000);

        expect(formatStripeAmount(4900)).toBe("$49.00");
        expect(formatStripeAmount(1000, { currency: "JPY" })).toBe("¥1,000");
        expect(formatStripeAmount(1500, { currency: "BHD" })).toContain("1.500");
        expect(formatStripeAmount(Number.NaN)).toBe("$0.00");

        expect(formatBillingInterval("month")).toBe("month");
        expect(formatBillingInterval("year", 2)).toBe("2 years");
        expect(formatBillingInterval("week", 1.9)).toBe("week");
        expect(formatBillingInterval("day", 0)).toBe("day");
        expect(formatBillingInterval("day", Number.NaN)).toBe("day");
        expect(formatBillingInterval("month", -2)).toBe("month");

        expect(formatBillingDate("2026-12-22")).toBe("Dec 22, 2026");
        expect(formatBillingDate("2026-02-31")).toBe("—");
        expect(formatBillingDate(new Date(2026, 0, 5))).toBe("Jan 5, 2026");
        expect(formatBillingDate(Date.UTC(2026, 5, 15, 12) / 1000)).toContain("2026");
        expect(formatBillingDate("not-a-date")).toBe("—");
        expect(
            formatBillingDate("2026-12-22", "en-US", {
                month: "long",
                day: "numeric",
            }),
        ).toBe("December 22");
    });
});

const pricingPlans: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        description: "For individuals.",
        monthlyPrice: 0,
        annualPrice: 0,
        features: ["One workspace", "Community support"],
        footnote: "Free forever",
    },
    {
        id: "team",
        name: "Team",
        description: "For growing teams.",
        monthlyPrice: 24,
        annualPrice: 240,
        recommended: true,
        features: ["Unlimited workspaces", "Priority support"],
    },
    {
        id: "scale",
        name: "Scale",
        description: "For larger organizations.",
        monthlyPrice: 79,
        annualPrice: 948,
        badge: "Enterprise ready",
        features: ["SSO", "Audit logs"],
        footnote: "Contact sales for volume pricing.",
    },
    {
        id: "legacy",
        name: "Legacy",
        monthlyPrice: 10,
        disabled: true,
    },
];

describe("PricingPlans", () => {
    it("toggles intervals, computes savings, and selects plans in uncontrolled mode", () => {
        const onIntervalChange = vi.fn();
        const onPlanSelect = vi.fn();
        const ref = React.createRef<HTMLDivElement>();

        render(
            <PricingPlans
                ref={ref}
                className="pricing"
                title="Choose a plan"
                description="Compare monthly and annual billing."
                plans={pricingPlans}
                currency="USD"
                locale="en-US"
                defaultSelectedPlanId="team"
                onIntervalChange={onIntervalChange}
                onPlanSelect={onPlanSelect}
            />,
        );

        expect(ref.current?.className).toContain("pricing");
        expect(screen.getByRole("heading", { name: "Choose a plan" })).toBeTruthy();
        expect(screen.getByText("Compare monthly and annual billing.")).toBeTruthy();
        expect(screen.getByRole("radiogroup", { name: "Billing interval" })).toBeTruthy();
        expect(screen.getByRole("radio", { name: "Monthly" }).getAttribute("aria-checked")).toBe(
            "true",
        );
        expect(screen.getByText("Save up to 17%")).toBeTruthy();
        expect(screen.getByText("$24.00")).toBeTruthy();
        expect(screen.getByText("Free forever")).toBeTruthy();
        expect(screen.queryAllByText("Billed annually")).toHaveLength(0);
        expect(screen.getByText("Recommended")).toBeTruthy();

        const teamCard = screen.getByRole("heading", { name: "Team" }).closest("[data-selected]");
        expect(teamCard?.getAttribute("data-selected")).toBe("true");
        expect(teamCard?.getAttribute("data-recommended")).toBe("true");
        expect(
            within(teamCard as HTMLElement).getByRole("button", { name: "Selected" }),
        ).toHaveProperty("disabled", false);

        const legacyCard = screen
            .getByRole("heading", { name: "Legacy" })
            .closest('[role="listitem"]') as HTMLElement;
        expect(legacyCard).toBeTruthy();
        expect(
            (
                within(legacyCard).getByRole("button", {
                    name: "Choose plan",
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(true);

        fireEvent.click(screen.getByRole("radio", { name: "Annual" }));
        expect(onIntervalChange).toHaveBeenCalledWith("year");
        expect(screen.getByRole("radio", { name: "Annual" }).getAttribute("aria-checked")).toBe(
            "true",
        );
        expect(screen.getByText("$240.00")).toBeTruthy();
        expect(screen.getByText("$948.00")).toBeTruthy();
        expect(screen.getAllByText("Billed annually")).toHaveLength(4);

        const scaleCard = screen
            .getByRole("heading", { name: "Scale" })
            .closest('[role="listitem"]') as HTMLElement;
        const chooseButtons = within(scaleCard).getAllByRole("button");
        fireEvent.click(chooseButtons[0]!);
        expect(onPlanSelect).toHaveBeenCalledWith(pricingPlans[2], "year");
        expect(scaleCard.querySelector("[data-selected]")).toBeTruthy();
        expect(
            within(scaleCard as HTMLElement).getByRole("button", { name: "Selected" }),
        ).toBeTruthy();

        expect(screen.getByRole("heading", { name: "Legacy" })).toBeTruthy();
    });

    it("supports controlled interval and selection plus toggling the interval switch off", () => {
        const onIntervalChange = vi.fn();
        const onPlanSelect = vi.fn();

        render(
            <PricingPlans
                plans={[
                    {
                        id: "team",
                        name: "Team",
                        monthlyPrice: 20,
                        annualPrice: 240,
                    },
                    {
                        id: "solo",
                        name: "Solo",
                        monthlyPrice: 5,
                        annualPrice: 60,
                        ctaLabel: "Start free trial",
                        badge: "New",
                    },
                ]}
                interval="year"
                selectedPlanId="team"
                onIntervalChange={onIntervalChange}
                onPlanSelect={onPlanSelect}
            />,
        );

        expect(screen.getByText("$240.00")).toBeTruthy();
        expect(screen.getByText("$60.00")).toBeTruthy();

        fireEvent.click(screen.getByRole("radio", { name: "Monthly" }));
        expect(onIntervalChange).toHaveBeenCalledWith("month");
        expect(screen.getByRole("radio", { name: "Annual" }).getAttribute("aria-checked")).toBe(
            "true",
        );

        fireEvent.click(screen.getByRole("button", { name: "Start free trial" }));
        expect(onPlanSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "solo" }), "year");
        expect(screen.getByRole("heading", { name: "Solo" }).closest("[data-selected]")).toBeNull();
    });

    it("supports arrow, Home, and End keyboard navigation in the interval radio group", () => {
        render(
            <PricingPlans
                plans={[
                    {
                        id: "team",
                        name: "Team",
                        monthlyPrice: 20,
                        annualPrice: 240,
                    },
                ]}
            />,
        );

        const monthly = screen.getByRole("radio", { name: "Monthly" });
        const annual = screen.getByRole("radio", { name: "Annual" });
        expect(monthly.getAttribute("tabindex")).toBe("0");
        expect(annual.getAttribute("tabindex")).toBe("-1");

        monthly.focus();
        fireEvent.keyDown(monthly, { key: "ArrowRight" });
        expect(annual.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(annual);
        expect(annual.getAttribute("tabindex")).toBe("0");

        fireEvent.keyDown(annual, { key: "Home" });
        expect(monthly.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(monthly);

        fireEvent.keyDown(monthly, { key: "End" });
        expect(annual.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(annual);

        fireEvent.keyDown(annual, { key: "ArrowUp" });
        expect(monthly.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(monthly);

        fireEvent.keyDown(monthly, { key: "ArrowDown" });
        expect(annual.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(annual);

        fireEvent.keyDown(annual, { key: "ArrowRight" });
        expect(monthly.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(monthly);

        fireEvent.keyDown(monthly, { key: "ArrowLeft" });
        expect(annual.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(annual);

        fireEvent.keyDown(annual, { key: "a" });
        expect(annual.getAttribute("aria-checked")).toBe("true");
        expect(document.activeElement).toBe(annual);
    });

    it("renders a single plan card directly and hides the toggle when requested", () => {
        const onSelect = vi.fn();
        render(
            <div className={planCardVariants({ className: "custom-card" })}>
                <PricingPlans
                    plans={pricingPlans}
                    showIntervalToggle={false}
                    monthlyLabel="Per month"
                    annualLabel="Per year"
                    intervalAriaLabel="Cadence"
                    ariaLabel="Plans"
                />
                <PricingPlanCard
                    plan={{
                        id: "custom",
                        name: "Custom",
                        monthlyPrice: 12,
                        features: [],
                        footnote: "Cancel anytime",
                    }}
                    interval="year"
                    locale="en-US"
                    onSelect={onSelect}
                    selected
                />
                <PricingPlanCard
                    plan={{
                        ...pricingPlans[3]!,
                        id: "legacy-standalone",
                        name: "Legacy standalone",
                    }}
                    interval="month"
                />
            </div>,
        );

        expect(screen.queryByRole("radiogroup")).toBeNull();
        expect(screen.getByRole("list", { name: "Plans" })).toBeTruthy();
        expect(screen.getByText("$144.00")).toBeTruthy();
        expect(screen.getByText("Cancel anytime")).toBeTruthy();
        expect(screen.getAllByText("$10.00").length).toBeGreaterThanOrEqual(1);

        const selectedCard = screen
            .getByRole("heading", { name: "Custom" })
            .closest("[data-selected]");
        fireEvent.click(
            within(selectedCard as HTMLElement).getByRole("button", { name: "Selected" }),
        );
        expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "custom" }), "year");

        const disabledCard = screen
            .getByRole("heading", { name: "Legacy standalone" })
            .closest("div.relative") as HTMLElement;
        expect(disabledCard).toBeTruthy();
        expect(
            (
                within(disabledCard).getByRole("button", {
                    name: "Choose plan",
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(true);
    });

    it("handles plans without prices, descriptions, or badges", () => {
        render(
            <PricingPlans
                plans={[
                    {
                        id: "zero",
                        name: "Zero",
                        monthlyPrice: 0,
                        annualPrice: 100,
                    },
                    {
                        id: "negative",
                        name: "Negative",
                        monthlyPrice: -10,
                        annualPrice: 10,
                    },
                ]}
                defaultInterval="year"
            />,
        );

        expect(screen.getByRole("heading", { name: "Zero" })).toBeTruthy();
        expect(screen.queryByText(/Save up to/)).toBeNull();
        expect(screen.queryByText("Recommended")).toBeNull();
    });
});

describe("SubscriptionStatusCard", () => {
    it("renders active subscription details and built-in actions", () => {
        const onManage = vi.fn();
        const onCancel = vi.fn();
        const ref = React.createRef<HTMLDivElement>();

        render(
            <SubscriptionStatusCard
                ref={ref}
                className="subscription"
                title="Current plan"
                subscription={{
                    status: "active",
                    planName: "Team",
                    price: 24,
                    currency: "USD",
                    currentPeriodStart: "2026-12-01",
                    currentPeriodEnd: "2027-01-01",
                    seats: 12,
                }}
                onManage={onManage}
                onCancel={onCancel}
            />,
        );

        expect(ref.current?.className).toContain("subscription");
        expect(screen.getByText("Current plan")).toBeTruthy();
        expect(screen.getByRole("heading", { name: "Team" })).toBeTruthy();
        expect(screen.getByText("Active")).toBeTruthy();
        expect(screen.getByText("$24.00 / month")).toBeTruthy();
        expect(screen.getByText("Renews on Jan 1, 2027.")).toBeTruthy();
        expect(screen.getByText("Dec 1, 2026 – Jan 1, 2027")).toBeTruthy();
        expect(screen.getByText("12 seats")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Manage billing" }));
        fireEvent.click(screen.getByRole("button", { name: "Cancel subscription" }));
        expect(onManage).toHaveBeenCalledTimes(1);
        expect(onCancel).toHaveBeenCalledTimes(1);
    });

    it("renders cancellation, resume, trial, and custom action states", () => {
        const onResume = vi.fn();
        const onCancel = vi.fn();

        const { rerender } = render(
            <SubscriptionStatusCard
                subscription={{
                    status: "trialing",
                    planName: "Scale",
                    price: 79,
                    interval: "week",
                    intervalCount: 2,
                    currentPeriodEnd: "2026-12-31",
                    trialEnd: "2026-12-29",
                    cancelAtPeriodEnd: true,
                }}
                actions={<button type="button">Compare plans</button>}
                onResume={onResume}
                onCancel={onCancel}
            />,
        );

        expect(screen.getByText("Trialing")).toBeTruthy();
        expect(screen.getByText("$79.00 / 2 weeks")).toBeTruthy();
        expect(screen.getByText("Cancels on Dec 31, 2026.")).toBeTruthy();
        expect(screen.getByText("Dec 29, 2026")).toBeTruthy();
        expect(screen.getByText("Compare plans")).toBeTruthy();
        expect(screen.queryByRole("button", { name: "Cancel subscription" })).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Resume subscription" }));
        expect(onResume).toHaveBeenCalledTimes(1);

        rerender(
            <SubscriptionStatusCard
                subscription={{
                    status: "trialing",
                    planName: "Trial",
                    currentPeriodEnd: undefined,
                    cancelAtPeriodEnd: true,
                }}
            />,
        );
        expect(
            screen.getByText("Cancellation is scheduled for the end of the billing period."),
        ).toBeTruthy();
        expect(screen.getByText("Custom pricing")).toBeTruthy();

        rerender(
            <SubscriptionStatusCard
                subscription={{
                    status: "trialing",
                    planName: "Trial",
                }}
            />,
        );
        expect(screen.getByText("Your trial is active.")).toBeTruthy();

        rerender(
            <SubscriptionStatusCard
                subscription={{
                    status: "active",
                    planName: "Solo",
                    seats: 1,
                }}
            />,
        );
        expect(screen.getByText("Your subscription is active.")).toBeTruthy();
        expect(screen.getByText("1 seat")).toBeTruthy();
    });

    it.each<[SubscriptionStatus, string, string]>([
        ["past_due", "Past due", "Payment failed. Update your payment method to keep access."],
        [
            "incomplete",
            "Incomplete",
            "The initial payment is incomplete. Complete checkout to activate the subscription.",
        ],
        [
            "incomplete_expired",
            "Expired",
            "The initial payment expired before the subscription was activated.",
        ],
        [
            "unpaid",
            "Unpaid",
            "The latest invoice is unpaid. Update your payment method to restore service.",
        ],
        ["paused", "Paused", "This subscription is paused."],
    ])("renders %s status messaging", (status, label, message) => {
        render(
            <SubscriptionStatusCard
                subscription={{ status, planName: "Team", price: 24 }}
                onCancel={() => undefined}
            />,
        );
        expect(screen.getByText(label)).toBeTruthy();
        expect(screen.getByText(message)).toBeTruthy();
        const cancel = screen.queryByRole("button", { name: "Cancel subscription" });
        if (status === "incomplete_expired") {
            expect(cancel).toBeNull();
        } else {
            expect(cancel).toBeTruthy();
        }
    });

    it("falls back safely for an unknown subscription status", () => {
        render(
            <SubscriptionStatusCard
                subscription={{
                    status: "mystery" as SubscriptionStatus,
                    planName: "Mystery",
                    price: 10,
                }}
            />,
        );

        expect(screen.getByText("Unknown")).toBeTruthy();
        expect(screen.getByText("Subscription status is unavailable.")).toBeTruthy();
    });

    it("renders canceled subscription details with and without timestamps", () => {
        const { rerender } = render(
            <SubscriptionStatusCard
                subscription={{
                    status: "canceled",
                    planName: "Team",
                    canceledAt: "2026-12-15",
                }}
                onCancel={() => undefined}
            />,
        );
        expect(screen.getAllByText("Canceled").length).toBeGreaterThanOrEqual(1);
        expect(screen.getByText("Canceled on Dec 15, 2026.")).toBeTruthy();
        expect(screen.getByText("Dec 15, 2026")).toBeTruthy();
        expect(screen.queryByRole("button", { name: "Cancel subscription" })).toBeNull();

        rerender(
            <SubscriptionStatusCard
                subscription={{
                    status: "canceled",
                    planName: "Team",
                    currentPeriodStart: "2026-12-01",
                }}
            />,
        );
        expect(screen.getByText("This subscription has been canceled.")).toBeTruthy();
        expect(screen.getByText("Dec 1, 2026")).toBeTruthy();
        expect(screen.queryByRole("button", { name: "Manage billing" })).toBeNull();
    });
});

describe("UsageMeter", () => {
    it("renders normal, warning, exceeded, and unlimited usage states", () => {
        const ref = React.createRef<HTMLDivElement>();
        const { rerender } = render(
            <UsageMeter
                ref={ref}
                className="meter"
                label="API requests"
                description="Resets monthly."
                used={5000}
                limit={10000}
                unit="requests"
                warningThreshold={70}
            />,
        );

        expect(ref.current?.className).toContain("meter");
        expect(screen.getByText("API requests")).toBeTruthy();
        expect(screen.getByText("Resets monthly.")).toBeTruthy();
        expect(screen.getByText("50%")).toBeTruthy();
        expect(screen.getByText("Within limit")).toBeTruthy();
        expect(screen.getByText("5,000 of 10,000 requests")).toBeTruthy();
        const progress = screen.getByRole("progressbar", { name: "Usage" });
        expect(progress.getAttribute("aria-valuenow")).toBe("50");

        rerender(
            <UsageMeter label="API requests" used={7000} limit={10000} warningThreshold={70} />,
        );
        expect(screen.getByText("70%")).toBeTruthy();
        expect(screen.getByText("Approaching limit")).toBeTruthy();

        rerender(
            <UsageMeter
                label="Storage"
                used={128}
                limit={100}
                unit="GB"
                formatValue={(value) => `${value} custom`}
                showPercentage={false}
                ariaLabel="Storage usage"
            />,
        );
        expect(screen.queryByText(/%/)).toBeNull();
        expect(screen.getByText("Over limit")).toBeTruthy();
        expect(screen.getByText("128 custom of 100 custom GB")).toBeTruthy();
        expect(screen.getByText("28 custom GB over limit")).toBeTruthy();
        expect(screen.getByRole("progressbar", { name: "Storage usage" })).toBeTruthy();

        rerender(<UsageMeter label="Seats" used={12} limit={null} unit="seats" locale="de-DE" />);
        expect(screen.getByText("Unlimited")).toBeTruthy();
        expect(screen.queryByRole("progressbar")).toBeNull();
        expect(screen.getByText(/12 seats used/)).toBeTruthy();

        rerender(
            <UsageMeter
                label="Requests"
                used={Number.NaN}
                limit={0}
                formatValue={(value) => `${value}`}
            />,
        );
        expect(screen.getByText("Within limit")).toBeTruthy();
        expect(screen.getByText("0%")).toBeTruthy();
        expect(screen.getByText("0 of 0")).toBeTruthy();
        expect(screen.getByRole("progressbar")).toBeTruthy();

        rerender(
            <UsageMeter label="Requests" used={3} limit={0} formatValue={(value) => `${value}`} />,
        );
        expect(screen.getByText("Over limit")).toBeTruthy();
        expect(screen.getByText("3 of 0")).toBeTruthy();
        expect(screen.getByText("3 over limit")).toBeTruthy();

        rerender(
            <UsageMeter
                label="Requests"
                used={-5}
                limit={Number.NaN}
                formatValue={(value) => `${value}`}
            />,
        );
        expect(screen.getByText("Unlimited")).toBeTruthy();
        expect(screen.getByText("0 used")).toBeTruthy();
        expect(screen.queryByRole("progressbar")).toBeNull();
    });
});

const invoices: InvoiceRecord[] = [
    {
        id: "in_1",
        number: "INV-001",
        date: "2026-12-01",
        amount: 240,
        status: "paid",
        description: "Team plan",
        pdfUrl: "https://invoice.stripe.com/i/acct/pdf",
        hostedUrl: "https://invoice.stripe.com/i/acct",
    },
    {
        id: "in_2",
        number: "INV-002",
        date: "2026-11-01",
        amount: 96,
        currency: "EUR",
        status: "open",
    },
    {
        id: "in_3",
        date: "2026-10-01",
        amount: 0,
        status: "draft",
        pdfUrl: "javascript:alert(1)",
    },
    {
        id: "in_4",
        date: "2026-09-01",
        amount: 50,
        status: "void",
    },
    {
        id: "in_5",
        date: "2026-08-01",
        amount: 75,
        status: "uncollectible",
        hostedUrl: "data:text/html,<script>alert(1)</script>",
    },
];

describe("InvoiceList", () => {
    it("renders invoice rows, safe links, callbacks, empty, and loading states", () => {
        const onDownload = vi.fn();
        const onView = vi.fn();
        const ref = React.createRef<HTMLDivElement>();
        const { rerender } = render(
            <InvoiceList
                ref={ref}
                className="invoices"
                invoices={invoices}
                caption="Billing history"
                currency="USD"
                onDownload={onDownload}
                onView={onView}
            />,
        );

        expect(ref.current?.className).toContain("invoices");
        expect(screen.getByRole("table", { name: "Billing history" })).toBeTruthy();
        expect(screen.getByText("INV-001")).toBeTruthy();
        expect(screen.getByText("Team plan")).toBeTruthy();
        expect(screen.getAllByText("Paid").length).toBeGreaterThan(0);
        expect(screen.getAllByText("Open").length).toBeGreaterThan(0);
        expect(screen.getAllByText("Draft").length).toBeGreaterThan(0);
        expect(screen.getAllByText("Void").length).toBeGreaterThan(0);
        expect(screen.getAllByText("Uncollectible").length).toBeGreaterThan(0);
        expect(screen.getByText("$240.00")).toBeTruthy();
        expect(screen.getByText("€96.00")).toBeTruthy();

        const downloadLink = screen.getByRole("link", { name: "Download invoice INV-001" });
        expect(downloadLink.getAttribute("href")).toBe("https://invoice.stripe.com/i/acct/pdf");
        expect(downloadLink.getAttribute("target")).toBe("_blank");
        expect(downloadLink.getAttribute("rel")).toContain("noopener");
        const viewLink = screen.getByRole("link", { name: "View invoice INV-001" });
        expect(viewLink.getAttribute("href")).toBe("https://invoice.stripe.com/i/acct");
        expect(viewLink.getAttribute("target")).toBe("_blank");

        fireEvent.click(screen.getByRole("button", { name: "Download invoice INV-002" }));
        fireEvent.click(screen.getByRole("button", { name: "View invoice INV-002" }));
        expect(onDownload).toHaveBeenCalledWith(invoices[1]);
        expect(onView).toHaveBeenCalledWith(invoices[1]);

        expect(screen.queryByRole("link", { name: "Download invoice in_3" })).toBeNull();
        expect(screen.queryByRole("link", { name: "View invoice in_5" })).toBeNull();

        rerender(<InvoiceList invoices={invoices} />);
        expect(screen.getAllByText("—")).toHaveLength(4);

        rerender(<InvoiceList invoices={[]} emptyMessage="Nothing billed yet." />);
        expect(screen.getByText("Nothing billed yet.")).toBeTruthy();

        rerender(<InvoiceList invoices={invoices} loading loadingLabel="Fetching invoices..." />);
        expect(screen.getByText("Fetching invoices...")).toBeTruthy();
        expect(screen.queryByText("INV-001")).toBeNull();
    });

    it("falls back safely for an unknown invoice status", () => {
        render(
            <InvoiceList
                invoices={[
                    {
                        id: "in_unknown",
                        date: "2026-12-01",
                        amount: 10,
                        status: "mystery" as InvoiceRecord["status"],
                    },
                ]}
            />,
        );

        expect(screen.getByText("Unknown")).toBeTruthy();
    });
});

const paymentMethod: PaymentMethodSummary = {
    id: "pm_1",
    brand: "visa",
    last4: "4242",
    expMonth: 12,
    expYear: 2028,
    cardholderName: "Ada Lovelace",
    billingEmail: "billing@acme.example",
    isDefault: true,
};

describe("PaymentMethodCard", () => {
    it("renders full default card details and actions", () => {
        const onSetDefault = vi.fn();
        const onEdit = vi.fn();
        const onRemove = vi.fn();
        const ref = React.createRef<HTMLDivElement>();

        render(
            <PaymentMethodCard
                ref={ref}
                className="payment-card"
                paymentMethod={paymentMethod}
                onSetDefault={onSetDefault}
                onEdit={onEdit}
                onRemove={onRemove}
                actions={<button type="button">View receipts</button>}
            />,
        );

        expect(ref.current?.className).toContain("payment-card");
        expect(screen.getByText("Visa")).toBeTruthy();
        expect(screen.getByText("•••• •••• •••• 4242")).toBeTruthy();
        expect(screen.getByText("Default")).toBeTruthy();
        expect(screen.getByText("12/2028")).toBeTruthy();
        expect(screen.getByText("Ada Lovelace")).toBeTruthy();
        expect(screen.getByText("billing@acme.example")).toBeTruthy();
        expect(screen.getByText("View receipts")).toBeTruthy();
        expect(screen.queryByRole("button", { name: /as default/ })).toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Edit Visa ending in 4242" }));
        fireEvent.click(screen.getByRole("button", { name: "Remove Visa ending in 4242" }));
        expect(onEdit).toHaveBeenCalledWith(paymentMethod);
        expect(onRemove).toHaveBeenCalledWith(paymentMethod);
    });

    it("supports set-default, unknown brands, expiry normalization, and minimal cards", () => {
        const onSetDefault = vi.fn();
        const method: PaymentMethodSummary = {
            id: "pm_2",
            brand: "unknown",
            last4: "0001",
            expMonth: 0,
            expYear: Number.NaN,
        };

        const { rerender } = render(
            <PaymentMethodCard paymentMethod={method} onSetDefault={onSetDefault} />,
        );

        expect(screen.getByText("Card")).toBeTruthy();
        expect(screen.getByText(/^01\/\d{4}$/)).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Set Card ending in 0001 as default" }));
        expect(onSetDefault).toHaveBeenCalledWith(method);

        rerender(
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_3",
                    brand: "amex",
                    last4: "9999",
                    expMonth: 99,
                    expYear: 2030,
                }}
            />,
        );
        expect(screen.getByText("American Express")).toBeTruthy();
        expect(screen.getByText("12/2030")).toBeTruthy();
        expect(screen.queryByRole("button")).toBeNull();
        expect(screen.queryByText("Default")).toBeNull();

        rerender(
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_4",
                    brand: "american_express",
                    last4: "4242",
                    expMonth: 4,
                    expYear: 2028,
                }}
            />,
        );
        expect(screen.getByText("American Express")).toBeTruthy();

        rerender(
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_5",
                    brand: "cartes_bancaires",
                    last4: "1234",
                    expMonth: 4,
                    expYear: 2028,
                }}
            />,
        );
        expect(screen.getByText("Cartes Bancaires")).toBeTruthy();

        rerender(
            <PaymentMethodCard
                paymentMethod={{
                    id: "pm_6",
                    brand: "eftpos_au",
                    last4: "5678",
                    expMonth: 4,
                    expYear: 2028,
                }}
            />,
        );
        expect(screen.getByText("Eftpos Australia")).toBeTruthy();
    });
});
