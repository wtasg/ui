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

    it("supports Shift+click range selection without overwriting", () => {
        const onSelectedRowIdsChange = vi.fn();
        render(
            <DataGrid
                columns={columns}
                data={rows}
                rowKey="id"
                selectable
                onSelectedRowIdsChange={onSelectedRowIdsChange}
            />,
        );

        fireEvent.click(screen.getByRole("checkbox", { name: "Select row u1" }));
        fireEvent.click(screen.getByRole("checkbox", { name: "Select row u3" }), {
            shiftKey: true,
        });

        expect(onSelectedRowIdsChange).toHaveBeenLastCalledWith(
            ["u1", "u2", "u3"],
            expect.arrayContaining([
                expect.objectContaining({ id: "u1" }),
                expect.objectContaining({ id: "u2" }),
                expect.objectContaining({ id: "u3" }),
            ]),
        );
    });

    it("keeps uncontrolled fields interactive when state is partially controlled", () => {
        render(
            <DataGrid columns={columns} data={rows} rowKey="id" state={{ density: "compact" }} />,
        );

        expect(document.querySelector("[data-data-grid]")?.getAttribute("data-density")).toBe(
            "compact",
        );

        // Sorting still works even though density is controlled
        fireEvent.click(screen.getByRole("button", { name: "Sort by Seats" }));
        const bodyRows = screen.getAllByRole("row").slice(1);
        expect(bodyRows[0]?.textContent).toContain("Alan Turing");

        // Column filter still works
        fireEvent.change(screen.getByLabelText("Filter by Role"), { target: { value: "Editor" } });
        expect(screen.getByText("Grace Hopper")).toBeTruthy();
        expect(screen.queryByText("Ada Lovelace")).toBeNull();
    });

    it("computes cumulative pinned offset when selectable and pinned: 'start'", () => {
        render(<DataGrid columns={columns} data={rows} rowKey="id" selectable />);

        const nameHeader = screen.getByRole("columnheader", { name: /Name/i });
        expect(nameHeader.style.insetInlineStart).toBe("40px");
    });

    it("keeps virtualized rows visible after scrolling down and filtering", () => {
        const manyRows: UserRow[] = Array.from({ length: 100 }, (_, i) => ({
            id: `row-${i}`,
            name: i < 2 ? `Special ${i}` : `User ${i}`,
            role: i < 2 ? "Admin" : "Viewer",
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

        const scroller = document.querySelector("[data-data-grid] .overflow-auto")!;
        fireEvent.scroll(scroller, { target: { scrollTop: 3200 } });

        fireEvent.change(screen.getByLabelText("Filter by Role"), { target: { value: "Admin" } });
        expect(screen.getByText("Special 0")).toBeTruthy();
        expect(screen.getByText("Special 1")).toBeTruthy();
        expect(screen.queryByText("No matching rows")).toBeNull();
    });

    it("uses original data index consistently for function-based rowKey across pages", () => {
        const onSelectedRowIdsChange = vi.fn();
        render(
            <DataGrid
                columns={columns}
                data={rows}
                rowKey={(_row, i) => `idx-${i}`}
                selectable
                defaultState={{ pagination: { page: 2, pageSize: 2 } }}
                onSelectedRowIdsChange={onSelectedRowIdsChange}
            />,
        );

        // Page 2 contains rows[2] (Margaret) and rows[3] (Alan)
        fireEvent.click(screen.getByRole("checkbox", { name: "Select row idx-2" }));
        expect(onSelectedRowIdsChange).toHaveBeenLastCalledWith(
            ["idx-2"],
            [expect.objectContaining({ id: "u3" })],
        );
    });

    it("supports multi-select, date-range, custom filter slots, and getRowId alias", () => {
        interface EventRow {
            id: string;
            name: string;
            role: string;
            createdAt: string;
        }
        const events: EventRow[] = [
            { id: "e1", name: "Alpha", role: "Admin", createdAt: "2026-01-10" },
            { id: "e2", name: "Beta", role: "Editor", createdAt: "2026-06-01T14:30:00Z" },
            { id: "e3", name: "Gamma", role: "Viewer", createdAt: "2026-11-20" },
        ];
        const eventCols: DataGridColumn<EventRow>[] = [
            {
                key: "name",
                header: "Name",
                filter: {
                    type: "custom",
                    renderFilter: ({ value, onChange }) => (
                        <input
                            aria-label="Custom name filter"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                        />
                    ),
                },
            },
            {
                key: "role",
                header: "Role",
                filter: {
                    type: "multi-select",
                    options: [
                        { label: "Admin", value: "Admin" },
                        { label: "Editor", value: "Editor" },
                        { label: "Viewer", value: "Viewer" },
                    ],
                },
            },
            {
                key: "createdAt",
                header: "Created",
                filter: { type: "date-range" },
            },
        ];

        render(
            <DataGrid
                columns={eventCols}
                data={events}
                rowKey="id"
                getRowId={(r) => `gid-${r.id}`}
                defaultState={{
                    filters: { role: "Admin,Editor", createdAt: "2026-01-01..2026-06-01" },
                }}
                selectable
            />,
        );

        expect(screen.getByText("Alpha")).toBeTruthy();
        expect(screen.getByText("Beta")).toBeTruthy();
        expect(screen.queryByText("Gamma")).toBeNull();
        expect(screen.getByRole("checkbox", { name: "Select row gid-e1" })).toBeTruthy();

        fireEvent.change(screen.getByLabelText("Custom name filter"), {
            target: { value: "Alpha" },
        });
        expect(screen.getByText("Alpha")).toBeTruthy();
        expect(screen.queryByText("Beta")).toBeNull();
    });
});
