import * as React from "react";
import {
    Alert,
    AlertDescription,
    Badge,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CodeBlock,
    Input,
    StatCard,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    ThemeProvider,
    UsageMeter,
    type Contrast,
    type Direction,
    type Theme,
} from "@wtasnorg/ui";

interface TokenConfig {
    name: string;
    primary: string;
    primaryHover: string;
    accent: string;
    background: string;
    foreground: string;
    surface: string;
    border: string;
    radiusPx: number;
    fontScale: number;
}

const PRESETS: TokenConfig[] = [
    {
        name: "Ocean",
        primary: "#2563eb",
        primaryHover: "#1d4ed8",
        accent: "#c026d3",
        background: "#ffffff",
        foreground: "#171717",
        surface: "#ffffff",
        border: "#e5e5e5",
        radiusPx: 8,
        fontScale: 100,
    },
    {
        name: "Emerald",
        primary: "#059669",
        primaryHover: "#047857",
        accent: "#0284c7",
        background: "#f8fafc",
        foreground: "#0f172a",
        surface: "#ffffff",
        border: "#e2e8f0",
        radiusPx: 10,
        fontScale: 100,
    },
    {
        name: "Violet",
        primary: "#7c3aed",
        primaryHover: "#6d28d9",
        accent: "#db2777",
        background: "#faf5ff",
        foreground: "#1e1b4b",
        surface: "#ffffff",
        border: "#e9d5ff",
        radiusPx: 12,
        fontScale: 100,
    },
    {
        name: "Amber",
        primary: "#b45309",
        primaryHover: "#92400e",
        accent: "#0f766e",
        background: "#fffbeb",
        foreground: "#1c1917",
        surface: "#ffffff",
        border: "#fde68a",
        radiusPx: 6,
        fontScale: 100,
    },
];

