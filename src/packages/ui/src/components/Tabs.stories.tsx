import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@repo/ui";

const meta = {
    title: "Components/Tabs",
    component: Tabs,
    subcomponents: { TabsList, TabsTrigger, TabsContent },
    parameters: {
        status: componentMeta.status.Tabs,
        layout: "centered",
    },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="notes">Notes</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="rounded-md border border-neutral-200 p-4">
                <div className="flex h-32 items-center justify-center rounded bg-neutral-50 text-sm text-neutral-500">
                    Component preview
                </div>
            </TabsContent>
            <TabsContent value="code" className="rounded-md border border-neutral-200 p-4">
                <pre className="text-sm text-neutral-700">
                    <code>{"<Button>Save changes</Button>"}</code>
                </pre>
            </TabsContent>
            <TabsContent
                value="notes"
                className="rounded-md border border-neutral-200 p-4 text-sm text-neutral-600"
            >
                Use tabs to switch between related views without leaving the page.
            </TabsContent>
        </Tabs>
    ),
};

export const Interactive: Story = {
    render: () => (
        <Tabs defaultValue="preview" className="w-96">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
            </TabsList>
            <TabsContent value="preview" className="p-4 text-sm">
                Preview content
            </TabsContent>
            <TabsContent value="code" className="p-4 text-sm">
                {"<Button>Save changes</Button>"}
            </TabsContent>
        </Tabs>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("tab", { name: "Code" }));
        await expect(canvas.getByRole("tab", { name: "Code" })).toHaveAttribute(
            "aria-selected",
            "true",
        );
        await expect(canvas.getByText("<Button>Save changes</Button>")).toBeVisible();
    },
};

export const DisabledTab: Story = {
    render: () => (
        <Tabs defaultValue="active" className="w-80">
            <TabsList>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="disabled" disabled>
                    Disabled
                </TabsTrigger>
            </TabsList>
            <TabsContent value="active" className="p-4 text-sm">
                The disabled tab cannot be selected.
            </TabsContent>
        </Tabs>
    ),
};
