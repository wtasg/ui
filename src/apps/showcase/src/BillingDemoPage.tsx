import * as React from "react";
import {
    Badge,
    Breadcrumbs,
    CheckoutSummary,
    CodeBlock,
    InvoiceList,
    PageHeader,
    PaymentMethodCard,
    PaymentStatusAlert,
    PricingPlans,
    StripePortalButton,
    SubscriptionStatusCard,
    UsageMeter,
    type InvoiceRecord,
    type PaymentMethodSummary,
    type PaymentStatus,
    type PricingPlan,
} from "@wtasnorg/ui";

const plans: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        description: "For individuals testing the product.",
        monthlyPrice: 0,
        annualPrice: 0,
        features: ["One workspace", "Community support", "14-day history"],
    },
    {
        id: "team",
        name: "Team",
        description: "For growing teams that move together.",
        monthlyPrice: 24,
        annualPrice: 240,
        recommended: true,
        badge: "Most popular",
        features: ["Unlimited workspaces", "Priority support", "Shared templates"],
    },
    {
        id: "scale",
        name: "Scale",
        description: "Advanced controls and security.",
        monthlyPrice: 79,
        annualPrice: 790,
        features: ["SSO and SCIM", "Audit logs", "Dedicated success manager"],
    },
];

const initialPaymentMethods: PaymentMethodSummary[] = [
    {
        id: "pm_visa",
        brand: "visa",
        last4: "4242",
        expMonth: 12,
        expYear: 2028,
        cardholderName: "Ada Lovelace",
        billingEmail: "billing@acme.example",
        isDefault: true,
    },
    {
        id: "pm_mastercard",
        brand: "mastercard",
        last4: "4444",
        expMonth: 4,
        expYear: 2029,
    },
];

const invoices: InvoiceRecord[] = [
    {
        id: "in_003",
        number: "INV-0042",
        date: "2026-12-01",
        amount: 240,
        status: "paid",
        description: "Team plan · 12 seats",
        pdfUrl: "https://invoice.stripe.com/i/acct_example/pdf",
        hostedUrl: "https://invoice.stripe.com/i/acct_example",
    },
    {
        id: "in_002",
        number: "INV-0041",
        date: "2026-11-01",
        amount: 240,
        status: "open",
    },
];

const exampleCode = `import {
  CheckoutSummary,
  PricingPlans,
  SubscriptionStatusCard,
} from "@wtasnorg/ui";

export function BillingPage() {
  return (
    <>
      <SubscriptionStatusCard
        subscription={{
          status: "active",
          planName: "Team",
          price: 24,
          currentPeriodEnd: "2027-01-01",
        }}
        onManage={() => openStripePortal()}
      />
      <PricingPlans
        plans={plans}
        onPlanSelect={(plan, interval) => startCheckout(plan, interval)}
      />
      <CheckoutSummary
        planName="Team"
        interval="month"
        lineItems={[{ label: "Team seats", amount: 24, quantity: 3 }]}
        onCheckout={() => createStripeCheckoutSession()}
      />
    </>
  );
}`;

