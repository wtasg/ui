import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { cn } from "@repo/ui";

function CnDemo() {
    const merged = cn(
        "rounded-md px-3 py-2 text-sm",
        "px-5",
        false && "hidden",
        ["bg-neutral-100", "text-neutral-900"],
    );

    return (
        <div className="space-y-2 text-sm">
            <p className="font-medium">cn() result</p>
            <pre className="max-w-md whitespace-pre-wrap rounded-md bg-neutral-100 p-3 text-neutral-700">
                {merged}
            </pre>
            <p className="text-neutral-600">
                The later <code>px-5</code> replaces <code>px-3</code> while conditional classes are ignored.
            </p>
        </div>
    );
}

const meta = {
    title: "Utilities/cn",
    component: CnDemo,
    parameters: {
        status: componentMeta.status.cn,
        layout: "centered",
    },
} satisfies Meta<typeof CnDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
