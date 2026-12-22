import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    DataTable,
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@repo/ui";

const meta = {
    title: "Primitives/Table",
    component: Table,
    subcomponents: {
        TableHeader,
        TableBody,
        TableFooter,
        TableRow,
        TableHead,
        TableCell,
        TableCaption,
        DataTable,
    },
    parameters: {
        status: componentMeta.status.Table,
        layout: "centered",
    },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const members = [
    { id: "1", name: "Ada Lovelace", role: "Owner", status: "Active" },
    { id: "2", name: "Grace Hopper", role: "Admin", status: "Active" },
    { id: "3", name: "Alan Turing", role: "Member", status: "Invited" },
];

export const BasicTable: Story = {
    render: () => (
        <div className="w-[36rem]">
            <Table>
                <TableCaption>Workspace members</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map((member) => (
                        <TableRow key={member.id}>
                            <TableCell>{member.name}</TableCell>
                            <TableCell>{member.role}</TableCell>
                            <TableCell>{member.status}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={3}>3 members</TableCell>
                    </TableRow>
                </TableFooter>
            </Table>
        </div>
    ),
};

export const SortableDataTable: Story = {
    render: () => (
        <div className="w-[40rem] space-y-4">
            <DataTable
                caption="Team members"
                rowKey="id"
                defaultSort={{ key: "name", direction: "asc" }}
                columns={[
                    { key: "name", header: "Name", sortable: true },
                    { key: "role", header: "Role", sortable: true },
                    {
                        key: "status",
                        header: "Status",
                        align: "end",
                        cell: (row) => (
                            <span className="font-medium text-primary-700">{row.status}</span>
                        ),
                    },
                ]}
                data={members}
                onRowClick={() => undefined}
            />
            <DataTable
                columns={[
                    { key: "name", header: "Name" },
                    { key: "role", header: "Role" },
                ]}
                data={[]}
                rowKey="name"
                emptyState="No members match your filters."
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Sort by Name" }));
        const sortableTable = canvas.getAllByRole("table")[0];
        if (!sortableTable) {
            throw new Error("Expected a sortable table to be rendered.");
        }
        await expect(
            within(sortableTable).getByRole("columnheader", { name: /Name/ }),
        ).toHaveAttribute("aria-sort", "descending");
    },
};

export const LoadingDataTable: Story = {
    render: () => (
        <div className="w-[36rem]">
            <DataTable
                columns={[
                    { key: "name", header: "Name" },
                    { key: "role", header: "Role" },
                ]}
                data={[]}
                rowKey="name"
                loading
            />
        </div>
    ),
};
