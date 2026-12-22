import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { PricingPlanCard, PricingPlans, planCardVariants, type PricingPlan } from "@repo/ui";

const plans: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter",
        description: "For individuals getting started.",
        monthlyPrice: 0,
        annualPrice: 0,
        features: ["One workspace", "Community support"],
    },
    {
        id: "team",
        name: "Team",
        description: "For growing teams.",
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

const meta = {
    title: "Billing/PricingPlans",
    component: PricingPlans,
    parameters: {
        status: componentMeta.status.PricingPlans,
        layout: "centered",
    },
    args: {
        plans,
    },
} satisfies Meta<typeof PricingPlans>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="w-[64rem] max-w-full">
            <PricingPlans
                title="Choose a plan"
                description="Switch between monthly and annual billing to compare prices."
                plans={plans}
                defaultSelectedPlanId="team"
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("$24.00")).toBeVisible();
        await expect(canvas.getByText("Save up to 17%")).toBeVisible();

        await userEvent.click(canvas.getByRole("radio", { name: "Annual" }));
        await expect(canvas.getByText("$240.00")).toBeVisible();
        await expect(canvas.getAllByText("Billed annually")).toHaveLength(3);

        const teamCard = canvas.getByRole("heading", { name: "Team" }).closest("[data-selected]");
        await expect(teamCard).not.toBeNull();
        await userEvent.click(canvas.getAllByRole("button", { name: "Choose plan" })[0]!);
        await expect(canvas.getByRole("button", { name: "Selected" })).toHaveAttribute(
            "aria-pressed",
            "true",
        );
    },
};

export const SinglePlanCard: Story = {
    render: () => (
        <div className={planCardVariants({ className: "w-80" })}>
            <PricingPlanCard plan={plans[1]!} interval="year" selected />
        </div>
    ),
};
