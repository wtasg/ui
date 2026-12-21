import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { MultiSelect } from "@repo/ui";

const meta = {
    title: "Primitives/MultiSelect",
    component: MultiSelect,
    parameters: {
        status: componentMeta.status.MultiSelect,
        layout: "centered",
    },
    args: {
        options: [
            { value: "design", label: "Design" },
            { value: "engineering", label: "Engineering" },
            { value: "support", label: "Support" },
        ],
    },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
    { value: "design", label: "Design", description: "Visual interfaces" },
    { value: "engineering", label: "Engineering", description: "Application code" },
    { value: "support", label: "Support", description: "Customer requests" },
];

export const Default: Story = {
    render: () => (
        <div className="w-80">
            <MultiSelect
                inputLabel="Assign reviewers"
                placeholder="Select reviewers"
                defaultValue={["design"]}
                options={options}
                allowClear
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByRole("combobox", { name: "Assign reviewers" });
        await userEvent.click(input);
        await userEvent.click(canvas.getByRole("option", { name: /Engineering/ }));
        await expect(canvas.getByRole("button", { name: "Remove Engineering" })).toBeVisible();
        await userEvent.keyboard("{Escape}");
    },
};

export const Disabled: Story = {
    render: () => (
        <div className="w-80">
            <MultiSelect
                inputLabel="Unavailable teams"
                defaultValue={["design"]}
                options={options}
                disabled
            />
        </div>
    ),
};
