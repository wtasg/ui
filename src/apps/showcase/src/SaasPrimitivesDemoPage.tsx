import * as React from "react";
import {
    Badge,
    Breadcrumbs,
    Button,
    ConfirmDialog,
    CopyField,
    DataGrid,
    DataTable,
    EmptyState,
    FileUpload,
    MultiSelect,
    PageHeader,
    Pagination,
    StatCard,
    Stepper,
    Timeline,
    CodeBlock,
} from "@wtasnorg/ui";

const workspaces = [
    { id: "acme", name: "Acme Inc.", plan: "Team", status: "Active", mrr: "$480", seats: 12 },
    { id: "globex", name: "Globex", plan: "Starter", status: "Active", mrr: "$96", seats: 3 },
    { id: "initech", name: "Initech", plan: "Scale", status: "Past due", mrr: "$1,250", seats: 42 },
    {
        id: "umbrella",
        name: "Umbrella Labs",
        plan: "Team",
        status: "Active",
        mrr: "$360",
        seats: 9,
    },
    {
        id: "stark",
        name: "Stark Industries",
        plan: "Enterprise",
        status: "Active",
        mrr: "$4,800",
        seats: 120,
    },
];

const reviewerOptions = [
    { value: "design", label: "Design", description: "Product and visual systems" },
    { value: "engineering", label: "Engineering", description: "Application development" },
    { value: "support", label: "Support", description: "Customer operations" },
    { value: "finance", label: "Finance", description: "Billing and procurement" },
];

const timelineItems = [
    {
        id: "created",
        title: "Workspace created",
        description: "Provisioned on the Team plan with 12 seats.",
        timestamp: "Today, 09:12",
        status: "info" as const,
    },
    {
        id: "payment",
        title: "Invoice paid",
        description: "Receipt sent to billing@acme.example.",
        timestamp: "Today, 09:14",
        status: "success" as const,
    },
    {
        id: "invite",
        title: "Three invitations pending",
        description: "Reminder scheduled for tomorrow morning.",
        timestamp: "Today, 09:20",
        status: "warning" as const,
    },
    {
        id: "audit",
        title: "Audit log export requested",
        timestamp: "Today, 10:02",
    },
];

const exampleCode = `import { DataTable, PageHeader, Pagination } from "@wtasnorg/ui";

export function WorkspacesPage() {
  return (
    <>
      <PageHeader title="Workspaces" description="Manage customer accounts." />
      <DataTable columns={columns} data={workspaces} rowKey="id" />
      <Pagination page={page} pageCount={pageCount} onPageChange={setPage} />
    </>
  );
}`;

