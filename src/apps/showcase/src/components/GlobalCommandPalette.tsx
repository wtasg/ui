import * as React from "react";
import { CommandPalette, type CommandPaletteItem } from "@wtasnorg/ui";
import themePresets from "../../../../packages/ui/src/theming/presets.json";
import { getStorybookUrl, useSearchIndex } from "../catalog";

const DEMO_ITEMS: Array<{
    id: string;
    label: string;
    description: string;
    href: string;
    keywords: string[];
}> = [
    {
        id: "demo-features",
        label: "Features & offering comparison",
        description: "Equal-height pricing cards, PanelFrame, PanelDock, LayerFrame",
        href: "#/features",
        keywords: ["demo", "features", "offering", "comparison", "pricing"],
    },
    {
        id: "demo-panels",
        label: "Panels & docking demo",
        description: "Floatable, docked, maximizable, minimizable panels",
        href: "#/panels",
        keywords: ["demo", "panels", "dock", "layer"],
    },
    {
        id: "demo-saas",
        label: "SaaS primitives demo",
        description: "DataTable, Pagination, EmptyState, Stepper, MultiSelect, FileUpload",
        href: "#/saas",
        keywords: ["demo", "saas", "table", "pagination", "stepper"],
    },
    {
        id: "demo-billing",
        label: "Billing & subscriptions demo",
        description: "PricingPlans, SubscriptionStatusCard, UsageMeter, InvoiceList",
        href: "#/billing",
        keywords: ["demo", "billing", "stripe", "pricing", "invoice"],
    },
    {
        id: "demo-workspace",
        label: "Workspace demo",
        description: "PanelWorkspace and SplitPane resizable layouts",
        href: "#/workspace",
        keywords: ["demo", "workspace", "splitpane"],
    },
    {
        id: "demo-app-shell",
        label: "App shell demo",
        description: "AppShell, Sidebar, StickyHeader, WorkspaceSwitcher, NotificationCenter",
        href: "#/app-shell",
        keywords: ["demo", "shell", "sidebar", "header", "notifications"],
    },
    {
        id: "demo-auth",
        label: "Auth & account demo",
        description: "SignInForm, OtpInput, OAuthButtons, ApiKeysPanel, TeamMembersTable",
        href: "#/auth",
        keywords: ["demo", "auth", "login", "apikeys", "team"],
    },
    {
        id: "demo-colors",
        label: "Color palette",
        description: "16 OKLCH base colors × 5 steps × 4 semantic roles across 4 theme modes",
        href: "#/colors",
        keywords: ["colors", "palette", "oklch", "tokens", "swatches", "contrast"],
    },
];

const THEME_STUDIO_ITEMS: Array<{
    id: string;
    label: string;
    description: string;
    href: string;
    keywords: string[];
}> = [
    {
        id: "theme-studio-home",
        label: "Theme Studio",
        description: "Live semantic tokens, contrast checks, dark mode & presets",
        href: "#/theme-studio",
        keywords: ["theme", "studio", "tokens", "contrast", "dark", "preset"],
    },
    ...themePresets.map((preset) => ({
        id: `theme-preset-${preset.name.toLowerCase()}`,
        label: `Theme Studio — ${preset.name} preset`,
        description: `Preview the ${preset.name} palette (${preset.primary} / ${preset.accent})`,
        href: `#/theme-studio?preset=${encodeURIComponent(preset.name)}`,
        keywords: ["theme", "preset", preset.name.toLowerCase(), "palette", "studio"],
    })),
];

export function GlobalCommandPalette({
    open,
    onOpenChange,
    onNavigate,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onNavigate: (hash: string) => void;
}) {
    const { index, error } = useSearchIndex(open);

    const items = React.useMemo<CommandPaletteItem[]>(() => {
        const result: CommandPaletteItem[] = [];

        for (const demo of DEMO_ITEMS) {
            result.push({
                id: demo.id,
                label: demo.label,
                description: demo.description,
                group: "Interactive Demos",
                keywords: demo.keywords,
                onSelect: () => onNavigate(demo.href),
            });
        }

        for (const theme of THEME_STUDIO_ITEMS) {
            result.push({
                id: theme.id,
                label: theme.label,
                description: theme.description,
                group: "Theme Studio",
                keywords: theme.keywords,
                onSelect: () => onNavigate(theme.href),
            });
        }

        result.push({
            id: "storybook-root",
            label: "Open Storybook workbench",
            description: "Interactive controls, autodocs, and accessibility addon",
            group: "Storybook",
            keywords: ["storybook", "workbench", "docs", "a11y"],
            onSelect: () => {
                window.open(getStorybookUrl(), "_blank", "noopener,noreferrer");
            },
        });

        if (index?.entries) {
            const categories = new Set<string>();
            for (const entry of index.entries) {
                categories.add(entry.category);
                result.push({
                    id: `component-${entry.docName}`,
                    label: entry.docName,
                    description: entry.summary,
                    group: "Components & Modules",
                    keywords: [
                        entry.docName,
                        entry.category,
                        entry.importPath,
                        entry.status,
                        ...entry.keywords,
                        ...entry.propNames,
                    ],
                    onSelect: () => onNavigate(`#/component/${encodeURIComponent(entry.docName)}`),
                });
            }

            for (const cat of [...categories].sort()) {
                result.push({
                    id: `category-${cat}`,
                    label: `Category: ${cat}`,
                    description: `Browse all ${cat} modules`,
                    group: "Categories",
                    keywords: [cat, "category"],
                    onSelect: () => onNavigate(`#/category/${encodeURIComponent(cat)}`),
                });
            }
        }

        return result;
    }, [index, onNavigate]);

    return (
        <CommandPalette
            open={open}
            onOpenChange={onOpenChange}
            title="Search @wtasnorg/ui"
            description="Jump to any component, category, demo, Theme Studio preset, or Storybook."
            placeholder="Search components, props, demos, or categories..."
            items={items}
            emptyMessage={
                error
                    ? `Unable to load search index: ${error}`
                    : index
                      ? "No matching components or demos found."
                      : "Loading search index..."
            }
        />
    );
}
