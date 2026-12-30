"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cva } from "class-variance-authority";
import { cn } from "../utils/cn";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "../primitives/Card";
import { formatBillingInterval, formatCurrency, type BillingInterval } from "./BillingFormatters";

/** Billing cadence toggled by a pricing plan selector. */
export type PricingInterval = Extract<BillingInterval, "month" | "year">;

/** Subscription plan displayed by {@link PricingPlans}. */
export interface PricingPlan {
    /** Stable plan identifier used for selection state. */
    id: string;
    /** Plan name shown as the card heading. */
    name: string;
    /** Short description under the plan name. */
    description?: React.ReactNode;
    /** Price per month in major currency units. */
    monthlyPrice: number;
    /** Total price per year in major currency units. Defaults to 12× monthlyPrice. */
    annualPrice?: number;
    /** ISO 4217 currency override for this plan. */
    currency?: string;
    /** Feature bullets rendered with check icons. */
    features?: React.ReactNode[];
    /** Highlights the plan with a recommended border and badge. */
    recommended?: boolean;
    /** Optional custom badge content rendered beside the plan name. */
    badge?: React.ReactNode;
    /** Call-to-action label. Defaults to `"Choose plan"` or `"Selected"`. */
    ctaLabel?: string;
    /** Disables plan selection. */
    disabled?: boolean;
    /** Optional fine print under the plan price. */
    footnote?: React.ReactNode;
}

export interface PricingPlanCardProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title" | "onSelect"
> {
    /** Plan to render. */
    plan: PricingPlan;
    /** Active billing interval used to resolve the price. */
    interval: PricingInterval;
    /** Default currency code. Defaults to `"USD"`. */
    currency?: string;
    /** Locale used for currency formatting. Defaults to `"en-US"`. */
    locale?: string;
    /** Whether this plan is currently selected. */
    selected?: boolean;
    /** Called when the plan is selected. */
    onSelect?: (plan: PricingPlan, interval: PricingInterval) => void;
}

const planCardVariants = cva(
    "relative flex h-full flex-col transition-shadow data-[selected=true]:ring-2 data-[selected=true]:ring-primary-500",
    {
        variants: {
            recommended: {
                true: "border-primary-500 shadow-medium",
                false: "",
            },
        },
        defaultVariants: {
            recommended: false,
        },
    },
);

/**
 * Individual subscription plan card with interval-aware pricing, feature list,
 * recommended treatment, and selection state.
 */
