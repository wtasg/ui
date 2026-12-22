import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { PaymentStatusAlert } from "@repo/ui";

const meta = {
    title: "Billing/PaymentStatusAlert",
    component: PaymentStatusAlert,
    parameters: {
        status: componentMeta.status.PaymentStatusAlert,
        layout: "centered",
    },
    args: {
        status: "succeeded",
    },
} satisfies Meta<typeof PaymentStatusAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Succeeded: Story = {
    render: () => (
        <div className="w-[30rem]">
            <PaymentStatusAlert status="succeeded" paymentId="pi_3N4xExample" />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("status")).toBeVisible();
        await expect(canvas.getByText("Payment successful")).toBeVisible();
    },
};

export const FailedWithRetry: Story = {
    render: () => (
        <div className="w-[30rem]">
            <PaymentStatusAlert status="failed" onRetry={() => undefined} />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("alert")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    },
};

export const AllStatuses: Story = {
    render: () => (
        <div className="w-[30rem] space-y-3">
            <PaymentStatusAlert status="processing" />
            <PaymentStatusAlert status="requires_action" />
            <PaymentStatusAlert status="canceled" />
        </div>
    ),
};
