import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import {
    DataGrid,
    type DataGridColumn,
    type DataGridState,
} from "../../src/packages/ui/src/primitives/DataGrid";

interface UserRow {
    id: string;
    name: string;
    role: string;
    seats: number;
}

const rows: UserRow[] = [
    { id: "u1", name: "Ada Lovelace", role: "Admin", seats: 12 },
    { id: "u2", name: "Grace Hopper", role: "Editor", seats: 8 },
    { id: "u3", name: "Margaret Hamilton", role: "Admin", seats: 20 },
    { id: "u4", name: "Alan Turing", role: "Viewer", seats: 3 },
];

const columns: DataGridColumn<UserRow>[] = [
    {
        key: "name",
        header: "Name",
        sortable: true,
        pinned: "start",
        hideable: false,
    },
    {
        key: "role",
        header: "Role",
        sortable: true,
        filter: {
            type: "select",
            options: [
                { label: "Admin", value: "Admin" },
                { label: "Editor", value: "Editor" },
                { label: "Viewer", value: "Viewer" },
            ],
        },
    },
    {
        key: "seats",
        header: "Seats",
        sortable: true,
        align: "end",
    },
];

describe("DataGrid", () => {
    it("filters via global search and column select filter, and clears filters", () => {
        vi.useFakeTimers();
        render(<DataGrid columns={columns} data={rows} rowKey="id" searchDebounceMs={100} />);

        // Column filter
        fireEvent.change(screen.getByLabelText("Filter by Role"), { target: { value: "Admin" } });
        expect(screen.getByText("Ada Lovelace")).toBeTruthy();
        expect(screen.getByText("Margaret Hamilton")).toBeTruthy();
        expect(screen.queryByText("Grace Hopper")).toBeNull();
        expect(screen.getByText("Role: Admin")).toBeTruthy();

        // Global debounced search
        fireEvent.change(screen.getByLabelText("Search rows..."), { target: { value: "Ada" } });
        act(() => {
            vi.advanceTimersByTime(150);
        });
        expect(screen.getByText("Ada Lovelace")).toBeTruthy();
        expect(screen.queryByText("Margaret Hamilton")).toBeNull();

        // Clear all filters
        fireEvent.click(screen.getByRole("button", { name: /Clear filters/i }));
        expect(screen.getByText("Grace Hopper")).toBeTruthy();
        vi.useRealTimers();
    });

    it("supports sorting, density switching, and selection with bulk actions", () => {
        const onBulkDelete = vi.fn();
        render(
            <DataGrid
                columns={columns}
                data={rows}
                rowKey="id"
                selectable
                bulkActions={[
                    {
                        id: "delete",
                        label: "Delete selected",
                        variant: "danger",
                        onAction: onBulkDelete,
                    },
                ]}
            />,
        );

        // Sort ascending by Seats
        fireEvent.click(screen.getByRole("button", { name: "Sort by Seats" }));
        const bodyRows = screen.getAllByRole("row").slice(1);
        expect(bodyRows[0]?.textContent).toContain("Alan Turing");

        // Switch density
        fireEvent.click(screen.getByRole("button", { name: "compact" }));
        expect(document.querySelector("[data-data-grid]")?.getAttribute("data-density")).toBe(
            "compact",
        );

        // Select row and run bulk action
        fireEvent.click(screen.getByRole("checkbox", { name: "Select row u1" }));
        expect(screen.getByRole("region", { name: "Bulk actions" })).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Delete selected" }));
        expect(onBulkDelete).toHaveBeenCalledTimes(1);
        expect(onBulkDelete.mock.calls[0]?.[1]).toEqual(["u1"]);
    });

    it("emits unified state changes in manual server-side mode", () => {
        const onStateChange = vi.fn<(state: DataGridState) => void>();
        render(
            <DataGrid
                columns={columns}
                data={rows.slice(0, 2)}
                rowKey="id"
                manual
                totalRows={40}
                onStateChange={onStateChange}
                defaultState={{ pagination: { page: 1, pageSize: 10 } }}
            />,
        );

        expect(screen.getByText("40 rows")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Sort by Name" }));
        expect(onStateChange).toHaveBeenCalledWith(
            expect.objectContaining({
                sort: { key: "name", direction: "asc" },
            }),
        );
    });

    it("supports optional client-side row windowing when virtualized", () => {
        const manyRows: UserRow[] = Array.from({ length: 100 }, (_, i) => ({
            id: `row-${i}`,
            name: `User ${i}`,
            role: i % 2 === 0 ? "Admin" : "Editor",
            seats: i,
        }));

        render(
            <DataGrid
                columns={columns}
                data={manyRows}
                rowKey="id"
                showPagination={false}
                virtualized
                estimateRowHeight={40}
                viewportHeight={200}
            />,
        );

        const rendered = screen.getAllByRole("row").length;
        expect(rendered).toBeLessThan(30);
    });
});