const PricingPlanCard = React.forwardRef<HTMLDivElement, PricingPlanCardProps>(
    (
        {
            plan,
            interval,
            currency = "USD",
            locale = "en-US",
            selected = false,
            onSelect,
            className,
            ...props
        },
        ref,
    ) => {
        const resolvedCurrency = plan.currency ?? currency;
        const resolvedPrice =
            interval === "year" ? (plan.annualPrice ?? plan.monthlyPrice * 12) : plan.monthlyPrice;
        const label = plan.ctaLabel ?? (selected ? "Selected" : "Choose plan");
        const badge = plan.badge ?? (plan.recommended ? "Recommended" : null);

        return (
            <Card
                ref={ref}
                variant={plan.recommended ? "elevated" : "default"}
                padding="none"
                data-selected={selected || undefined}
                data-recommended={plan.recommended || undefined}
                className={cn(planCardVariants({ recommended: plan.recommended }), className)}
                {...props}
            >
                <CardHeader className="gap-2 p-6 pb-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="space-y-1">
                            <CardTitle>{plan.name}</CardTitle>
                            {plan.description ? (
                                <CardDescription>{plan.description}</CardDescription>
                            ) : null}
                        </div>
                        {badge ? (
                            <Badge variant={plan.recommended ? "default" : "secondary"}>
                                {badge}
                            </Badge>
                        ) : null}
                    </div>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-5 px-6 pb-6">
                    <div className="space-y-1">
                        <p className="flex flex-wrap items-baseline gap-1">
                            <span className="text-4xl font-bold tracking-tight text-foreground">
                                {formatCurrency(resolvedPrice, {
                                    currency: resolvedCurrency,
                                    locale,
                                })}
                            </span>
                            <span className="text-sm text-muted-foreground">
                                / {formatBillingInterval(interval)}
                            </span>
                        </p>
                        {interval === "year" ? (
                            <p className="text-xs text-muted-foreground">Billed annually</p>
                        ) : null}
                        {plan.footnote ? (
                            <p className="text-xs text-muted-foreground">{plan.footnote}</p>
                        ) : null}
                    </div>
                    {plan.features && plan.features.length > 0 ? (
                        <ul className="space-y-2">
                            {plan.features.map((feature, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2 text-sm text-foreground"
                                >
                                    <Check
                                        aria-hidden="true"
                                        className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
                                    />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    ) : null}
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                    <Button
                        type="button"
                        fullWidth
                        priority={plan.recommended ? "primary" : "secondary"}
                        aria-pressed={selected}
                        disabled={plan.disabled}
                        onClick={() => onSelect?.(plan, interval)}
                    >
                        {label}
                    </Button>
                </CardFooter>
            </Card>
        );
    },
);
PricingPlanCard.displayName = "PricingPlanCard";

export interface PricingPlansProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "title" | "defaultValue"
> {
    /** Plans to display in a responsive grid. */
    plans: PricingPlan[];
    /** Controlled billing interval. */
    interval?: PricingInterval;
    /** Initial interval for uncontrolled usage. Defaults to `"month"`. */
    defaultInterval?: PricingInterval;
    /** Called when the billing interval changes. */
    onIntervalChange?: (interval: PricingInterval) => void;
    /** Controlled selected plan id. */
    selectedPlanId?: string | null;
    /** Initial selected plan id for uncontrolled usage. */
    defaultSelectedPlanId?: string | null;
    /** Called when a plan is selected. */
    onPlanSelect?: (plan: PricingPlan, interval: PricingInterval) => void;
    /** Default currency for plans without a currency. Defaults to `"USD"`. */
    currency?: string;
    /** Locale used for price formatting. Defaults to `"en-US"`. */
    locale?: string;
    /** Optional section heading. */
    title?: React.ReactNode;
    /** Optional supporting copy under the heading. */
    description?: React.ReactNode;
    /** Shows the monthly/annual toggle. Defaults to `true`. */
    showIntervalToggle?: boolean;
    /** Accessible label for the plan grid. Defaults to `"Pricing plans"`. */
    ariaLabel?: string;
    /** Accessible label for the interval toggle. Defaults to `"Billing interval"`. */
    intervalAriaLabel?: string;
    /** Monthly toggle label. Defaults to `"Monthly"`. */
    monthlyLabel?: string;
    /** Annual toggle label. Defaults to `"Annual"`. */
    annualLabel?: string;
}

function calculateMaxAnnualSavings(plans: PricingPlan[]): number {
    let highest = 0;
    for (const plan of plans) {
        if (plan.annualPrice === undefined || plan.monthlyPrice <= 0) {
            continue;
        }
        const fullPrice = plan.monthlyPrice * 12;
        if (fullPrice <= 0) {
            continue;
        }
        const savings = Math.round((1 - plan.annualPrice / fullPrice) * 100);
        if (savings > highest) {
            highest = savings;
        }
    }
    return highest;
}

/**
 * Subscription plan selector with a monthly/annual billing toggle, optional
 * controlled selection, and responsive plan cards.
 */
const PricingPlans = React.forwardRef<HTMLDivElement, PricingPlansProps>(
    (
        {
            plans,
            interval,
            defaultInterval = "month",
            onIntervalChange,
            selectedPlanId,
            defaultSelectedPlanId = null,
            onPlanSelect,
            currency = "USD",
            locale = "en-US",
            title,
            description,
            showIntervalToggle = true,
            ariaLabel = "Pricing plans",
            intervalAriaLabel = "Billing interval",
            monthlyLabel = "Monthly",
            annualLabel = "Annual",
            className,
            ...props
        },
        ref,
    ) => {
        const [internalInterval, setInternalInterval] =
            React.useState<PricingInterval>(defaultInterval);
        const [internalSelectedPlanId, setInternalSelectedPlanId] = React.useState<string | null>(
            defaultSelectedPlanId,
        );
        const activeInterval = interval ?? internalInterval;
        const selectedId = selectedPlanId !== undefined ? selectedPlanId : internalSelectedPlanId;
        const maxSavings = calculateMaxAnnualSavings(plans);
        const intervalOptions = [
            ["month", monthlyLabel],
            ["year", annualLabel],
        ] as const;
        const intervalButtonRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

        const handleIntervalChange = (nextInterval: PricingInterval) => {
            if (interval === undefined) {
                setInternalInterval(nextInterval);
            }
            onIntervalChange?.(nextInterval);
        };

        const handleIntervalKeyDown = (
            event: React.KeyboardEvent<HTMLButtonElement>,
            index: number,
        ) => {
            let nextIndex: number | null = null;
            if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                nextIndex = (index + 1) % intervalOptions.length;
            } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                nextIndex = (index - 1 + intervalOptions.length) % intervalOptions.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = intervalOptions.length - 1;
            }

            if (nextIndex === null) {
                return;
            }

            const nextOption = intervalOptions[nextIndex];
            if (!nextOption) {
                return;
            }

            event.preventDefault();
            handleIntervalChange(nextOption[0]);
            intervalButtonRefs.current[nextIndex]?.focus();
        };

        const handleSelect = (plan: PricingPlan, nextInterval: PricingInterval) => {
            if (selectedPlanId === undefined) {
                setInternalSelectedPlanId(plan.id);
            }
            onPlanSelect?.(plan, nextInterval);
        };

        return (
            <div ref={ref} className={cn("space-y-6", className)} {...props}>
                {title || description ? (
                    <div className="space-y-2 text-center">
                        {title ? (
                            <h2 className="text-2xl font-bold tracking-tight text-foreground">
                                {title}
                            </h2>
                        ) : null}
                        {description ? (
                            <p className="mx-auto max-w-2xl text-sm text-muted-foreground">
                                {description}
                            </p>
                        ) : null}
                    </div>
                ) : null}
                {showIntervalToggle ? (
                    <div
                        role="radiogroup"
                        aria-label={intervalAriaLabel}
                        className="flex flex-wrap items-center justify-center gap-3"
                    >
                        <div className="inline-flex rounded-lg border border-border bg-surface-muted p-1">
                            {intervalOptions.map(([value, label], index) => {
                                const isActive = activeInterval === value;
                                return (
                                    <button
                                        key={value}
                                        ref={(node) => {
                                            intervalButtonRefs.current[index] = node;
                                        }}
                                        type="button"
                                        role="radio"
                                        aria-checked={isActive}
                                        tabIndex={isActive ? 0 : -1}
                                        className={cn(
                                            "rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                                            isActive
                                                ? "bg-surface text-foreground shadow-sm"
                                                : "text-muted-foreground hover:text-foreground",
                                        )}
                                        onClick={() => handleIntervalChange(value)}
                                        onKeyDown={(event) => handleIntervalKeyDown(event, index)}
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                        {maxSavings > 0 ? (
                            <Badge variant="success" className="bg-[var(--ui-color-success-fill)]">
                                Save up to {maxSavings}%
                            </Badge>
                        ) : null}
                    </div>
                ) : null}
                <div
                    role="list"
                    aria-label={ariaLabel}
                    className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                    {plans.map((plan) => (
                        <div key={plan.id} role="listitem" className="h-full">
                            <PricingPlanCard
                                plan={plan}
                                interval={activeInterval}
                                currency={currency}
                                locale={locale}
                                selected={selectedId === plan.id}
                                onSelect={handleSelect}
                            />
                        </div>
                    ))}
                </div>
            </div>
        );
    },
);
PricingPlans.displayName = "PricingPlans";

export { PricingPlans, PricingPlanCard, planCardVariants };
