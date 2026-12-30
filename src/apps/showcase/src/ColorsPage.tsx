import * as React from "react";
import { ThemeProvider, type Contrast, type ResolvedTheme } from "@wtasnorg/ui";
import "@wtasnorg/ui/colors.css";
import palette from "../../../packages/ui/src/styles/palette.json";

const ROLES = ["soft", "border", "outline", "text"] as const;
type PaletteRole = (typeof ROLES)[number];

interface PaletteColorEntry {
    name: string;
    neutral?: boolean;
    oklch: number[];
    tintScale?: number;
    description: string;
}

const COLORS = palette.colors as PaletteColorEntry[];
const STEPS = palette.steps as number[];

function modeLabel(theme: ResolvedTheme, contrast: Contrast): string {
    if (theme === "dark" && contrast === "high") return "Dark + High contrast";
    if (theme === "dark") return "Dark";
    if (contrast === "high") return "High contrast (light)";
    return "Light (default)";
}

export default function ColorsPage() {
    const [theme, setTheme] = React.useState<ResolvedTheme>("light");
    const [contrast, setContrast] = React.useState<Contrast>("normal");
    const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

    const handleCopy = (token: string) => {
        setCopiedToken(token);
        if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
            void navigator.clipboard.writeText(token).catch(() => {});
        }
    };

    const handleReset = () => {
        setTheme("light");
        setContrast("normal");
        setCopiedToken(null);
    };

    return (
        <div className="space-y-8">
            <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900">Colors</h1>
                    <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                        {COLORS.length} perceptually uniform OKLCH base colors × {STEPS.length}{" "}
                        lightness steps ({STEPS.join(" / ")}) × {ROLES.length} semantic roles (
                        {ROLES.join(", ")}) across 4 theme modes. Neutral tint defaults to hue{" "}
                        {palette.tint.hue} / chroma {palette.tint.chroma}.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <div
                        role="group"
                        aria-label="Theme mode"
                        className="inline-flex rounded-lg border border-neutral-300 bg-white p-0.5"
                    >
                        <button
                            type="button"
                            aria-pressed={theme === "light"}
                            onClick={() => setTheme("light")}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                                theme === "light"
                                    ? "bg-primary-600 text-white"
                                    : "text-neutral-700 hover:bg-neutral-100"
                            }`}
                        >
                            Light
                        </button>
                        <button
                            type="button"
                            aria-pressed={theme === "dark"}
                            onClick={() => setTheme("dark")}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                                theme === "dark"
                                    ? "bg-primary-600 text-white"
                                    : "text-neutral-700 hover:bg-neutral-100"
                            }`}
                        >
                            Dark
                        </button>
                    </div>

                    <div
                        role="group"
                        aria-label="Contrast mode"
                        className="inline-flex rounded-lg border border-neutral-300 bg-white p-0.5"
                    >
                        <button
                            type="button"
                            aria-pressed={contrast === "normal"}
                            onClick={() => setContrast("normal")}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                                contrast === "normal"
                                    ? "bg-primary-600 text-white"
                                    : "text-neutral-700 hover:bg-neutral-100"
                            }`}
                        >
                            Normal
                        </button>
                        <button
                            type="button"
                            aria-pressed={contrast === "high"}
                            onClick={() => setContrast("high")}
                            className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                                contrast === "high"
                                    ? "bg-primary-600 text-white"
                                    : "text-neutral-700 hover:bg-neutral-100"
                            }`}
                        >
                            High contrast
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleReset}
                        className="rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100"
                    >
                        Reset
                    </button>
                </div>
            </section>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600">
                <span>
                    Active mode: <strong>{modeLabel(theme, contrast)}</strong>
                </span>
                <span aria-live="polite">
                    {copiedToken ? (
                        <>
                            Selected token: <code className="font-mono">{copiedToken}</code>
                        </>
                    ) : (
                        "Click any swatch to copy its CSS variable name."
                    )}
                </span>
            </div>

            <ThemeProvider
                theme={theme}
                contrast={contrast}
                data-testid="colors-preview"
                className="space-y-8 rounded-2xl border border-border bg-background p-6 text-foreground shadow-subtle transition-colors"
            >
                <section aria-labelledby="role-examples-heading" className="space-y-3">
                    <h2 id="role-examples-heading" className="text-lg font-semibold">
                        Role usage examples
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        Semantic state is always paired with text labels (WCAG 1.4.1) — never color
                        alone. This page opts in to{" "}
                        <code className="font-mono">@wtasnorg/ui/colors.css</code> so default
                        Tailwind colors stay untouched across the library.
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        <div
                            className="rounded-lg border p-3 text-sm"
                            style={{
                                borderColor: "var(--ui-color-red-border)",
                                backgroundColor: "var(--ui-color-red-soft)",
                            }}
                        >
                            <span
                                className="font-semibold"
                                style={{ color: "var(--ui-color-red-text)" }}
                            >
                                Error
                            </span>
                            <p className="mt-1 text-xs text-foreground">
                                <code className="font-mono">
                                    --ui-color-red-soft / -border / -text
                                </code>
                            </p>
                        </div>
                        <div
                            className="rounded-lg border p-3 text-sm"
                            style={{
                                borderColor: "var(--ui-color-teal-700)",
                                backgroundColor: "var(--ui-color-teal-soft)",
                            }}
                        >
                            <span
                                className="font-semibold"
                                style={{ color: "var(--ui-color-green-text)" }}
                            >
                                Success
                            </span>
                            <p className="mt-1 text-xs text-foreground">
                                <code className="font-mono">
                                    --ui-color-teal-soft / -teal-700 / -green-text
                                </code>
                            </p>
                        </div>
                        <div
                            className="rounded-lg border p-3 text-sm"
                            style={{
                                borderColor: "var(--ui-color-gold-border)",
                                backgroundColor: "var(--ui-color-gold-soft)",
                            }}
                        >
                            <span
                                className="font-semibold"
                                style={{ color: "var(--ui-color-gold-text)" }}
                            >
                                Warning
                            </span>
                            <p className="mt-1 text-xs text-foreground">
                                <code className="font-mono">
                                    --ui-color-gold-soft / -border / -text
                                </code>
                            </p>
                        </div>
                        <div className="flex flex-col justify-between gap-2 rounded-lg border border-border bg-surface p-3 text-sm">
                            <button
                                type="button"
                                className="inline-flex w-fit items-center rounded-md px-3 py-1.5 text-xs font-semibold text-white outline-2 outline-offset-2"
                                style={{
                                    backgroundColor: "var(--ui-color-red-500)",
                                    outlineColor: "var(--ui-color-indigo-500)",
                                }}
                            >
                                Solid + outline ring
                            </button>
                            <code className="font-mono text-xs text-muted-foreground">
                                --ui-color-red-500 / --ui-color-indigo-500
                            </code>
                        </div>
                    </div>
                </section>

                <section aria-labelledby="swatch-matrix-heading" className="space-y-4">
                    <h2 id="swatch-matrix-heading" className="text-lg font-semibold">
                        Full palette matrix
                    </h2>

                    <div className="overflow-x-auto">
                        <div className="min-w-[820px] space-y-3">
                            <div className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))_repeat(4,minmax(0,1fr))] items-center gap-2 text-xs font-medium text-muted-foreground">
                                <span>Color</span>
                                {STEPS.map((step) => (
                                    <span key={step} className="text-center font-mono">
                                        {step}
                                    </span>
                                ))}
                                {ROLES.map((role) => (
                                    <span key={role} className="text-center font-mono">
                                        {role}
                                    </span>
                                ))}
                            </div>

                            {COLORS.map((color) => (
                                <div
                                    key={color.name}
                                    data-testid={`palette-row-${color.name}`}
                                    className="grid grid-cols-[120px_repeat(5,minmax(0,1fr))_repeat(4,minmax(0,1fr))] items-center gap-2"
                                >
                                    <div className="min-w-0">
                                        <div className="text-sm font-semibold capitalize">
                                            {color.name}
                                        </div>
                                        {color.neutral ? (
                                            <div className="text-[11px] text-muted-foreground">
                                                neutral tint
                                            </div>
                                        ) : null}
                                    </div>

                                    {STEPS.map((step) => {
                                        const cssVar = `--ui-color-${color.name}-${step}`;
                                        return (
                                            <button
                                                key={cssVar}
                                                type="button"
                                                onClick={() => handleCopy(cssVar)}
                                                title={`Copy ${cssVar}`}
                                                className="group flex h-11 w-full items-center justify-center rounded-md border border-border transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                style={{ backgroundColor: `var(${cssVar})` }}
                                            >
                                                <span className="sr-only">Copy {cssVar}</span>
                                            </button>
                                        );
                                    })}

                                    {ROLES.map((role: PaletteRole) => {
                                        const cssVar = `--ui-color-${color.name}-${role}`;
                                        if (role === "border") {
                                            return (
                                                <button
                                                    key={cssVar}
                                                    type="button"
                                                    onClick={() => handleCopy(cssVar)}
                                                    title={`Copy ${cssVar}`}
                                                    className="flex h-11 w-full items-center justify-center rounded-md border-2 bg-surface text-[11px] font-medium transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                    style={{ borderColor: `var(${cssVar})` }}
                                                >
                                                    <span aria-hidden="true">border</span>
                                                    <span className="sr-only">Copy {cssVar}</span>
                                                </button>
                                            );
                                        }
                                        if (role === "outline") {
                                            return (
                                                <button
                                                    key={cssVar}
                                                    type="button"
                                                    onClick={() => handleCopy(cssVar)}
                                                    title={`Copy ${cssVar}`}
                                                    className="flex h-11 w-full items-center justify-center rounded-md bg-surface text-[11px] font-medium outline-2 -outline-offset-2 transition hover:scale-[1.03]"
                                                    style={{ outlineColor: `var(${cssVar})` }}
                                                >
                                                    <span aria-hidden="true">ring</span>
                                                    <span className="sr-only">Copy {cssVar}</span>
                                                </button>
                                            );
                                        }
                                        if (role === "text") {
                                            return (
                                                <button
                                                    key={cssVar}
                                                    type="button"
                                                    onClick={() => handleCopy(cssVar)}
                                                    title={`Copy ${cssVar}`}
                                                    className="flex h-11 w-full items-center justify-center rounded-md border border-border bg-surface text-sm font-bold transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                    style={{ color: `var(${cssVar})` }}
                                                >
                                                    <span aria-hidden="true">Aa</span>
                                                    <span className="sr-only">Copy {cssVar}</span>
                                                </button>
                                            );
                                        }
                                        return (
                                            <button
                                                key={cssVar}
                                                type="button"
                                                onClick={() => handleCopy(cssVar)}
                                                title={`Copy ${cssVar}`}
                                                className="flex h-11 w-full items-center justify-center rounded-md border border-border text-[11px] font-medium transition hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                                                style={{ backgroundColor: `var(${cssVar})` }}
                                            >
                                                <span className="sr-only">Copy {cssVar}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </ThemeProvider>
        </div>
    );
}
