import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Button, Stepper } from "@repo/ui";

const meta = {
    title: "Primitives/Stepper",
    component: Stepper,
    parameters: {
        status: componentMeta.status.Stepper,
        layout: "centered",
    },
    args: {
        steps: [
            { id: "one", label: "Step one" },
            { id: "two", label: "Step two" },
        ],
        currentStep: 0,
    },
} satisfies Meta<typeof Stepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
    { id: "account", label: "Account", description: "Create your login" },
    { id: "workspace", label: "Workspace", description: "Name your team" },
    { id: "billing", label: "Billing", description: "Add a payment method" },
];

function InteractiveStepper() {
    const [step, setStep] = React.useState(1);

    return (
        <div className="w-[44rem] space-y-6">
            <Stepper steps={steps} currentStep={step} onStepChange={setStep} />
            <div className="flex gap-2">
                <Button
                    priority="secondary"
                    disabled={step <= 0}
                    onClick={() => setStep((current) => current - 1)}
                >
                    Back
                </Button>
                <Button
                    disabled={step >= steps.length - 1}
                    onClick={() => setStep((current) => current + 1)}
                >
                    Next
                </Button>
            </div>
        </div>
    );
}

export const Interactive: Story = {
    render: () => <InteractiveStepper />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button", { name: /Workspace/ })).toHaveAttribute(
            "aria-current",
            "step",
        );
        await userEvent.click(canvas.getByRole("button", { name: "Next" }));
        await expect(canvas.getByRole("button", { name: /Billing/ })).toHaveAttribute(
            "aria-current",
            "step",
        );
    },
};

export const VerticalWithError: Story = {
    render: () => (
        <div className="w-80">
            <Stepper
                orientation="vertical"
                currentStep={1}
                steps={[
                    { id: "import", label: "Import data", status: "complete" },
                    { id: "validate", label: "Validate rows", status: "error" },
                    { id: "publish", label: "Publish", status: "upcoming" },
                ]}
            />
        </div>
    ),
};
