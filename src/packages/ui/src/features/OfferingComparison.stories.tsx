import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import { Check } from "lucide-react";
import componentMeta from "../component-meta.json";
import {
    Badge,
    Button,
    Container,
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
    Section,
    Text,
    type OfferingCardAction,
    type OfferingComparisonProps,
} from "@repo/ui";

const meta = {
    title: "Features/Offering Comparison",
    component: OfferingComparison,
    subcomponents: {
        OfferingCard,
        OfferingCardMedia,
        OfferingCardBody,
        OfferingCardFooter,
        OfferingCardActions,
    },
    parameters: {
        status: componentMeta.status.OfferingComparison,
        layout: "fullscreen",
    },
    args: {
        title: "Find the right plan for your team",
        height: "normal",
    },
    argTypes: {
        title: { control: "text" },
        headingAs: {
            control: "select",
            options: ["h1", "h2", "h3", "h4", "h5", "h6"],
        },
        height: {
            control: "select",
            options: ["short", "normal", "long"],
        },
        scrollLabel: { control: "text" },
    },
} satisfies Meta<typeof OfferingComparison>;

export default meta;
type Story = StoryObj<typeof meta>;

interface Plan {
    id: string;
    name: string;
    subtitle: string;
    price: string;
    cadence?: string;
    features: string[];
    recommended?: boolean;
    recommendedLabel?: string | null;
    tag?: string;
    sale?: string;
    media?: boolean;
}

const starterPlan: Plan = {
    id: "starter",
    name: "Starter",
    subtitle: "For individuals getting started.",
    price: "$0",
    cadence: "/ month",
    features: ["One workspace", "Community support", "14-day activity history"],
};
const teamPlan: Plan = {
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
};
const scalePlan: Plan = {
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
};
const enterprisePlan: Plan = {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "For global deployments and procurement.",
    price: "Custom",
    features: ["Everything in Scale", "Custom data residency", "99.99% uptime SLA"],
};
const nonprofitPlan: Plan = {
    id: "nonprofit",
    name: "Nonprofit",
    subtitle: "For mission-driven organizations.",
    price: "$12",
    cadence: "/ seat / month",
    features: ["Everything in Team", "Discounted seats", "Grant application assistance"],
};

const plans: Plan[] = [starterPlan, teamPlan, scalePlan, enterprisePlan, nonprofitPlan];

type ShowcaseArgs = Pick<OfferingComparisonProps, "title" | "headingAs" | "height" | "scrollLabel">;

function showcaseArgs(args: ShowcaseArgs): ShowcaseArgs {
    return {
        title: args.title,
        headingAs: args.headingAs,
        height: args.height,
        scrollLabel: args.scrollLabel,
    };
}

interface PlanShowcaseProps extends ShowcaseArgs {
    items: Plan[];
    minimal?: boolean;
    showOverlays?: boolean;
}

function PlanShowcase({
    items,
    height = "normal",
    title = "Find the right plan for your team",
    headingAs,
    scrollLabel,
    minimal = false,
    showOverlays = false,
}: PlanShowcaseProps) {
    const [selected, setSelected] = React.useState<Plan | null>(null);
    const [accepted, setAccepted] = React.useState<string | null>(null);

    return (
        <Section
            spacing="lg"
            background="muted"
            className="flex min-h-screen items-center justify-center"
        >
            <Container size="xl" className="space-y-8 py-8">
                <OfferingComparison
                    title={title}
                    headingAs={headingAs}
                    height={height}
                    scrollLabel={minimal ? (scrollLabel ?? "Compare add-ons") : scrollLabel}
                >
                    {items.map((plan) => {
                        const actions: OfferingCardAction[] = minimal
                            ? [
                                  {
                                      id: `${plan.id}-guide`,
                                      kind: "link",
                                      label: "Read the guide",
                                      href: "#offering-comparison-guide",
                                  },
                                  {
                                      id: `${plan.id}-accept`,
                                      kind: "action",
                                      label: "Add to workspace",
                                      emphasis: "primary",
                                      onSelect: () => setAccepted(plan.name),
                                  },
                              ]
                            : [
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
                            <OfferingCard
                                key={plan.id}
                                recommended={plan.recommended}
                                recommendedLabel={plan.recommendedLabel}
                            >
                                {showOverlays && plan.tag ? (
                                    <Badge className="absolute start-4 top-4 z-10">
                                        {plan.tag}
                                    </Badge>
                                ) : null}
                                {showOverlays && plan.sale ? (
                                    <div className="pointer-events-none absolute -end-12 top-5 z-10 w-44 rotate-45 bg-red-600 py-1 text-center text-xs font-semibold tracking-wide text-white uppercase shadow-soft">
                                        {plan.sale}
                                    </div>
                                ) : null}

                                {plan.media ? (
                                    <OfferingCardMedia>
                                        <img
                                            src="/sample.png"
                                            alt=""
                                            className="h-40 w-full bg-primary-50 object-cover dark:bg-primary-950"
                                        />
                                    </OfferingCardMedia>
                                ) : null}

                                <OfferingCardBody>
                                    {!minimal && plan.tag && !showOverlays ? (
                                        <Badge size="sm" className="w-fit">
                                            {plan.tag}
                                        </Badge>
                                    ) : null}
                                    <div className="space-y-1.5">
                                        <Heading
                                            as="h3"
                                            size="sm"
                                            className="text-2xl font-semibold"
                                        >
                                            {plan.name}
                                        </Heading>
                                        {!minimal || plan.id !== "nonprofit" ? (
                                            <Text color="muted" size="sm">
                                                {plan.subtitle}
                                            </Text>
                                        ) : null}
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
                                    {!minimal ? (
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
                                    ) : plan.sale ? (
                                        <Text color="muted" size="sm">
                                            {plan.sale}
                                        </Text>
                                    ) : null}
                                </OfferingCardBody>

                                <OfferingCardFooter>
                                    <OfferingCardActions actions={actions} />
                                </OfferingCardFooter>
                            </OfferingCard>
                        );
                    })}
                </OfferingComparison>

                {!minimal ? (
                    <p role="status" className="text-sm text-neutral-600 dark:text-neutral-300">
                        {accepted
                            ? `${accepted} is now the selected plan.`
                            : "No plan selected yet."}
                    </p>
                ) : null}
            </Container>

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
                            This dialog is owned by the consumer. The card action only supplies the
                            trigger and the info cue.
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
        </Section>
    );
}

