import * as React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    Breadcrumbs,
    DataTable,
    EmptyState,
    PageHeader,
    Pagination,
    StatCard,
    Stepper,
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
    Timeline,
} from "@repo/ui";

describe("Table and DataTable", () => {
    it("renders semantic table primitives with merged classes and refs", () => {
        const tableRef = React.createRef<HTMLTableElement>();

        render(
            <Table
                ref={tableRef}
                data-testid="table"
                containerClassName="overflow-x-auto custom-container"
                className="custom-table"
            >
                <TableCaption>Members</TableCaption>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Role</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell>Ada</TableCell>
                        <TableCell>Owner</TableCell>
                    </TableRow>
                </TableBody>
                <TableFooter>
                    <TableRow>
                        <TableCell colSpan={2}>Total</TableCell>
                    </TableRow>
                </TableFooter>
            </Table>,
        );

        const table = screen.getByTestId("table");
        expect(tableRef.current).toBe(table);
        expect(table.className).toContain("custom-table");
        expect(table.parentElement?.className).toContain("custom-container");
        expect(screen.getByText("Members").tagName).toBe("CAPTION");
        expect(screen.getByText("Total").closest("tfoot")).toBeTruthy();
        expect(screen.getByRole("table")).toBeTruthy();
    });

    it("renders DataTable columns, accessors, alignment, and row keys", () => {
        const rows = [
            { id: "a", name: "Ada", role: "Owner", score: 10 },
            { id: "b", name: "Grace", role: "Admin", score: 20 },
            { name: "Alan", role: "Member", score: 30 },
        ];

        render(
            <DataTable
                data-testid="data-table"
                caption="Team"
                columns={[
                    { key: "name", header: "Name", accessor: "name" },
                    {
                        key: "role",
                        header: "Role",
                        accessor: (row) => <span>role:{row.role}</span>,
                        align: "center",
                        className: "role-cell",
                    },
                    {
                        key: "score",
                        header: "Score",
                        cell: (row, index) => `${row.score}-${index}`,
                        align: "end",
                        headerClassName: "score-header",
                    },
                    { key: "fallback", header: "Fallback", accessor: (row) => row.id },
                ]}
                data={rows}
                rowKey={"id" as keyof (typeof rows)[number]}
                containerClassName="table-shell"
                rowClassName={(row) => (row.score > 20 ? "high-score" : undefined)}
            />,
        );

        expect(screen.getByText("Team").tagName).toBe("CAPTION");
        expect(screen.getByText("role:Owner").closest("td")?.className).toContain("role-cell");
        expect(screen.getByText("role:Owner").closest("td")?.className).toContain("text-center");
        expect(screen.getByText("Score").closest("th")?.className).toContain("score-header");
        expect(screen.getByText("30-2").closest("td")?.className).toContain("text-end");
        expect(screen.getByText("10-0").closest("tr")?.className).not.toContain("high-score");
        expect(screen.getByText("30-2").closest("tr")?.className).toContain("high-score");
        expect(screen.getByTestId("data-table").parentElement?.className).toContain("table-shell");
        expect(screen.queryByRole("button", { name: /Sort by/ })).toBeNull();
    });

    it("sorts uncontrolled columns through ascending, descending, and cleared states", () => {
        render(
            <DataTable
                columns={[
                    { key: "name", header: "Name", sortable: true },
                    { key: "score", header: <span>Score</span>, sortable: true },
                    { key: "role", header: "Role" },
                ]}
                data={[{ name: "Ada", role: "Owner", score: 1 }]}
                rowKey={(row) => row.name}
            />,
        );

        const nameButton = screen.getByRole("button", { name: "Sort by Name" });
        const scoreButton = screen.getByRole("button", { name: "Sort by score" });
        const nameHeader = nameButton.closest("th")!;
        const scoreHeader = scoreButton.closest("th")!;

        expect(nameHeader.getAttribute("aria-sort")).toBe("none");
        expect(
            screen.getByRole("columnheader", { name: "Role" }).getAttribute("aria-sort"),
        ).toBeNull();

        fireEvent.click(nameButton);
        expect(nameHeader.getAttribute("aria-sort")).toBe("ascending");
        expect(nameButton.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

        fireEvent.click(nameButton);
        expect(nameHeader.getAttribute("aria-sort")).toBe("descending");

        fireEvent.click(nameButton);
        expect(nameHeader.getAttribute("aria-sort")).toBe("none");

        fireEvent.click(scoreButton);
        expect(scoreHeader.getAttribute("aria-sort")).toBe("ascending");
    });

    it("supports controlled sorting and reports sort requests", () => {
        const onSortChange = vi.fn();
        const columns = [
            { key: "name", header: "Name", sortable: true },
            { key: "role", header: "Role" },
        ];
        const data = [{ name: "Ada", role: "Owner" }];

        const { rerender } = render(
            <DataTable
                columns={columns}
                data={data}
                rowKey="name"
                sort={{ key: "name", direction: "asc" }}
                onSortChange={onSortChange}
            />,
        );

        const header = screen.getByRole("columnheader", { name: /Name/ });
        expect(header.getAttribute("aria-sort")).toBe("ascending");

        fireEvent.click(screen.getByRole("button", { name: "Sort by Name" }));
        expect(onSortChange).toHaveBeenLastCalledWith({ key: "name", direction: "desc" });
        expect(header.getAttribute("aria-sort")).toBe("ascending");

        rerender(
            <DataTable
                columns={columns}
                data={data}
                rowKey="name"
                sort={{ key: "name", direction: "desc" }}
                onSortChange={onSortChange}
            />,
        );
        expect(screen.getByRole("columnheader", { name: /Name/ }).getAttribute("aria-sort")).toBe(
            "descending",
        );
        fireEvent.click(screen.getByRole("button", { name: "Sort by Name" }));
        expect(onSortChange).toHaveBeenLastCalledWith(null);
    });

    it("renders loading, empty, custom empty, and interactive row states", () => {
        const onRowClick = vi.fn();
        const columns = [
            { key: "name", header: "Name" },
            { key: "role", header: "Role" },
        ];
        const data = [{ name: "Ada", role: "Owner" }];

        const { rerender } = render(
            <DataTable
                columns={columns}
                data={data}
                rowKey="name"
                loading
                loadingLabel="Fetching members"
            />,
        );
        expect(screen.getByRole("status").textContent).toBe("Fetching members");

        rerender(<DataTable columns={columns} data={[]} rowKey="name" />);
        expect(screen.getByRole("status").textContent).toBe("No results found.");

        rerender(
            <DataTable
                columns={columns}
                data={[]}
                rowKey="name"
                emptyState={<span>Custom empty</span>}
            />,
        );
        expect(screen.getByText("Custom empty")).toBeTruthy();

        rerender(<DataTable columns={columns} data={data} rowKey="name" onRowClick={onRowClick} />);

        const row = screen.getByText("Ada").closest("tr")!;
        expect(row.tabIndex).toBe(0);
        fireEvent.click(row);
        expect(onRowClick).toHaveBeenLastCalledWith(data[0], 0);

        fireEvent.keyDown(row, { key: "Enter" });
        expect(onRowClick).toHaveBeenCalledTimes(2);
        fireEvent.keyDown(row, { key: " " });
        expect(onRowClick).toHaveBeenCalledTimes(3);
        fireEvent.keyDown(row, { key: "Tab" });
        expect(onRowClick).toHaveBeenCalledTimes(3);

        rerender(<DataTable columns={columns} data={data} rowKey="name" />);
        expect(screen.getByText("Ada").closest("tr")?.tabIndex).toBe(-1);
    });

    it("handles a DataTable without columns", () => {
        render(<DataTable columns={[]} data={[]} rowKey={() => "row"} />);
        expect(screen.getByRole("status").textContent).toBe("No results found.");
    });
});

describe("Pagination", () => {
    it("renders compact page ranges for start, middle, end, and short page counts", () => {
        const onPageChange = vi.fn();
        const { rerender } = render(
            <Pagination page={1} pageCount={10} onPageChange={onPageChange} />,
        );

        const nav = screen.getByRole("navigation", { name: "Pagination" });
        expect(
            within(nav).getByRole("button", { name: "Go to page 1" }).getAttribute("aria-current"),
        ).toBe("page");
        expect(within(nav).getAllByText("…")).toHaveLength(1);
        expect(within(nav).getByRole("button", { name: "Go to page 10" })).toBeTruthy();
        expect(nav.className).toContain("justify-center");

        rerender(<Pagination page={5} pageCount={10} onPageChange={onPageChange} />);
        expect(screen.getAllByText("…")).toHaveLength(2);
        expect(screen.getByRole("button", { name: "Go to page 4" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Go to page 6" })).toBeTruthy();

        rerender(<Pagination page={10} pageCount={10} onPageChange={onPageChange} />);
        expect(screen.getAllByText("…")).toHaveLength(1);
        expect(screen.getByRole("button", { name: "Go to page 7" })).toBeTruthy();

        rerender(<Pagination page={99} pageCount={10} onPageChange={onPageChange} />);
        expect(
            screen.getByRole("button", { name: "Go to page 10" }).getAttribute("aria-current"),
        ).toBe("page");

        rerender(<Pagination page={-3} pageCount={5} onPageChange={onPageChange} />);
        expect(screen.queryByText("…")).toBeNull();
        expect(
            screen.getByRole("button", { name: "Go to page 1" }).getAttribute("aria-current"),
        ).toBe("page");

        rerender(
            <Pagination page={2} pageCount={6} onPageChange={onPageChange} siblingCount={0} />,
        );
        expect(
            screen.getByRole("button", { name: "Go to page 2" }).getAttribute("aria-current"),
        ).toBe("page");
    });

    it("navigates between pages and avoids redundant requests", () => {
        const onPageChange = vi.fn();
        const { rerender } = render(
            <Pagination page={5} pageCount={10} onPageChange={onPageChange} />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Go to page 5" }));
        expect(onPageChange).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", { name: "Go to first page" }));
        fireEvent.click(screen.getByRole("button", { name: "Go to previous page" }));
        fireEvent.click(screen.getByRole("button", { name: "Go to next page" }));
        fireEvent.click(screen.getByRole("button", { name: "Go to last page" }));
        fireEvent.click(screen.getByRole("button", { name: "Go to page 4" }));

        expect(onPageChange.mock.calls.map(([page]) => page)).toEqual([1, 4, 6, 10, 4]);

        rerender(
            <Pagination
                page={1}
                pageCount={2}
                onPageChange={onPageChange}
                showEdges={false}
                disabled
            />,
        );
        expect(screen.queryByRole("button", { name: "Go to first page" })).toBeNull();
        expect(screen.queryByRole("button", { name: "Go to last page" })).toBeNull();
        expect(
            (screen.getByRole("button", { name: "Go to next page" }) as HTMLButtonElement).disabled,
        ).toBe(true);
        expect(
            (screen.getByRole("button", { name: "Go to page 1" }) as HTMLButtonElement).disabled,
        ).toBe(true);

        rerender(
            <Pagination page={2} pageCount={2} onPageChange={onPageChange} showEdges={false} />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Go to previous page" }));
        expect(onPageChange).toHaveBeenLastCalledWith(1);
    });

    it("renders nothing for single-page or invalid page counts", () => {
        const { container, rerender } = render(
            <Pagination page={1} pageCount={1} onPageChange={() => undefined} />,
        );
        expect(container.firstChild).toBeNull();

        rerender(<Pagination page={1} pageCount={0} onPageChange={() => undefined} />);
        expect(container.firstChild).toBeNull();
    });
});

describe("EmptyState", () => {
    it("renders content, children, actions, and sizes", () => {
        const { rerender } = render(
            <EmptyState
                icon={<span data-testid="empty-icon">icon</span>}
                title="No projects"
                description="Create a project to get started."
                action={<button type="button">Create project</button>}
                secondaryAction={<button type="button">Import</button>}
                size="sm"
                className="custom-empty"
            >
                <p>Extra content</p>
            </EmptyState>,
        );

        expect(screen.getByRole("heading", { level: 3, name: "No projects" })).toBeTruthy();
        expect(screen.getByTestId("empty-icon")).toBeTruthy();
        expect(screen.getByText("Create a project to get started.")).toBeTruthy();
        expect(screen.getByText("Extra content")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Create project" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Import" })).toBeTruthy();
        expect(screen.getByText("No projects").closest(".custom-empty")?.className).toContain(
            "py-8",
        );

        rerender(<EmptyState title="Nothing here" size="lg" />);
        expect(screen.queryByRole("button")).toBeNull();
        expect(screen.getByText("Nothing here").closest(".custom-empty")).toBeNull();
        expect(
            screen.getByRole("heading", { name: "Nothing here" }).parentElement?.parentElement
                ?.className,
        ).toContain("py-16");
    });
});

describe("Breadcrumbs", () => {
    it("renders links, buttons, plain items, separators, and current page", () => {
        const onNavigate = vi.fn();
        const onBack = vi.fn();
        const { rerender } = render(
            <Breadcrumbs
                ariaLabel="Settings path"
                separator={<span data-testid="sep">/</span>}
                items={[
                    {
                        label: "Workspace",
                        href: "#workspace",
                        icon: <span data-testid="home-icon">H</span>,
                    },
                    { label: "Settings", onClick: onBack },
                    { label: "Team", current: false, onClick: onNavigate },
                    { label: "Members" },
                ]}
            />,
        );

        const nav = screen.getByRole("navigation", { name: "Settings path" });
        expect(nav.tagName).toBe("NAV");
        expect(screen.getByTestId("home-icon")).toBeTruthy();
        expect(screen.getAllByTestId("sep")).toHaveLength(3);

        const link = screen.getByRole("link", { name: /Workspace/ });
        expect(link.getAttribute("href")).toBe("#workspace");
        fireEvent.click(link);

        const settingsButton = screen.getByRole("button", { name: "Settings" });
        fireEvent.click(settingsButton);
        expect(onBack).toHaveBeenCalledTimes(1);

        const teamButton = screen.getByRole("button", { name: "Team" });
        fireEvent.click(teamButton);
        expect(onNavigate).toHaveBeenCalledTimes(1);

        const current = screen.getByText("Members");
        expect(current.getAttribute("aria-current")).toBe("page");
        expect(current.tagName).toBe("SPAN");

        rerender(
            <Breadcrumbs
                items={[
                    { label: "Root", href: "#root" },
                    { label: "Current", current: true },
                ]}
            />,
        );
        expect(screen.getByText("Current").getAttribute("aria-current")).toBe("page");
        expect(screen.getByText("Root").tagName).toBe("A");
    });

    it("collapses long trails and keeps short trails intact", () => {
        const { rerender } = render(
            <Breadcrumbs
                maxItems={3}
                items={[
                    { label: "One", href: "#1" },
                    { label: "Two", href: "#2" },
                    { label: "Three", href: "#3" },
                    { label: "Four", href: "#4" },
                    { label: "Five" },
                ]}
            />,
        );

        expect(screen.getByText("One")).toBeTruthy();
        expect(screen.getByLabelText("More breadcrumbs")).toBeTruthy();
        expect(screen.queryByText("Two")).toBeNull();
        expect(screen.getByText("Four")).toBeTruthy();
        expect(screen.getByText("Five").getAttribute("aria-current")).toBe("page");

        rerender(
            <Breadcrumbs maxItems={1} items={[{ label: "One", href: "#1" }, { label: "Two" }]} />,
        );
        expect(screen.queryByLabelText("More breadcrumbs")).toBeNull();
        expect(screen.getByText("One")).toBeTruthy();
        expect(screen.getByText("Two")).toBeTruthy();
    });
});

describe("PageHeader", () => {
    it("renders breadcrumbs, badge, description, metadata, actions, and title levels", () => {
        const { rerender } = render(
            <PageHeader
                breadcrumbs={<span>Breadcrumb slot</span>}
                title="Team members"
                badge={<span>12 seats</span>}
                description="Manage workspace access."
                metadata={<span>Updated today</span>}
                actions={<button type="button">Invite</button>}
                className="custom-header"
            />,
        );

        expect(screen.getByRole("heading", { level: 1, name: "Team members" })).toBeTruthy();
        expect(screen.getByText("Breadcrumb slot")).toBeTruthy();
        expect(screen.getByText("12 seats")).toBeTruthy();
        expect(screen.getByText("Manage workspace access.")).toBeTruthy();
        expect(screen.getByText("Updated today")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Invite" })).toBeTruthy();
        expect(
            screen.getByRole("heading", { name: "Team members" }).closest("header")?.className,
        ).toContain("custom-header");

        rerender(<PageHeader title="Usage" titleAs="h2" />);
        expect(screen.getByRole("heading", { level: 2, name: "Usage" })).toBeTruthy();
        expect(screen.queryByText("Breadcrumb slot")).toBeNull();
        expect(screen.queryByRole("button")).toBeNull();
    });
});

describe("Stepper", () => {
    const steps = [
        { id: "one", label: "Account", description: "Create login" },
        { id: "two", label: "Workspace" },
        { id: "three", label: "Billing", disabled: true },
        { id: "four", label: "Done", status: "error" as const },
    ];

    it("derives statuses and supports interactive steps", () => {
        const onStepChange = vi.fn();
        render(<Stepper steps={steps} currentStep={1} onStepChange={onStepChange} />);

        const list = screen.getByRole("list", { name: "Progress steps" });
        expect(list.tagName).toBe("OL");
        expect(screen.getByText("Create login")).toBeTruthy();
        expect(screen.getByRole("button", { name: /Account/ })).toBeTruthy();
        expect(screen.getByRole("button", { name: /Workspace/ }).getAttribute("aria-current")).toBe(
            "step",
        );
        expect(screen.queryByRole("button", { name: /Billing/ })).toBeNull();
        expect(screen.getByText("Step has an error:")).toBeTruthy();
        expect(screen.getByText("Completed step:")).toBeTruthy();
        expect(screen.getByText("Current step:")).toBeTruthy();
        expect(screen.getByText("Upcoming step:")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: /Account/ }));
        expect(onStepChange).toHaveBeenCalledWith(0);
    });

    it("renders read-only horizontal and vertical steppers with explicit statuses", () => {
        const { rerender } = render(
            <Stepper
                ariaLabel="Import progress"
                currentStep={1}
                steps={[
                    { id: "a", label: "Imported", status: "complete" },
                    { id: "b", label: "Validated", status: "error" },
                    { id: "c", label: "Published", status: "upcoming" },
                ]}
            />,
        );

        const list = screen.getByRole("list", { name: "Import progress" });
        expect(list.className).toContain("sm:flex-row");
        expect(
            screen.getByText("Validated").closest("li")?.getAttribute("aria-current"),
        ).toBeNull();
        expect(screen.queryByRole("button")).toBeNull();

        rerender(
            <Stepper
                orientation="vertical"
                currentStep={0}
                steps={[
                    { id: "a", label: "Imported", status: "complete" },
                    { id: "b", label: "Validated", status: "current" },
                ]}
            />,
        );
        const vertical = screen.getByRole("list", { name: "Progress steps" });
        expect(vertical.className).toContain("flex-col");
        expect(screen.getByText("Validated").closest("li")?.getAttribute("aria-current")).toBe(
            "step",
        );
    });
});

describe("StatCard", () => {
    it("renders trends with derived and explicit sentiments", () => {
        render(
            <>
                <StatCard
                    label="MRR"
                    value="$48,290"
                    icon={<span data-testid="stat-icon">$</span>}
                    description="Active subscriptions"
                    footer="Updated today"
                    trend={{ value: "+12.5%", direction: "up", label: "vs last month" }}
                />
                <StatCard label="Seats" value="1,248" trend={{ value: "-2%", direction: "down" }} />
                <StatCard label="Churn" value="2%" trend={{ value: "0%" }} />
                <StatCard
                    label="Refunds"
                    value="3"
                    trend={{ value: "-1", direction: "down", sentiment: "positive" }}
                />
                <StatCard label="Plain" value="42" />
            </>,
        );

        expect(screen.getByText("$48,290")).toBeTruthy();
        expect(screen.getByTestId("stat-icon")).toBeTruthy();
        expect(screen.getByText("Active subscriptions")).toBeTruthy();
        expect(screen.getByText("Updated today")).toBeTruthy();
        expect(screen.getByText("vs last month")).toBeTruthy();
        expect(screen.getByText("+12.5%").className).toContain(
            "text-[var(--ui-color-success-text)]",
        );
        expect(screen.getByText("-2%").className).toContain("text-[var(--ui-color-danger-text)]");
        expect(screen.getByText("0%").className).toContain("text-muted-foreground");
        expect(screen.getByText("-1").className).toContain("text-[var(--ui-color-success-text)]");
        expect(screen.getByText("42").closest(".shadow-subtle")).toBeTruthy();
        expect(screen.queryByText("4%")).toBeNull();
    });

    it("renders loading placeholders and a busy state", () => {
        render(<StatCard label="Churn" value="2.4%" loading />);

        expect(screen.getByText("Churn")).toBeTruthy();
        expect(screen.getByRole("status").textContent).toBe("Loading metric");
        expect(screen.getByText("Churn").closest("[aria-busy]")?.getAttribute("aria-busy")).toBe(
            "true",
        );
        expect(screen.queryByText("2.4%")).toBeNull();
    });
});

describe("Timeline", () => {
    it("renders all statuses, icons, timestamps, descriptions, and actions", () => {
        const { rerender } = render(
            <Timeline
                ariaLabel="Deployment history"
                items={[
                    {
                        id: "info",
                        title: "Started",
                        timestamp: "10:00",
                        status: "info",
                        description: "Triggered",
                    },
                    { id: "success", title: "Built", status: "success" },
                    { id: "warning", title: "Promoted", status: "warning" },
                    { id: "error", title: "Failed", status: "error" },
                    { id: "default", title: "Scheduled" },
                    {
                        id: "custom",
                        title: "Custom",
                        icon: <span data-testid="custom-marker">*</span>,
                        action: <button type="button">View</button>,
                    },
                ]}
            />,
        );

        const list = screen.getByRole("list", { name: "Deployment history" });
        expect(list.tagName).toBe("OL");
        expect(screen.getByText("10:00")).toBeTruthy();
        expect(screen.getByText("Triggered")).toBeTruthy();
        expect(screen.getByTestId("custom-marker")).toBeTruthy();
        expect(screen.getByRole("button", { name: "View" })).toBeTruthy();
        expect(screen.getByText("Started").closest("li")?.querySelector("svg")).toBeTruthy();
        expect(screen.getByText("Built").closest("li")?.querySelector("svg")).toBeTruthy();
        expect(screen.getByText("Promoted").closest("li")?.querySelector("svg")).toBeTruthy();
        expect(screen.getByText("Failed").closest("li")?.querySelector("svg")).toBeTruthy();
        expect(screen.getByText("Scheduled").closest("li")?.querySelector("svg")).toBeNull();

        rerender(<Timeline items={[]} />);
        expect(screen.getByRole("list", { name: "Timeline" }).children).toHaveLength(0);
    });
});