function hexToRgb(hex: string): [number, number, number] | null {
    const clean = hex.trim().replace(/^#/, "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    const r = Number.parseInt(clean.slice(0, 2), 16);
    const g = Number.parseInt(clean.slice(2, 4), 16);
    const b = Number.parseInt(clean.slice(4, 6), 16);
    return [r, g, b];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
    const convert = (channel: number) => {
        const s = channel / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * convert(r) + 0.7152 * convert(g) + 0.0722 * convert(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
    const rgbA = hexToRgb(hexA);
    const rgbB = hexToRgb(hexB);
    if (!rgbA || !rgbB) return 1;
    const l1 = relativeLuminance(rgbA);
    const l2 = relativeLuminance(rgbB);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

function ContrastBadge({ label, fg, bg }: { label: string; fg: string; bg: string }) {
    const ratio = getContrastRatio(fg, bg);
    const grade = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : "Fail";
    const variant = ratio >= 4.5 ? "success" : "destructive";
    return (
        <div className="flex items-center justify-between gap-2 rounded-md border border-neutral-200 bg-white px-3 py-2 text-xs">
            <span className="font-medium text-neutral-700">{label}</span>
            <div className="flex items-center gap-2">
                <span className="font-mono text-neutral-600">{ratio.toFixed(2)}:1</span>
                <Badge size="sm" variant={variant}>
                    {grade}
                </Badge>
            </div>
        </div>
    );
}

function generateCssExport(tokens: TokenConfig): string {
    return `:root {
  --ui-background: ${tokens.background};
  --ui-foreground: ${tokens.foreground};
  --ui-surface: ${tokens.surface};
  --ui-border: ${tokens.border};
  --ui-radius: ${tokens.radiusPx}px;
  --ui-font-scale: ${tokens.fontScale}%;
}

@theme {
  --color-primary-500: ${tokens.primary};
  --color-primary-600: ${tokens.primary};
  --color-primary-700: ${tokens.primaryHover};
  --color-accent-600: ${tokens.accent};
}`;
}

export default function ThemeStudioPage() {
    const [tokens, setTokens] = React.useState<TokenConfig>(PRESETS[0]!);
    const [theme, setTheme] = React.useState<Theme>("light");
    const [contrast, setContrast] = React.useState<Contrast>("standard");
    const [direction, setDirection] = React.useState<Direction>("ltr");

    const cssOutput = React.useMemo(() => generateCssExport(tokens), [tokens]);

    const scopedStyle = React.useMemo(
        () =>
            ({
                "--ui-background": theme === "dark" ? "#0a0a0a" : tokens.background,
                "--ui-foreground": theme === "dark" ? "#fafafa" : tokens.foreground,
                "--ui-surface": theme === "dark" ? "#171717" : tokens.surface,
                "--ui-border": theme === "dark" ? "#404040" : tokens.border,
                "--color-primary-500": tokens.primary,
                "--color-primary-600": tokens.primary,
                "--color-primary-700": tokens.primaryHover,
                "--color-accent-600": tokens.accent,
                fontSize: `${tokens.fontScale}%`,
            }) as React.CSSProperties,
        [theme, tokens],
    );

    const previewBg = theme === "dark" ? "#0a0a0a" : tokens.background;
    const previewFg = theme === "dark" ? "#fafafa" : tokens.foreground;

    return (
        <div className="space-y-8">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                        Theme Builder &amp; Token Studio
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
                        Customize @wtasnorg/ui tokens live
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                        Pick brand presets or tune Tailwind v4 tokens, check WCAG contrast ratios,
                        toggle dark/high-contrast/RTL modes, and copy the generated CSS.
                    </p>
                </div>
                <Button
                    size="sm"
                    priority="secondary"
                    onClick={() => {
                        setTokens(PRESETS[0]!);
                        setTheme("light");
                        setContrast("standard");
                        setDirection("ltr");
                    }}
                >
                    Reset defaults
                </Button>
            </header>

            <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
                {/* Controls */}
                <aside className="space-y-5 rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle">
                    <div className="space-y-2">
                        <h2 className="text-sm font-bold text-neutral-900">Presets</h2>
                        <div className="flex flex-wrap gap-1.5">
                            {PRESETS.map((preset) => (
                                <Button
                                    key={preset.name}
                                    size="xs"
                                    priority={tokens.name === preset.name ? "primary" : "secondary"}
                                    onClick={() => setTokens(preset)}
                                >
                                    {preset.name}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                        {(
                            [
                                ["primary", "Primary"],
                                ["accent", "Accent"],
                                ["background", "Background"],
                                ["foreground", "Foreground"],
                                ["surface", "Surface"],
                                ["border", "Border"],
                            ] as const
                        ).map(([key, label]) => (
                            <label key={key} className="space-y-1 font-medium text-neutral-700">
                                <span>{label}</span>
                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="color"
                                        aria-label={`${label} color`}
                                        value={tokens[key]}
                                        onChange={(event) =>
                                            setTokens((prev) => ({
                                                ...prev,
                                                name: "Custom",
                                                [key]: event.target.value,
                                            }))
                                        }
                                        className="h-8 w-8 cursor-pointer rounded border border-neutral-300 bg-transparent p-0"
                                    />
                                    <span className="font-mono text-[11px] text-neutral-500">
                                        {tokens[key]}
                                    </span>
                                </div>
                            </label>
                        ))}
                    </div>

                    <div className="space-y-2 text-xs">
                        <label className="block space-y-1 font-medium text-neutral-700">
                            <span>Border radius ({tokens.radiusPx}px)</span>
                            <input
                                type="range"
                                min={0}
                                max={20}
                                value={tokens.radiusPx}
                                onChange={(event) =>
                                    setTokens((prev) => ({
                                        ...prev,
                                        radiusPx: Number(event.target.value),
                                    }))
                                }
                                className="w-full"
                            />
                        </label>
                        <label className="block space-y-1 font-medium text-neutral-700">
                            <span>Font scale ({tokens.fontScale}%)</span>
                            <input
                                type="range"
                                min={90}
                                max={115}
                                value={tokens.fontScale}
                                onChange={(event) =>
                                    setTokens((prev) => ({
                                        ...prev,
                                        fontScale: Number(event.target.value),
                                    }))
                                }
                                className="w-full"
                            />
                        </label>
                    </div>

                    <div className="space-y-2 border-t border-neutral-200 pt-4 text-xs">
                        <h2 className="text-sm font-bold text-neutral-900">ThemeProvider scopes</h2>
                        <div className="flex flex-wrap gap-1.5">
                            <Button
                                size="xs"
                                priority={theme === "light" ? "primary" : "secondary"}
                                onClick={() => setTheme("light")}
                            >
                                Light
                            </Button>
                            <Button
                                size="xs"
                                priority={theme === "dark" ? "primary" : "secondary"}
                                onClick={() => setTheme("dark")}
                            >
                                Dark
                            </Button>
                            <Button
                                size="xs"
                                priority={contrast === "high" ? "primary" : "secondary"}
                                onClick={() =>
                                    setContrast((c) => (c === "high" ? "standard" : "high"))
                                }
                            >
                                High contrast
                            </Button>
                            <Button
                                size="xs"
                                priority={direction === "rtl" ? "primary" : "secondary"}
                                onClick={() => setDirection((d) => (d === "rtl" ? "ltr" : "rtl"))}
                            >
                                {direction === "rtl" ? "RTL" : "LTR"}
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-2 border-t border-neutral-200 pt-4">
                        <h2 className="text-sm font-bold text-neutral-900">WCAG contrast check</h2>
                        <ContrastBadge label="Text / Background" fg={previewFg} bg={previewBg} />
                        <ContrastBadge label="White / Primary" fg="#ffffff" bg={tokens.primary} />
                    </div>
                </aside>

                {/* Live Preview & Export */}
                <div className="space-y-6">
                    <ThemeProvider
                        theme={theme}
                        contrast={contrast}
                        direction={direction}
                        className="rounded-xl border border-border bg-background p-6 text-foreground shadow-subtle"
                        style={scopedStyle}
                    >
                        <Tabs defaultValue="primitives">
                            <TabsList>
                                <TabsTrigger value="primitives">Primitives</TabsTrigger>
                                <TabsTrigger value="saas">SaaS</TabsTrigger>
                                <TabsTrigger value="billing">Billing</TabsTrigger>
                            </TabsList>
                            <TabsContent value="primitives" className="mt-4 space-y-4">
                                <Card>
                                    <CardHeader>
                                        <CardTitle>Live token preview</CardTitle>
                                        <CardDescription>
                                            Active theme: {tokens.name} ({theme}, {contrast},{" "}
                                            {direction.toUpperCase()})
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="space-y-3">
                                        <Input placeholder="Try typing here..." />
                                        <div className="flex flex-wrap gap-2">
                                            <Button
                                                priority="primary"
                                                style={{ borderRadius: `${tokens.radiusPx}px` }}
                                            >
                                                Primary action
                                            </Button>
                                            <Button
                                                priority="secondary"
                                                style={{ borderRadius: `${tokens.radiusPx}px` }}
                                            >
                                                Secondary
                                            </Button>
                                            <Badge variant="success">AA Ready</Badge>
                                        </div>
                                        <Alert variant="info">
                                            <AlertDescription>
                                                Tokens are scoped cleanly via ThemeProvider without
                                                affecting the rest of the page.
                                            </AlertDescription>
                                        </Alert>
                                    </CardContent>
                                </Card>
                            </TabsContent>
                            <TabsContent value="saas" className="mt-4 grid gap-4 sm:grid-cols-2">
                                <StatCard
                                    label="Monthly revenue"
                                    value="$48,290"
                                    trend={{
                                        value: "+14%",
                                        direction: "up",
                                        label: "vs last month",
                                    }}
                                />
                                <StatCard
                                    label="Active seats"
                                    value="1,284"
                                    trend={{
                                        value: "+6%",
                                        direction: "up",
                                        label: "vs last month",
                                    }}
                                />
                            </TabsContent>
                            <TabsContent value="billing" className="mt-4">
                                <UsageMeter
                                    label="API requests"
                                    used={8420}
                                    limit={10000}
                                    unit="requests"
                                />
                            </TabsContent>
                        </Tabs>
                    </ThemeProvider>

                    <CodeBlock label="Export Tailwind v4 CSS" language="css" code={cssOutput} />
                </div>
            </div>
        </div>
    );
}
