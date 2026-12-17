import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@repo/ui";

const meta = {
    title: "Components/Tooltip",
    component: Tooltip,
    subcomponents: { TooltipProvider, TooltipTrigger, TooltipContent },
    parameters: {
        status: componentMeta.status.Tooltip,
        layout: "centered",
    },
    decorators: [
        (Story) => (
            <TooltipProvider delayDuration={0}>
                <Story />
            </TooltipProvider>
        ),
    ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button priority="tertiary">Hover for details</Button>
            </TooltipTrigger>
            <TooltipContent>Saved changes sync automatically.</TooltipContent>
        </Tooltip>
    ),
};

export const Interactive: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button priority="tertiary">Hover for details</Button>
            </TooltipTrigger>
            <TooltipContent>Saved changes sync automatically.</TooltipContent>
        </Tooltip>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.hover(canvas.getByRole("button", { name: "Hover for details" }));
        await expect(await screen.findByRole("tooltip")).toHaveTextContent(
            "Saved changes sync automatically.",
        );
    },
};

export const Sides: Story = {
    render: () => (
        <div className="flex items-center gap-4">
            {(["top", "right", "bottom", "left"] as const).map((side) => (
                <Tooltip key={side}>
                    <TooltipTrigger asChild>
                        <Button size="sm" priority="tertiary">
                            {side}
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
                </Tooltip>
            ))}
        </div>
    ),
};

export const WithLongContent: Story = {
    render: () => (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button>Keyboard shortcuts</Button>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
                Press Command + K to open the command palette, or Command + Shift + P to run a
                command directly.
            </TooltipContent>
        </Tooltip>
    ),
};
