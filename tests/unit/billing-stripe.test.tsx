/* eslint-disable no-script-url -- test fixtures intentionally contain unsafe URL schemes */
import * as React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    CheckoutSummary,
    PaymentStatusAlert,
    StripeCheckoutButton,
    StripePortalButton,
    type PaymentStatus,
} from "@repo/ui";

function createDeferred() {
    let resolve!: () => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<void>((res, rej) => {
        resolve = res;
        reject = rej;
    });
    return { promise, resolve, reject };
}

describe("StripeCheckoutButton and StripePortalButton", () => {
    it("renders safe session links and refuses unsafe URLs", () => {
        const onCheckout = vi.fn();
        render(
            <>
                <StripeCheckoutButton
                    checkoutUrl="https://checkout.stripe.com/c/pay/cs_test"
                    onCheckout={onCheckout}
                />
                <StripePortalButton portalUrl="https://billing.stripe.com/p/session_test" />
                <StripeCheckoutButton checkoutUrl="javascript:alert(1)" />
            </>,
        );

        const checkoutLink = screen.getByRole("link", {
            name: "Continue to secure checkout",
        });
        expect(checkoutLink.getAttribute("href")).toBe("https://checkout.stripe.com/c/pay/cs_test");
        fireEvent.click(checkoutLink);
        expect(onCheckout).not.toHaveBeenCalled();

        const portalLink = screen.getByRole("link", { name: "Manage billing" });
        expect(portalLink.getAttribute("href")).toBe("https://billing.stripe.com/p/session_test");

        const unsafe = screen
            .getAllByText("Continue to secure checkout")
            .map((node) => node.closest("a"))
            .find((anchor) => anchor && !anchor.getAttribute("href"));
        expect(unsafe?.getAttribute("aria-disabled")).toBe("true");
    });

    it("runs async checkout callbacks with busy, success, and error states", async () => {
        const deferred = createDeferred();
        const onCheckout = vi.fn(() => deferred.promise);
        const onError = vi.fn();

        const { unmount } = render(
            <>
                <StripeCheckoutButton
                    onCheckout={onCheckout}
                    onError={onError}
                    errorMessage="Fallback checkout error"
                    className="checkout-action"
                />
                <StripeCheckoutButton checkoutUrl="https://checkout.stripe.com/c/pay/cs_ok" />
            </>,
        );

        const button = screen.getByRole("button", {
            name: "Continue to secure checkout",
        });
        expect(button.closest(".checkout-action")).toBeTruthy();
        expect(screen.getByRole("link", { name: "Continue to secure checkout" })).toHaveProperty(
            "href",
            "https://checkout.stripe.com/c/pay/cs_ok",
        );

        fireEvent.click(button);
        expect(onCheckout).toHaveBeenCalledTimes(1);
        expect(button.getAttribute("aria-busy")).toBe("true");
        expect((button as HTMLButtonElement).disabled).toBe(true);

        deferred.resolve();
        await waitFor(() => expect(button.getAttribute("aria-busy")).toBeNull());
        unmount();

        const failing = vi.fn(async () => {
            throw new Error("Stripe session failed");
        });
        const { rerender } = render(
            <StripeCheckoutButton onCheckout={failing} onError={onError} />,
        );
        const failingButton = screen.getByRole("button", {
            name: "Continue to secure checkout",
        });
        fireEvent.click(failingButton);
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            "Stripe session failed",
        );
        expect(onError).toHaveBeenCalledWith(expect.any(Error));

        rerender(
            <StripeCheckoutButton
                onCheckout={async () => {
                    throw "boom";
                }}
                onError={onError}
            />,
        );
        fireEvent.click(failingButton);
        await waitFor(() =>
            expect(screen.getByRole("alert").textContent).toBe(
                "Unable to start checkout. Please try again.",
            ),
        );
        expect(onError).toHaveBeenLastCalledWith("boom");
    });

    it("handles portal callbacks, custom props, unavailable buttons, and unmounting", async () => {
        const onOpenPortal = vi.fn(async () => {
            await Promise.resolve();
        });
        const onError = vi.fn();

        const { unmount } = render(
            <>
                <StripePortalButton
                    onOpenPortal={onOpenPortal}
                    priority="tertiary"
                    size="sm"
                    fullWidth
                    ariaLabel="Open Stripe portal"
                >
                    Billing portal
                </StripePortalButton>
                <StripePortalButton />
                <StripeCheckoutButton disabled onCheckout={() => undefined} />
                <StripeCheckoutButton loading onCheckout={() => undefined} />
            </>,
        );

        const portalButton = screen.getByRole("button", { name: "Open Stripe portal" });
        fireEvent.click(portalButton);
        expect(onOpenPortal).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(portalButton.getAttribute("aria-busy")).toBeNull());

        const manageButton = screen.getByRole("button", { name: "Manage billing" });
        expect((manageButton as HTMLButtonElement).disabled).toBe(true);

        const disabledCheckout = screen.getAllByRole("button", {
            name: "Continue to secure checkout",
        });
        expect((disabledCheckout[0] as HTMLButtonElement).disabled).toBe(true);
        expect((disabledCheckout[1] as HTMLButtonElement).disabled).toBe(true);
        unmount();

        const deferred = createDeferred();
        const { unmount: unmountPending } = render(
            <StripePortalButton
                onOpenPortal={() => deferred.promise}
                onError={onError}
                errorMessage="Portal failed"
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Manage billing" }));
        unmountPending();
        deferred.reject(new Error("late error"));
        await Promise.resolve();
        await Promise.resolve();
        expect(onError).not.toHaveBeenCalled();

        const { unmount: unmountFailing } = render(
            <StripePortalButton
                onOpenPortal={async () => {
                    throw new Error("Portal session failed");
                }}
                onError={onError}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Manage billing" }));
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            "Portal session failed",
        );
        unmountFailing();

        render(
            <StripePortalButton
                onOpenPortal={async () => {
                    throw new Error("");
                }}
                errorMessage="Custom portal error"
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Manage billing" }));
        await waitFor(() =>
            expect(screen.getByRole("alert").textContent).toBe("Custom portal error"),
        );
    });
});

