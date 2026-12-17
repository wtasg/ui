import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { useMediaQuery } from "@repo/ui";

function MediaQueryDemo() {
    const isDesktop = useMediaQuery("(min-width: 768px)");
    const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");

    return (
        <dl className="w-80 space-y-2 rounded-lg border border-neutral-200 p-4 text-sm">
            <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-600">(min-width: 768px)</dt>
                <dd className="font-medium">{String(isDesktop)}</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
                <dt className="text-neutral-600">(prefers-color-scheme: dark)</dt>
                <dd className="font-medium">{String(prefersDark)}</dd>
            </div>
        </dl>
    );
}

const meta = {
    title: "Hooks/useMediaQuery",
    component: MediaQueryDemo,
    parameters: {
        status: componentMeta.status.useMediaQuery,
        layout: "centered",
    },
} satisfies Meta<typeof MediaQueryDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        docs: {
            description: {
                story: "Resize the Storybook viewport to see the media query result update.",
            },
        },
    },
};
