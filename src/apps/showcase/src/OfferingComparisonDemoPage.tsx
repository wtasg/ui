import * as React from "react";
import { Check } from "lucide-react";
import {
    Badge,
    Button,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Heading,
    Icon,
    OfferingCard,
    OfferingCardActions,
    OfferingCardBody,
    OfferingCardFooter,
    OfferingCardMedia,
    OfferingComparison,
    Text,
    type OfferingCardAction,
    type OfferingComparisonHeight,
} from "@wtasnorg/ui";

export interface OfferingComparisonDemoPageProps {
    renderCodeBlock: (code: string, label: string) => React.ReactNode;
}

interface DemoPlan {
    id: string;
    name: string;
    subtitle: string;
    price: string;
    cadence?: string;
    features: string[];
    recommended?: boolean;
    tag?: string;
    media?: string;
}

const plans: DemoPlan[] = [
    {
        id: "starter",
        name: "Starter",
        subtitle: "For individuals getting started.",
        price: "$0",
        cadence: "/ month",
        features: ["One workspace", "Community support", "14-day activity history"],
    },
    {
        id: "team",
        name: "Team",
        subtitle: "For growing teams that need to move together.",
        price: "$24",
        cadence: "/ seat / month",
        features: [
            "Unlimited workspaces",
            "Priority support",
            "Unlimited activity history",
            "Shared templates and approvals",
        ],
        recommended: true,
        tag: "Most popular",
        media: "Built for teams",
    },
    {
        id: "scale",
        name: "Scale",
        subtitle: "For organizations with advanced controls.",
        price: "Custom",
        features: [
            "Everything in Team",
            "SAML SSO and SCIM",
            "Audit logs and retention controls",
            "Dedicated success manager",
        ],
        media: "Enterprise controls",
    },
    {
        id: "enterprise",
        name: "Enterprise",
        subtitle: "For global deployments and procurement.",
        price: "Custom",
        features: ["Everything in Scale", "Custom data residency", "99.99% uptime SLA"],
    },
    {
        id: "nonprofit",
        name: "Nonprofit",
        subtitle: "For mission-driven organizations.",
        price: "$12",
        cadence: "/ seat / month",
        features: ["Everything in Team", "Discounted seats", "Grant application assistance"],
    },
];

const heightOptions: Array<{ value: OfferingComparisonHeight; label: string; px: number }> = [
    { value: "short", label: "Short", px: 500 },
    { value: "normal", label: "Normal", px: 700 },
    { value: "long", label: "Long", px: 900 },
];

const countOptions = [2, 3, 5] as const;
type DemoCount = (typeof countOptions)[number];