export default function BillingDemoPage() {
    const [paymentMethods, setPaymentMethods] =
        React.useState<PaymentMethodSummary[]>(initialPaymentMethods);
    const [notice, setNotice] = React.useState("No billing action yet.");
    const [selection, setSelection] = React.useState("Team selected monthly.");
    const [checkoutNotice, setCheckoutNotice] = React.useState("Checkout summary ready.");
    const [paymentStatus, setPaymentStatus] = React.useState<PaymentStatus>("failed");

    const handleSetDefault = (method: PaymentMethodSummary) => {
        setPaymentMethods((current) =>
            current.map((entry) => ({ ...entry, isDefault: entry.id === method.id })),
        );
        setNotice(`${method.brand} ending in ${method.last4} is now the default payment method.`);
    };

    const handleEdit = (method: PaymentMethodSummary) => {
        setNotice(`Edit requested for ${method.brand} ending in ${method.last4}.`);
    };

    const handleRemove = (method: PaymentMethodSummary) => {
        setPaymentMethods((current) => current.filter((entry) => entry.id !== method.id));
        setNotice(`${method.brand} ending in ${method.last4} was removed.`);
    };

    return (
        <div className="space-y-10 pb-16">
            <PageHeader
                breadcrumbs={
                    <Breadcrumbs
                        items={[
                            { label: "Workspace", href: "#/" },
                            { label: "Components", href: "#/catalog" },
                            { label: "Billing & subscriptions" },
                        ]}
                    />
                }
                title="Billing & subscriptions"
                badge={<Badge variant="secondary">Live demo</Badge>}
                description="Composable subscription, usage, invoice, payment method, and Stripe checkout/portal UI."
                actions={
                    <StripePortalButton
                        onOpenPortal={async () => {
                            await Promise.resolve();
                            setNotice("Stripe billing portal session requested.");
                        }}
                    />
                }
            />

            <p
                role="status"
                className="rounded-md border border-border bg-surface px-3 py-2 text-sm"
            >
                {notice}
            </p>

            <section aria-label="Subscription overview" className="grid gap-6 lg:grid-cols-2">
                <SubscriptionStatusCard
                    subscription={{
                        status: "active",
                        planName: "Team",
                        price: 24,
                        currentPeriodStart: "2026-12-01",
                        currentPeriodEnd: "2027-01-01",
                        seats: 12,
                    }}
                    onManage={() => setNotice("Manage billing clicked.")}
                    onCancel={() => setNotice("Cancellation flow started.")}
                />
                <div className="space-y-4">
                    <UsageMeter
                        label="API requests"
                        description="Resets on the first of the month."
                        used={8600}
                        limit={10000}
                        unit="requests"
                    />
                    <UsageMeter
                        label="Storage"
                        description="Shared across all workspaces."
                        used={128}
                        limit={100}
                        unit="GB"
                    />
                </div>
            </section>

            <section aria-label="Pricing plans" className="space-y-4">
                <PricingPlans
                    plans={plans}
                    defaultSelectedPlanId="team"
                    onPlanSelect={(plan, interval) =>
                        setSelection(
                            `${plan.name} selected ${interval === "year" ? "annually" : "monthly"}.`,
                        )
                    }
                />
                <p role="status" className="text-sm font-medium text-foreground">
                    {selection}
                </p>
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <section aria-label="Payment methods" className="space-y-4">
                    <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                        Payment methods
                    </h2>
                    {paymentMethods.length > 0 ? (
                        <div className="space-y-4">
                            {paymentMethods.map((method) => (
                                <PaymentMethodCard
                                    key={method.id}
                                    paymentMethod={method}
                                    onSetDefault={handleSetDefault}
                                    onEdit={handleEdit}
                                    onRemove={handleRemove}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-neutral-600">No payment methods saved.</p>
                    )}
                </section>

                <section aria-label="Checkout summary" className="space-y-4">
                    <CheckoutSummary
                        planName="Team"
                        interval="month"
                        lineItems={[
                            {
                                id: "seats",
                                label: "Team seats",
                                description: "Billed monthly per seat",
                                amount: 24,
                                quantity: 3,
                            },
                        ]}
                        discount={12}
                        tax={5}
                        onCheckout={async () => {
                            await Promise.resolve();
                            setCheckoutNotice("Stripe Checkout session created.");
                        }}
                        onCheckoutError={() => setCheckoutNotice("Checkout failed.")}
                    />
                    <p role="status" className="text-sm font-medium text-foreground">
                        {checkoutNotice}
                    </p>
                </section>
            </div>

            <section aria-label="Payment status" className="space-y-3">
                <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                    Payment status handling
                </h2>
                <PaymentStatusAlert
                    status={paymentStatus}
                    paymentId="pi_demo_123"
                    onRetry={() => {
                        setPaymentStatus("succeeded");
                        setCheckoutNotice("Retry completed successfully.");
                    }}
                />
            </section>

            <section aria-label="Invoice history" className="space-y-4">
                <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                    Invoice history
                </h2>
                <InvoiceList
                    invoices={invoices}
                    onDownload={(invoice) =>
                        setNotice(`Download requested for ${invoice.number ?? invoice.id}.`)
                    }
                    onView={(invoice) =>
                        setNotice(`View requested for ${invoice.number ?? invoice.id}.`)
                    }
                />
            </section>

            <section aria-label="Billing example code" className="space-y-3">
                <h2 className="text-xl font-bold tracking-tight text-neutral-900">Example</h2>
                <CodeBlock code={exampleCode} label="Billing example" language="tsx" />
            </section>
        </div>
    );
}
