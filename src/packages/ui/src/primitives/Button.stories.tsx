import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Button, ButtonGroup, ButtonLink, IconButton } from "@repo/ui";

const meta = {
    title: "Primitives/Button",
    component: Button,
    subcomponents: { ButtonGroup, ButtonLink, IconButton },
    parameters: {
        status: componentMeta.status.Button,
        layout: "centered",
    },
    args: {
        children: "Button",
    },
    argTypes: {
        priority: {
            control: "select",
            options: [
                "primary",
                "secondary",
                "tertiary",
                "ghost",
                "danger",
                "success",
                "warning",
                "link",
            ],
        },
        size: {
            control: "select",
            options: ["xs", "sm", "md", "lg", "xl"],
        },
        shape: {
            control: "select",
            options: ["rectangle", "square", "round", "circle", "squircle", "link"],
        },
        loading: { control: "boolean" },
        disabled: { control: "boolean" },
        fullWidth: { control: "boolean" },
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Priorities: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button priority="secondary">Secondary</Button>
            <Button priority="tertiary">Tertiary</Button>
            <Button priority="ghost">Ghost</Button>
            <Button priority="danger">Danger</Button>
            <Button priority="success">Success</Button>
            <Button priority="warning">Warning</Button>
            <Button priority="link">Link</Button>
        </div>
    ),
};

export const Sizes: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button size="xs">Extra small</Button>
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra large</Button>
        </div>
    ),
};

export const Shapes: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button shape="rectangle">Rectangle</Button>
            <Button shape="round">Round</Button>
            <Button shape="squircle">Squircle</Button>
            <Button shape="square" ariaLabel="Square icon">
                +
            </Button>
            <Button shape="circle" ariaLabel="Circle icon">
                +
            </Button>
        </div>
    ),
};

export const Loading: Story = {
    args: {
        loading: true,
        children: "Saving...",
    },
};

export const WithIcons: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-3">
            <Button leftIcon={<span aria-hidden="true">+</span>}>Add item</Button>
            <Button rightIcon={<span aria-hidden="true">→</span>}>Continue</Button>
            <Button priority="tertiary" leftIcon={<span aria-hidden="true">↓</span>}>
                Download
            </Button>
        </div>
    ),
};

export const Link: Story = {
    args: {
        children: "Read the docs",
        href: "/docs",
    },
};

export const Group: Story = {
    render: () => (
        <ButtonGroup>
            <Button priority="tertiary" shape="rectangle">
                Previous
            </Button>
            <Button priority="tertiary" shape="rectangle">
                Next
            </Button>
        </ButtonGroup>
    ),
};

export const Subcomponents: Story = {
    render: () => (
        <div className="flex flex-wrap items-center gap-4">
            <ButtonLink href="/docs" priority="tertiary">
                Read the docs
            </ButtonLink>
            <IconButton ariaLabel="Add item" icon={<span aria-hidden="true">+</span>} />
        </div>
    ),
};