export default function OfferingComparisonDemoPage({
    renderCodeBlock,
}: OfferingComparisonDemoPageProps) {
    const [height, setHeight] = React.useState<OfferingComparisonHeight>("normal");
    const [count, setCount] = React.useState<DemoCount>(3);
    const [selected, setSelected] = React.useState<DemoPlan | null>(null);
    const [accepted, setAccepted] = React.useState<string | null>(null);

    const visiblePlans = plans.slice(0, count);

    const exampleCode = `<OfferingComparison title="Compare plans for your team" height="${height}">
  <OfferingCard recommended>
    <OfferingCardBody>
      <h3>Team</h3>
      <p>$24 per seat / month</p>
    </OfferingCardBody>
    <OfferingCardFooter>
      <OfferingCardActions
        actions={[
          { id: "docs", kind: "link", label: "API docs", href: "#/component/OfferingComparison" },
          { id: "details", kind: "popup", label: "Learn more", onSelect: () => setDetailsOpen(true) },
          { id: "accept", kind: "action", label: "Accept plan", emphasis: "primary", onSelect: () => acceptPlan("Team") },
        ]}
      />
    </OfferingCardFooter>
  </OfferingCard>
</OfferingComparison>`;

    return (
        <div className="space-y-8 pb-16">
            <div className="space-y-3">
                <p className="text-xs font-bold tracking-[0.2em] text-primary-700 uppercase">
                    Live demo
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                    Offering comparison playground
                </h2>
                <p className="max-w-3xl text-base leading-relaxed text-neutral-600">
                    Compare two, three, or five offerings in a horizontally scrolling row. The group
                    owns the minimum card height, every card stretches to match the tallest card,
                    and only the card track scrolls—never the card content.
                </p>
            </div>

            <div className="flex flex-wrap items-start gap-6">
                <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                        Minimum card height
                    </legend>
                    <div className="flex flex-wrap gap-2">
                        {heightOptions.map((option) => (
                            <Button
                                key={option.value}
                                type="button"
                                size="sm"
                                priority={height === option.value ? "primary" : "secondary"}
                                aria-pressed={height === option.value}
                                onClick={() => setHeight(option.value)}
                            >
                                {option.label} ({option.px}px)
                            </Button>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="space-y-2">
                    <legend className="text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                        Number of offerings
                    </legend>
                    <div className="flex flex-wrap gap-2">
                        {countOptions.map((option) => (
                            <Button
                                key={option}
                                type="button"
                                size="sm"
                                priority={count === option ? "primary" : "secondary"}
                                aria-pressed={count === option}
                                onClick={() => setCount(option)}
                            >
                                {option} plans
                            </Button>
                        ))}
                    </div>
                </fieldset>
            </div>

            <OfferingComparison title="Compare plans for your team" height={height}>
                {visiblePlans.map((plan) => {
                    const actions: OfferingCardAction[] = [
                        {
                            id: `${plan.id}-docs`,
                            kind: "link",
                            label: "API docs",
                            href: "#/component/OfferingComparison",
                        },
                        {
                            id: `${plan.id}-details`,
                            kind: "popup",
                            label: "Learn more",
                            onSelect: () => setSelected(plan),
                        },
                        {
                            id: `${plan.id}-accept`,
                            kind: "action",
                            label: "Accept plan",
                            emphasis: "primary",
                            onSelect: () => setAccepted(plan.name),
                        },
                    ];

                    return (
                        <OfferingCard key={plan.id} recommended={plan.recommended}>
                            {plan.media ? (
                                <OfferingCardMedia>
                                    <div className="flex h-28 items-center justify-center bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 px-6 text-center text-sm font-semibold tracking-wide text-white uppercase">
                                        {plan.media}
                                    </div>
                                </OfferingCardMedia>
                            ) : null}

                            <OfferingCardBody>
                                {plan.tag ? (
                                    <Badge size="sm" className="w-fit">
                                        {plan.tag}
                                    </Badge>
                                ) : null}
                                <div className="space-y-1.5">
                                    <Heading as="h3" size="sm" className="text-2xl font-semibold">
                                        {plan.name}
                                    </Heading>
                                    <Text color="muted" size="sm">
                                        {plan.subtitle}
                                    </Text>
                                </div>
                                <div className="flex items-baseline gap-1.5">
                                    <span className="text-4xl font-bold tracking-tight">
                                        {plan.price}
                                    </span>
                                    {plan.cadence ? (
                                        <Text as="span" color="muted" size="sm">
                                            {plan.cadence}
                                        </Text>
                                    ) : null}
                                </div>
                                <ul className="space-y-2.5">
                                    {plan.features.map((feature) => (
                                        <li
                                            key={feature}
                                            className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-neutral-300"
                                        >
                                            <Icon
                                                icon={Check}
                                                className="mt-0.5 h-4 w-4 text-primary-600 dark:text-primary-400"
                                            />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </OfferingCardBody>

                            <OfferingCardFooter>
                                <OfferingCardActions actions={actions} />
                            </OfferingCardFooter>
                        </OfferingCard>
                    );
                })}
            </OfferingComparison>

            <p role="status" className="text-sm text-neutral-600">
                {accepted ? `${accepted} is now the selected plan.` : "No plan selected yet."}
            </p>

            <Dialog
                open={selected !== null}
                onOpenChange={(open) => {
                    if (!open) {
                        setSelected(null);
                    }
                }}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{selected?.name} plan details</DialogTitle>
                        <DialogDescription>
                            The popup card action only supplies the trigger and info cue. The
                            showcase owns this dialog and its open state.
                        </DialogDescription>
                    </DialogHeader>
                    <ul className="space-y-2 text-sm">
                        {selected?.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button priority="secondary">Close details</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {renderCodeBlock(exampleCode, "Offering comparison example")}
        </div>
    );
}
