import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Pagination } from "@repo/ui";

const meta = {
    title: "Primitives/Pagination",
    component: Pagination,
    parameters: {
        status: componentMeta.status.Pagination,
        layout: "centered",
    },
    args: {
        page: 1,
        pageCount: 4,
        onPageChange: () => undefined,
    },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

function PaginationDemo() {
    const [page, setPage] = React.useState(4);

    return (
        <div className="space-y-3 text-center">
            <Pagination page={page} pageCount={12} onPageChange={setPage} />
            <p className="text-sm text-neutral-600">Page {page} of 12</p>
        </div>
    );
}

export const Default: Story = {
    render: () => <PaginationDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await expect(canvas.getByRole("button", { name: "Go to page 4" })).toHaveAttribute(
            "aria-current",
            "page",
        );
        await userEvent.click(canvas.getByRole("button", { name: "Go to next page" }));
        await expect(canvas.getByText("Page 5 of 12")).toBeVisible();
    },
};

export const Compact: Story = {
    render: () => (
        <Pagination page={2} pageCount={6} showEdges={false} onPageChange={() => undefined} />
    ),
};
