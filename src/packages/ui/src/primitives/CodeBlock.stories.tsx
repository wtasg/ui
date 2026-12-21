import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { CodeBlock } from "@repo/ui";

const meta = {
    title: "Primitives/CodeBlock",
    component: CodeBlock,
    parameters: {
        status: componentMeta.status.CodeBlock,
        layout: "centered",
    },
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

const installCode = `npm install @wtasnorg/ui
npm install tailwindcss`;

export const Default: Story = {
    args: {
        label: "Install",
        language: "bash",
        code: installCode,
        showLineNumbers: true,
    },
};

export const HighlightedAndWrapped: Story = {
    args: {
        label: "Usage",
        language: "tsx",
        code: `import { Button } from "@wtasnorg/ui";

export function SaveButton() {
  return <Button>Save changes</Button>;
}`,
        showLineNumbers: true,
        highlightLines: [3, 4],
        wrap: true,
    },
};

export const Minimal: Story = {
    args: {
        code: "console.log('hello')",
        copyable: false,
    },
};
