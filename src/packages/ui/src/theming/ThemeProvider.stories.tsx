import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    Alert,
    AlertDescription,
    AlertTitle,
    Badge,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Input,
    ThemeProvider,
    useTheme,
} from "@repo/ui";

const meta = {
    title: "Theming/ThemeProvider",
    component: ThemeProvider,
    parameters: {
        status: componentMeta.status.ThemeProvider,
        layout: "padded",
    },
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

function ThemeControls() {
    const {
        theme,
        resolvedTheme,
        contrast,
        direction,
        setTheme,
        toggleTheme,
        setContrast,
        setDirection,
    } = useTheme();

    return (
        <div className="flex flex-wrap items-center gap-3">
            <Button type="button" size="sm" onClick={toggleTheme}>
                Toggle theme ({theme} / {resolvedTheme})
            </Button>
            <Button type="button" size="sm" priority="tertiary" onClick={() => setTheme("system")}>
                Use system
            </Button>
            <Button
                type="button"
                size="sm"
                priority="tertiary"
                onClick={() => setContrast(contrast === "high" ? "normal" : "high")}
            >
                Contrast: {contrast}
            </Button>
            <Button
                type="button"
                size="sm"
                priority="tertiary"
                onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}
            >
                Direction: {direction}
            </Button>
        </div>
    );
}

function ThemePreview() {
    return (
        <div className="grid max-w-xl gap-4">
            <Card>
                <CardHeader>
                    <CardTitle>Semantic tokens</CardTitle>
                    <CardDescription>
                        Components follow the active theme and contrast.
                    </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-3">
                    <Input aria-label="Example field" placeholder="Type something..." />
                    <div className="flex flex-wrap gap-2">
                        <Badge>Primary</Badge>
                        <Badge variant="secondary">Secondary</Badge>
                        <Badge variant="outline">Outline</Badge>
                    </div>
                    <Alert variant="info">
                        <AlertTitle>Theme aware</AlertTitle>
                        <AlertDescription>
                            Semantic colors update automatically for dark and high-contrast modes.
                        </AlertDescription>
                    </Alert>
                </CardContent>
                <CardFooter>
                    <Button>Save changes</Button>
                </CardFooter>
            </Card>
            <ThemeControls />
        </div>
    );
}

export const Light: Story = {
    render: () => (
        <ThemeProvider theme="light">
            <ThemePreview />
        </ThemeProvider>
    ),
};

export const DarkMode: Story = {
    render: () => (
        <ThemeProvider theme="dark">
            <ThemePreview />
        </ThemeProvider>
    ),
};

export const HighContrast: Story = {
    render: () => (
        <ThemeProvider theme="dark" contrast="high">
            <ThemePreview />
        </ThemeProvider>
    ),
};

export const RTL: Story = {
    render: () => (
        <ThemeProvider theme="light" direction="rtl">
            <ThemePreview />
        </ThemeProvider>
    ),
};