export default function SaasPrimitivesDemoPage() {
    const [page, setPage] = React.useState(1);
    const [step, setStep] = React.useState(1);
    const [reviewers, setReviewers] = React.useState<string[]>(["design"]);
    const [confirmation, setConfirmation] = React.useState("No destructive action confirmed.");
    const pageSize = 3;
    const pageCount = Math.ceil(workspaces.length / pageSize);
    const visibleWorkspaces = workspaces.slice((page - 1) * pageSize, page * pageSize);

    const handleConfirmDelete = async () => {
        await Promise.resolve();
        setConfirmation("Workspace deletion confirmed.");
    };

    return (
        <div className="space-y-10 pb-16">
            <PageHeader
                breadcrumbs={
                    <Breadcrumbs
                        items={[
                            { label: "Workspace", href: "#/" },
                            { label: "Components", href: "#/catalog" },
                            { label: "SaaS primitives" },
                        ]}
                    />
                }
                title="SaaS primitives"
                badge={<Badge variant="secondary">Live demo</Badge>}
                description="A composed workspace dashboard built entirely from the foundational SaaS primitives."
                metadata={<span>Updated just now</span>}
                actions={
                    <ConfirmDialog
                        trigger={<Button priority="danger">Delete workspace</Button>}
                        title="Delete workspace?"
                        description="This removes workspaces and member access immediately."
                        confirmLabel="Delete workspace"
                        cancelLabel="Keep workspace"
                        variant="destructive"
                        onConfirm={handleConfirmDelete}
                    />
                }
            />

            <section aria-label="Workspace metrics" className="grid gap-4 md:grid-cols-3">
                <StatCard
                    label="Monthly recurring revenue"
                    value="$6,986"
                    trend={{ value: "+12.5%", direction: "up", label: "vs last month" }}
                    description="Recurring revenue across 5 workspaces."
                    footer="Updated 5 minutes ago"
                />
                <StatCard
                    label="Active seats"
                    value="186"
                    trend={{ value: "+8", direction: "up", label: "this month" }}
                    description="Seats assigned to active members."
                />
                <StatCard
                    label="Churn rate"
                    value="2.4%"
                    trend={{ value: "-0.3%", direction: "down", label: "vs last month" }}
                    description="Lower is better."
                />
            </section>

            <section aria-label="Workspace directory" className="space-y-4">
                <div>
                    <h2 className="text-xl font-bold tracking-tight text-neutral-900">
                        Workspace directory
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600">
                        Sortable data table with paginated results.
                    </p>
                </div>
                <DataTable
                    caption="Customer workspaces"
                    rowKey="id"
                    defaultSort={{ key: "name", direction: "asc" }}
                    columns={[
                        { key: "name", header: "Workspace", sortable: true },
                        { key: "plan", header: "Plan", sortable: true },
                        {
                            key: "status",
                            header: "Status",
                            cell: (row) => (
                                <span
                                    className={
                                        row.status === "Active"
                                            ? "font-medium text-green-700"
                                            : "font-medium text-amber-700"
                                    }
                                >
                                    {row.status}
                                </span>
                            ),
                        },
                        { key: "mrr", header: "MRR", align: "end" },
                        { key: "seats", header: "Seats", align: "end" },
                    ]}
                    data={visibleWorkspaces}
                />
                <Pagination
                    page={page}
                    pageCount={pageCount}
                    onPageChange={setPage}
                    ariaLabel="Workspace pages"
                />
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <section
                    aria-label="Onboarding checklist"
                    className="space-y-4 rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle"
                >
                    <h2 className="text-lg font-bold text-neutral-900">Onboarding checklist</h2>
                    <Stepper
                        steps={[
                            { id: "account", label: "Account", description: "Create login" },
                            { id: "workspace", label: "Workspace", description: "Name team" },
                            { id: "billing", label: "Billing", description: "Add card" },
                        ]}
                        currentStep={step}
                        onStepChange={setStep}
                    />
                    <div className="flex gap-2">
                        <Button
                            priority="secondary"
                            size="sm"
                            disabled={step === 0}
                            onClick={() => setStep((current) => Math.max(0, current - 1))}
                        >
                            Back
                        </Button>
                        <Button
                            size="sm"
                            disabled={step === 2}
                            onClick={() => setStep((current) => Math.min(2, current + 1))}
                        >
                            Next
                        </Button>
                    </div>
                </section>

                <section
                    aria-label="Team settings"
                    className="space-y-4 rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle"
                >
                    <h2 className="text-lg font-bold text-neutral-900">Team settings</h2>
                    <MultiSelect
                        inputLabel="Assign reviewers"
                        placeholder="Select reviewers"
                        options={reviewerOptions}
                        value={reviewers}
                        onChange={setReviewers}
                        allowClear
                    />
                    <FileUpload
                        label="Upload workspace documents"
                        description="Drag and drop policy files here, or browse."
                        hint="Up to 3 files, 5 MB each"
                        accept=".pdf,.png,.txt"
                        multiple
                        maxFiles={3}
                        maxSize={5 * 1024 * 1024}
                    />
                </section>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section
                    aria-label="Developer credentials"
                    className="space-y-4 rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle"
                >
                    <h2 className="text-lg font-bold text-neutral-900">Developer credentials</h2>
                    <CopyField
                        label="Workspace API key"
                        value="wt_live_1234567890abcdef"
                        maskValue
                        revealable
                        description="Use this key for server-to-server API requests."
                    />
                    <CopyField
                        label="Webhook endpoint"
                        value="https://api.example.com/webhooks/ws_acme"
                    />
                </section>
                <section
                    aria-label="Workspace activity"
                    className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle"
                >
                    <h2 className="mb-4 text-lg font-bold text-neutral-900">Workspace activity</h2>
                    <Timeline items={timelineItems} ariaLabel="Workspace activity" />
                </section>
            </div>

            <section
                aria-label="SaaS Data Grid"
                className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle"
            >
                <div className="mb-4">
                    <h2 className="text-lg font-bold text-neutral-900">DataGrid</h2>
                    <p className="text-sm text-neutral-600">
                        Search, per-column filters, column visibility, pinned columns, selection
                        with bulk actions, density modes, and pagination.
                    </p>
                </div>
                <DataGrid
                    data={workspaces}
                    rowKey="id"
                    selectable
                    bulkActions={[
                        {
                            id: "export",
                            label: "Export selected",
                            onAction: (_rows, ids) =>
                                setConfirmation(`Exported ${ids.length} workspace(s).`),
                        },
                    ]}
                    columns={[
                        { key: "name", header: "Workspace", sortable: true, pinned: "start" },
                        {
                            key: "plan",
                            header: "Plan",
                            sortable: true,
                            filter: {
                                type: "select",
                                options: [
                                    { label: "Starter", value: "Starter" },
                                    { label: "Team", value: "Team" },
                                    { label: "Scale", value: "Scale" },
                                ],
                            },
                        },
                        {
                            key: "status",
                            header: "Status",
                            sortable: true,
                            cell: (row) => (
                                <Badge variant={row.status === "Active" ? "success" : "warning"}>
                                    {row.status}
                                </Badge>
                            ),
                        },
                        { key: "seats", header: "Seats", sortable: true, align: "end" },
                        { key: "mrr", header: "MRR", align: "end" },
                    ]}
                />
            </section>

            <div className="grid gap-6 lg:grid-cols-2">
                <section aria-label="Empty state example">
                    <EmptyState
                        size="sm"
                        title="No archived workspaces"
                        description="Archived workspaces will appear here after they are retired."
                        action={<Button size="sm">Create workspace</Button>}
                    />
                </section>
                <section aria-label="Code example" className="space-y-3">
                    <CodeBlock
                        label="WorkspacesPage.tsx"
                        language="tsx"
                        code={exampleCode}
                        showLineNumbers
                        highlightLines={[5, 6]}
                    />
                    <p role="status" className="text-sm text-neutral-600">
                        {confirmation}
                    </p>
                </section>
            </div>
        </div>
    );
}
