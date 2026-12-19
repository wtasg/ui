import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    Badge,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@repo/ui";

const meta = {
    title: "Primitives/Card",
    component: Card,
    subcomponents: { CardHeader, CardFooter, CardTitle, CardDescription, CardContent },
    parameters: {
        status: componentMeta.status.Card,
        layout: "centered",
    },
    args: {
        children: "Card content",
    },
    argTypes: {
        variant: {
            control: "select",
            options: ["default", "outlined", "elevated", "ghost"],
        },
        padding: {
            control: "select",
            options: ["none", "sm", "default", "lg"],
        },
    },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
    render: (args) => (
        <Card {...args} className="w-80">
            <CardHeader>
                <CardTitle>Project update</CardTitle>
                <CardDescription>Your weekly summary is ready.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600">
                    Review the latest changes and leave feedback for the team.
                </p>
            </CardContent>
            <CardFooter className="gap-2 pt-6">
                <Button size="sm">Open</Button>
                <Button size="sm" priority="tertiary">
                    Dismiss
                </Button>
            </CardFooter>
        </Card>
    ),
};

export const Variants: Story = {
    render: () => (
        <div className="flex flex-wrap items-stretch gap-4">
            {(["default", "outlined", "elevated", "ghost"] as const).map((variant) => (
                <Card key={variant} variant={variant} className="w-56">
                    <CardHeader>
                        <CardTitle className="text-base capitalize">{variant}</CardTitle>
                        <CardDescription>Card variant</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-2">
                        <Badge variant="secondary">{variant}</Badge>
                    </CardContent>
                </Card>
            ))}
        </div>
    ),
};

export const Padding: Story = {
    render: () => (
        <div className="flex flex-wrap gap-4">
            {(["none", "sm", "default", "lg"] as const).map((padding) => (
                <Card key={padding} padding={padding} className="w-48">
                    <CardTitle className="text-base capitalize">{padding}</CardTitle>
                    <CardDescription>Padding option</CardDescription>
                </Card>
            ))}
        </div>
    ),
};

export const WithPanelFlags: Story = {
    render: () => (
        <Card
            panel={{
                title: "Dockable Card",
                floatable: true,
                maximizable: true,
                minimizable: true,
                closeable: true,
            }}
            className="w-80 border-0 shadow-none"
        >
            <CardHeader>
                <CardTitle>Interactive Card</CardTitle>
                <CardDescription>Controlled independently via the panel prop.</CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
                <p className="text-sm text-neutral-600 dark:text-neutral-300">
                    Try floating, maximizing, minimizing, or closing this card.
                </p>
            </CardContent>
        </Card>
    ),
};
