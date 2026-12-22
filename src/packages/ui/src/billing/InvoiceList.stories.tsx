import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { InvoiceList, type InvoiceRecord } from "@repo/ui";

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
    {
        id: "in_001",
        date: "2026-10-01",
        amount: 96,
        status: "void",
    },
];

const meta = {
    title: "Billing/InvoiceList",
    component: InvoiceList,
    parameters: {
        status: componentMeta.status.InvoiceList,
        layout: "centered",
    },
    args: {
        invoices,
    },
} satisfies Meta<typeof InvoiceList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="w-[52rem] max-w-full">
            <InvoiceList
                invoices={invoices}
                onDownload={() => undefined}
                onView={() => undefined}
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByText("INV-0042")).toBeVisible();
        await expect(canvas.getByText("Paid")).toBeVisible();
        await expect(canvas.getByRole("link", { name: "Download invoice INV-0042" })).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Download invoice INV-0041" }));
    },
};

export const EmptyAndLoading: Story = {
    render: () => (
        <div className="w-[40rem] space-y-4">
            <InvoiceList invoices={[]} />
            <InvoiceList invoices={invoices} loading />
        </div>
    ),
};