describe("CheckoutSummary", () => {
    it("computes totals, renders line items, and runs checkout callbacks", async () => {
        const onCheckout = vi.fn(async () => {
            await Promise.resolve();
        });
        const onCheckoutError = vi.fn();
        const ref = React.createRef<HTMLDivElement>();

        const { rerender } = render(
            <CheckoutSummary
                ref={ref}
                className="checkout-summary"
                title="Your order"
                planName="Team"
                interval="month"
                lineItems={[
                    {
                        id: "seats",
                        label: "Team seats",
                        description: "Billed monthly",
                        amount: 24,
                        quantity: 3,
                    },
                    { label: "Onboarding", amount: 50 },
                ]}
                discount={12}
                tax={5}
                checkoutLabel="Pay now"
                onCheckout={onCheckout}
                onCheckoutError={onCheckoutError}
            />,
        );

        expect(ref.current?.className).toContain("checkout-summary");
        expect(screen.getByRole("heading", { name: "Your order" })).toBeTruthy();
        expect(screen.getByText("Team · Billed monthly")).toBeTruthy();
        expect(screen.getByText("Team seats")).toBeTruthy();
        expect(screen.getByText("×3")).toBeTruthy();
        expect(screen.getByText("Billed monthly", { selector: "p" })).toBeTruthy();
        expect(screen.getByText("Onboarding")).toBeTruthy();
        expect(screen.getByText("$72.00")).toBeTruthy();
        expect(screen.getByText("$50.00")).toBeTruthy();
        expect(screen.getByText("$122.00")).toBeTruthy();
        expect(screen.getByText("−$12.00")).toBeTruthy();
        expect(screen.getByText("$5.00")).toBeTruthy();
        expect(screen.getByText("$115.00")).toBeTruthy();
        expect(screen.getByText(/processed securely by Stripe/)).toBeTruthy();

        const payButton = screen.getByRole("button", { name: "Pay now" });
        fireEvent.click(payButton);
        expect(onCheckout).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(payButton.getAttribute("aria-busy")).toBeNull());

        rerender(
            <CheckoutSummary
                planName="Team"
                interval="month"
                lineItems={[{ label: "Seat", amount: 24 }]}
                onCheckout={async () => {
                    throw new Error("Checkout unavailable");
                }}
                onCheckoutError={onCheckoutError}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Continue to secure checkout" }));
        expect(await screen.findByRole("alert")).toHaveProperty(
            "textContent",
            "Checkout unavailable",
        );
        expect(onCheckoutError).toHaveBeenCalledWith(expect.any(Error));
    });

    it("handles cadence labels, empty items, discounts, and session URLs", () => {
        const { rerender } = render(
            <CheckoutSummary
                planName="Scale"
                interval="year"
                lineItems={[{ id: "plan", label: "Scale", amount: 790 }]}
                checkoutUrl="https://checkout.stripe.com/c/pay/cs_test"
                secureNotice={null}
            />,
        );

        expect(screen.getByText("Scale · Billed annually")).toBeTruthy();
        expect(screen.getAllByText("$790.00")).toHaveLength(3);
        expect(screen.getByRole("link", { name: "Continue to secure checkout" })).toHaveProperty(
            "href",
            "https://checkout.stripe.com/c/pay/cs_test",
        );
        expect(screen.queryByText(/processed securely by Stripe/)).toBeNull();

        rerender(
            <CheckoutSummary
                interval="week"
                intervalCount={2}
                lineItems={[
                    { id: "negative", label: "Adjustment", amount: Number.NaN },
                    { id: "over", label: "Overage", amount: 10 },
                ]}
                discount={50}
                tax={Number.NaN}
                currency="EUR"
                locale="en-US"
                secureNotice="Custom secure notice"
            />,
        );
        expect(screen.getByText("Billed every 2 weeks")).toBeTruthy();
        expect(screen.getAllByText("€0.00")).toHaveLength(2);
        expect(screen.getAllByText("€10.00")).toHaveLength(2);
        expect(screen.getByText("Custom secure notice")).toBeTruthy();
        expect(screen.getByText("−€10.00")).toBeTruthy();
        expect(screen.queryByText("−€50.00")).toBeNull();

        rerender(
            <CheckoutSummary
                interval="month"
                intervalCount={2}
                lineItems={[]}
                discount={-5}
                tax={-2}
            />,
        );
        expect(screen.getByText("Billed every 2 months")).toBeTruthy();
        expect(screen.getByText("No line items.")).toBeTruthy();
        expect(screen.getAllByText("$0.00").length).toBeGreaterThanOrEqual(2);

        rerender(
            <CheckoutSummary
                planName="Enterprise"
                lineItems={[{ label: "License", amount: 100 }]}
                loading
            />,
        );
        expect(screen.queryByText(/·/)).toBeNull();
        expect(screen.getByText("Enterprise")).toBeTruthy();
        expect(
            (
                screen.getByRole("button", {
                    name: "Continue to secure checkout",
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(true);
    });
});

describe("PaymentStatusAlert", () => {
    it.each<[PaymentStatus, string, string, string]>([
        ["succeeded", "status", "Payment successful", "receipt will be emailed"],
        ["processing", "status", "Payment processing", "confirmation from Stripe"],
        ["requires_action", "status", "Additional action required", "Complete the next step"],
        ["canceled", "status", "Checkout canceled", "No charge was made"],
        ["failed", "alert", "Payment failed", "could not be completed"],
    ])("renders %s status alerts", (status, role, title, description) => {
        render(<PaymentStatusAlert status={status} />);
        const alert = screen.getByRole(role);
        expect(alert.textContent).toContain(title);
        expect(alert.textContent).toContain(description);
    });

    it("falls back safely for an unknown payment status", () => {
        render(<PaymentStatusAlert status={"mystery" as PaymentStatus} />);

        expect(screen.getByRole("status").textContent).toContain("Payment status unavailable");
        expect(screen.getByRole("status").textContent).toContain(
            "We could not determine the current payment status.",
        );
    });

    it("supports custom content, payment references, actions, and retry", () => {
        const onRetry = vi.fn();
        const ref = React.createRef<HTMLDivElement>();
        render(
            <PaymentStatusAlert
                ref={ref}
                status="failed"
                title="Card declined"
                description="Use another card."
                paymentId="pi_123"
                retryLabel="Retry payment"
                onRetry={onRetry}
                action={<button type="button">Contact support</button>}
                className="payment-alert"
            />,
        );

        expect(ref.current?.className).toContain("payment-alert");
        expect(screen.getByRole("alert").textContent).toContain("Card declined");
        expect(screen.getByText("Use another card.")).toBeTruthy();
        expect(screen.getByText("pi_123")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Contact support" })).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Retry payment" }));
        expect(onRetry).toHaveBeenCalledTimes(1);

        const { rerender } = render(
            <PaymentStatusAlert
                status="processing"
                title={null}
                description={null}
                paymentId="pi_hidden"
                onRetry={onRetry}
            />,
        );
        const minimal = screen.getAllByRole("status").at(-1)!;
        expect(minimal.querySelector("h5")).toBeNull();
        expect(screen.getByText("pi_hidden")).toBeTruthy();
        fireEvent.click(screen.getAllByRole("button", { name: "Try again" }).at(-1)!);
        expect(onRetry).toHaveBeenCalledTimes(2);

        rerender(<PaymentStatusAlert status="succeeded" description={null} />);
        expect(screen.getByRole("status").textContent).not.toContain("receipt");
    });
});
