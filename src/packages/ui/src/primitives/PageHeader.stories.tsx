import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Badge, Breadcrumbs, Button, PageHeader } from "@repo/ui";

const meta = {
    title: "Primitives/PageHeader",
    component: PageHeader,
    parameters: {
        status: componentMeta.status.PageHeader,
        layout: "fullscreen",
    },
    args: {
        title: "Page title",
    },
} satisfies Meta<typeof PageHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <div className="mx-auto w-full max-w-4xl p-6">
            <PageHeader
                breadcrumbs={
                    <Breadcrumbs
                        items={[
                            { label: "Workspace", href: "#workspace" },
                            { label: "Settings", href: "#settings" },
                            { label: "Team" },
                        ]}
                    />
                }
                title="Team members"
                badge={<Badge variant="secondary">12 seats</Badge>}
                description="Invite teammates and manage their workspace roles."
                metadata={<span>Last updated today</span>}
                actions={
                    <>
                        <Button priority="secondary">Export</Button>
                        <Button>Invite member</Button>
                    </>
                }
            />
        </div>
    ),
};

export const HeadingTwo: Story = {
    render: () => (
        <div className="mx-auto w-full max-w-4xl p-6">
            <PageHeader titleAs="h2" title="Usage" description="Current billing period." />
        </div>
    ),
};
