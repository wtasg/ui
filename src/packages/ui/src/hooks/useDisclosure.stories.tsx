import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Button, useDisclosure } from "@repo/ui";

function DisclosureDemo() {
    const { isOpen, open, close, toggle } = useDisclosure();

    return (
        <div className="w-80 space-y-3 rounded-lg border border-neutral-200 p-4">
            <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium">Disclosure state</span>
                <Button size="sm" priority="tertiary" onClick={toggle}>
                    {isOpen ? "Toggle closed" : "Toggle open"}
                </Button>
            </div>
            <p className="text-sm text-neutral-600">isOpen: {String(isOpen)}</p>
            {isOpen ? (
                <div className="space-y-2 rounded-md bg-primary-50 p-3 text-sm text-primary-700">
                    <p>Panel content is visible.</p>
                    <div className="flex gap-2">
                        <Button size="xs" onClick={close}>
                            Close
                        </Button>
                        <Button size="xs" priority="tertiary" onClick={open}>
                            Keep open
                        </Button>
                    </div>
                </div>
            ) : null}
        </div>
    );
}

const meta = {
    title: "Hooks/useDisclosure",
    component: DisclosureDemo,
    parameters: {
        status: componentMeta.status.useDisclosure,
        layout: "centered",
    },
} satisfies Meta<typeof DisclosureDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await expect(canvas.getByText("isOpen: false")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Toggle open" }));
        await expect(canvas.getByText("isOpen: true")).toBeVisible();
        await expect(canvas.getByText("Panel content is visible.")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Close" }));
        await expect(canvas.getByText("isOpen: false")).toBeVisible();
    },
};