export const Default: Story = {
    render: (args) => (
        <PlanShowcase items={[starterPlan, teamPlan, scalePlan]} {...showcaseArgs(args)} />
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const region = canvas.getByRole("region", {
            name: "Find the right plan for your team",
        });
        const recommendedCard = region.querySelector<HTMLElement>('[data-recommended="true"]');

        await expect(within(region).getByText("Recommended")).toBeInTheDocument();
        await expect(recommendedCard).not.toBeNull();
        if (!recommendedCard) {
            return;
        }

        const recommended = within(recommendedCard);
        const learnMore = recommended.getByRole("button", { name: "Learn more" });

        await expect(learnMore).toHaveAttribute("aria-haspopup", "dialog");
        await userEvent.click(learnMore);
        await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
        await expect(screen.getByRole("heading", { name: "Team plan details" })).toBeVisible();

        await userEvent.click(screen.getByRole("button", { name: "Close details" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());

        await userEvent.click(recommended.getByRole("button", { name: "Accept plan" }));
        await expect(canvas.getByRole("status")).toHaveTextContent(
            "Team is now the selected plan.",
        );
    },
};

export const Short: Story = {
    args: { height: "short" },
    render: (args) => (
        <PlanShowcase items={[starterPlan, teamPlan, scalePlan]} {...showcaseArgs(args)} />
    ),
};

export const Long: Story = {
    args: { height: "long" },
    render: (args) => (
        <PlanShowcase
            items={[
                { ...starterPlan, media: true },
                { ...teamPlan, media: true },
                { ...scalePlan, media: true },
            ]}
            {...showcaseArgs(args)}
        />
    ),
};

export const TwoOfferings: Story = {
    args: { title: "Pick a workspace" },
    render: (args) => <PlanShowcase items={[starterPlan, teamPlan]} {...showcaseArgs(args)} />,
};

export const FiveOfferings: Story = {
    args: { title: "Compare every plan", height: "short" },
    render: (args) => <PlanShowcase items={plans} {...showcaseArgs(args)} />,
};

export const OverlaysAndMedia: Story = {
    args: { title: "Plans for every stage" },
    render: (args) => (
        <PlanShowcase
            items={[
                starterPlan,
                { ...teamPlan, media: true, sale: "Save 20%" },
                { ...scalePlan, media: true },
            ]}
            showOverlays
            {...showcaseArgs(args)}
        />
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText("Most popular")).toBeVisible();
        await expect(canvas.getByText("Recommended")).toBeInTheDocument();
    },
};

export const LocalizedRecommendedLabel: Story = {
    args: { title: "Wählen Sie den passenden Tarif" },
    render: (args) => (
        <PlanShowcase
            items={[
                starterPlan,
                { ...teamPlan, recommendedLabel: "Empfohlen", tag: "Beliebt" },
                scalePlan,
            ]}
            {...showcaseArgs(args)}
        />
    ),
    play: async ({ canvasElement }) => {
        await expect(within(canvasElement).getByText("Empfohlen")).toBeInTheDocument();
    },
};

export const MinimalCards: Story = {
    args: { title: "Add-ons", height: "short" },
    render: (args) => (
        <PlanShowcase
            items={[
                { ...starterPlan, media: true },
                { ...teamPlan, sale: "Includes a dedicated onboarding session." },
                nonprofitPlan,
            ]}
            minimal
            {...showcaseArgs(args)}
        />
    ),
};
