import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Calendar, Combobox, CommandPalette, DatePicker } from "@repo/ui";

const meta = {
    title: "Components/Date and command",
    component: Calendar,
    parameters: {
        status: componentMeta.status.Calendar,
        layout: "centered",
    },
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CalendarDefault: Story = {
    args: {
        defaultValue: new Date(2027, 0, 15),
        defaultMonth: new Date(2027, 0, 1),
    },
};

export const DatePickerDefault: Story = {
    render: () => (
        <div className="w-80">
            <DatePicker
                label="Due date"
                defaultValue={new Date(2027, 0, 15)}
                minDate={new Date(2027, 0, 1)}
                maxDate={new Date(2027, 11, 31)}
            />
        </div>
    ),
};

export const ComboboxDefault: Story = {
    render: () => (
        <div className="w-80">
            <Combobox
                allowClear
                defaultValue="design"
                placeholder="Select a team"
                options={[
                    { value: "design", label: "Design", description: "Product and brand design" },
                    { value: "engineering", label: "Engineering", description: "Platform teams" },
                    { value: "support", label: "Support", description: "Customer support" },
                ]}
            />
        </div>
    ),
};

export const CommandPaletteDefault: Story = {
    render: () => (
        <CommandPalette
            defaultOpen
            items={[
                {
                    id: "docs",
                    label: "Open documentation",
                    group: "Navigate",
                    shortcut: "⌘D",
                    keywords: ["help", "guide"],
                },
                {
                    id: "new",
                    label: "Create project",
                    group: "Actions",
                    shortcut: "⌘N",
                },
                {
                    id: "disabled",
                    label: "Archived workspace",
                    group: "Actions",
                    disabled: true,
                },
            ]}
        />
    ),
};
