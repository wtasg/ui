import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { DataGrid, Badge, type DataGridColumn } from "@repo/ui";

interface AccountRow {
    id: string;
    name: string;
    plan: "Starter" | "Pro" | "Enterprise";
    status: "Active" | "Trial" | "Paused";
    seats: number;
}

const sampleRows: AccountRow[] = [
    { id: "acc-1", name: "Acme Corp", plan: "Enterprise", status: "Active", seats: 120 },
    { id: "acc-2", name: "Northwind", plan: "Pro", status: "Active", seats: 34 },
    { id: "acc-3", name: "Globex", plan: "Starter", status: "Trial", seats: 8 },
    { id: "acc-4", name: "Initech", plan: "Pro", status: "Paused", seats: 19 },
    { id: "acc-5", name: "Umbrella", plan: "Enterprise", status: "Active", seats: 240 },
    { id: "acc-6", name: "Hooli", plan: "Starter", status: "Active", seats: 5 },
];

const columns: DataGridColumn<AccountRow>[] = [
    { key: "name", header: "Account", sortable: true, pinned: "start", hideable: false },
    {
        key: "plan",
        header: "Plan",
        sortable: true,
        filter: {
            type: "select",
            options: [
                { label: "Starter", value: "Starter" },
                { label: "Pro", value: "Pro" },
                { label: "Enterprise", value: "Enterprise" },
            ],
        },
    },
    {
        key: "status",
        header: "Status",
        sortable: true,
        cell: (row) => (
            <Badge
                variant={
                    row.status === "Active"
                        ? "success"
                        : row.status === "Trial"
                          ? "warning"
                          : "secondary"
                }
            >
                {row.status}
            </Badge>
        ),
        filter: {
            type: "select",
            options: [
                { label: "Active", value: "Active" },
                { label: "Trial", value: "Trial" },
                { label: "Paused", value: "Paused" },
            ],
        },
    },
    { key: "seats", header: "Seats", sortable: true, align: "end" },
];

const meta = {
    title: "Primitives/DataGrid",
    component: DataGrid<AccountRow>,
    parameters: {
        status: componentMeta.status.DataGrid,
        layout: "padded",
    },
    args: {
        columns,
        data: sampleRows,
        rowKey: "id",
    },
} satisfies Meta<typeof DataGrid<AccountRow>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        selectable: true,
        bulkActions: [
            {
                id: "export",
                label: "Export CSV",
                onAction: () => undefined,
            },
        ],
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.selectOptions(canvas.getByLabelText("Filter by Plan"), "Enterprise");
        await expect(canvas.getByText("Acme Corp")).toBeVisible();
        await expect(canvas.queryByText("Globex")).not.toBeInTheDocument();
        await userEvent.click(canvas.getByRole("button", { name: /Clear filters/i }));
        await expect(canvas.getByText("Globex")).toBeVisible();
    },
};

export const CompactDensity: Story = {
    args: {
        defaultState: { density: "compact", pagination: { page: 1, pageSize: 4 } },
    },
};
