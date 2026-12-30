import * as React from "react";
import { getStorybookUrl, parseRoute, useCatalog, useHashRoute } from "./catalog";
import { CodeBlock, DemoDxToolbar } from "./components/ShowcaseUI";
import type { CategoryInfo } from "./types";

export { parseRoute };

const GlobalCommandPalette = React.lazy(() =>
    import("./components/GlobalCommandPalette").then((m) => ({ default: m.GlobalCommandPalette })),
);

const HomePage = React.lazy(() => import("./pages/HomePage"));
const CatalogPage = React.lazy(() => import("./pages/CatalogPage"));
const ComponentDetailPage = React.lazy(() => import("./pages/ComponentDetailPage"));
const AppShellDemoPage = React.lazy(() => import("./AppShellDemoPage"));
const AuthDemoPage = React.lazy(() => import("./AuthDemoPage"));
const BillingDemoPage = React.lazy(() => import("./BillingDemoPage"));
const ColorsPage = React.lazy(() => import("./ColorsPage"));
const OfferingComparisonDemoPage = React.lazy(() => import("./OfferingComparisonDemoPage"));
const PanelsDemoPage = React.lazy(() => import("./PanelsDemoPage"));
const SaasPrimitivesDemoPage = React.lazy(() => import("./SaasPrimitivesDemoPage"));
const ThemeStudioPage = React.lazy(() => import("./ThemeStudioPage"));
const WorkspaceDemoPage = React.lazy(() => import("./WorkspaceDemoPage"));

export const DEMO_DX_META: Record<
    string,
    { importStatement: string; exampleCode: string; docName: string; storyId?: string }
> = {
    saas: {
        importStatement:
            'import { DataTable, Pagination, EmptyState, Stepper, MultiSelect, FileUpload } from "@wtasnorg/ui";',
        exampleCode: `<DataTable columns={columns} data={rows} rowKey="id" />`,
        docName: "Table",
        storyId: "primitives-table--docs",
    },
    billing: {
        importStatement:
            'import { PricingPlans, SubscriptionStatusCard, UsageMeter, InvoiceList } from "@wtasnorg/ui/billing";',
        exampleCode: `<PricingPlans plans={plans} onPlanSelect={(plan) => console.log(plan.id)} />`,
        docName: "PricingPlans",
        storyId: "billing-pricingplans--docs",
    },
    workspace: {
        importStatement: 'import { PanelWorkspace, SplitPane } from "@wtasnorg/ui/components";',
        exampleCode: `<PanelWorkspace panels={panels} persistenceKey="demo-workspace" />`,
        docName: "PanelWorkspace",
        storyId: "components-panelworkspace--docs",
    },
    "app-shell": {
        importStatement:
            'import { AppShell, Sidebar, StickyHeader, WorkspaceSwitcher, NotificationCenter } from "@wtasnorg/ui/layouts";',
        exampleCode: `<AppShell sidebar={<Sidebar groups={navGroups} />} header={<StickyHeader />}>{children}</AppShell>`,
        docName: "AppShell",
        storyId: "layouts-appshell--docs",
    },
    auth: {
        importStatement:
            'import { SignInForm, OtpInput, OAuthButtons, ApiKeysPanel, TeamMembersTable } from "@wtasnorg/ui/auth";',
        exampleCode: `<SignInForm onSubmit={async (values) => { await signIn(values); }} />`,
        docName: "AuthForms",
        storyId: "auth-overview--docs",
    },
    "theme-studio": {
        importStatement: 'import { ThemeProvider, useTheme } from "@wtasnorg/ui/theming";',
        exampleCode: `<ThemeProvider defaultTheme="system">{children}</ThemeProvider>`,
        docName: "ThemeProvider",
        storyId: "theming-themeprovider--docs",
    },
    features: {
        importStatement:
            'import { OfferingComparison, PanelFrame, PanelDockProvider, PanelDockTray } from "@wtasnorg/ui";',
        exampleCode: `<OfferingComparison title="Choose a plan" height="normal">{cards}</OfferingComparison>`,
        docName: "OfferingComparison",
        storyId: "features-offering-comparison--docs",
    },
    panels: {
        importStatement: 'import { PanelFrame, PanelDockProvider } from "@wtasnorg/ui";',
        exampleCode: `<PanelDockProvider><PanelFrame title="Inspector">{content}</PanelFrame></PanelDockProvider>`,
        docName: "PanelFrame",
        storyId: "components-panelframe--docs",
    },
};

export default function App() {
    const [route, navigate] = useHashRoute();
    const [paletteOpen, setPaletteOpen] = React.useState(false);
    const [paletteLoaded, setPaletteLoaded] = React.useState(false);
    const query = "query" in route ? route.query : "";

    React.useEffect(() => {
        if (paletteOpen) {
            setPaletteLoaded(true);
        }
    }, [paletteOpen]);

    React.useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setPaletteOpen((open) => !open);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const handleSearchChange = (value: string) => {
        const base =
            route.page === "category"
                ? `#/category/${encodeURIComponent(route.category)}`
                : "#/catalog";
        const nextHash = value ? `${base}?q=${encodeURIComponent(value)}` : base;
        navigate(nextHash, { replace: true });
    };

    const needsCatalog =
        route.page === "home" ||
        route.page === "catalog" ||
        route.page === "category" ||
        route.page === "component";
    const { catalog, error: catalogError } = useCatalog(needsCatalog);
    const categoryById = React.useMemo(
        () =>
            catalog
                ? new Map(catalog.categories.map((category) => [category.id, category]))
                : new Map<string, CategoryInfo>(),
        [catalog],
    );

    const renderCatalogFallback = () =>
        catalogError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-800">
                Unable to load component catalog: {catalogError}
            </div>
        ) : (
            <div className="py-12 text-center text-sm text-neutral-500">
                Loading component catalog...
            </div>
        );

    const renderRouteFallback = (label: string) => (
        <div className="py-12 text-center text-sm text-neutral-500">Loading {label}...</div>
    );

    const demoDx = DEMO_DX_META[route.page];

    return (
        <div className="flex min-h-screen flex-col bg-neutral-50">
            <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-3 sm:px-6">
                    <a href="#/" className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-primary-600 to-accent-500 text-lg font-bold text-white shadow-soft">
                            W
                        </div>
                        <span className="bg-gradient-to-r from-neutral-900 to-neutral-700 bg-clip-text text-lg font-bold tracking-tight text-transparent">
                            @wtasnorg/ui
                        </span>
                    </a>

                    <nav
                        aria-label="Main"
                        className="flex flex-wrap items-center gap-4 text-sm font-medium text-neutral-600"
                    >
                        <a href="#/catalog" className="transition hover:text-primary-700">
                            Components
                        </a>
                        <a href="#/features" className="transition hover:text-primary-700">
                            Features
                        </a>
                        <a href="#/panels" className="transition hover:text-primary-700">
                            Panels demo
                        </a>
                        <a href="#/saas" className="transition hover:text-primary-700">
                            SaaS demo
                        </a>
                        <a href="#/billing" className="transition hover:text-primary-700">
                            Billing demo
                        </a>
                        <a href="#/theme-studio" className="transition hover:text-primary-700">
                            Theme studio
                        </a>
                        <a href="#/colors" className="transition hover:text-primary-700">
                            Colors
                        </a>
                        <a
                            href={getStorybookUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition hover:text-primary-700"
                        >
                            Storybook ↗
                        </a>
                    </nav>

                    <div className="ml-auto flex w-full items-center gap-2 sm:w-auto">
                        <button
                            type="button"
                            onClick={() => setPaletteOpen(true)}
                            className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-neutral-300 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700 transition hover:border-primary-300 hover:bg-white hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
                        >
                            <span>Quick jump</span>
                            <kbd className="rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                                ⌘K
                            </kbd>
                        </button>
                        <div className="w-full sm:w-56">
                            <label htmlFor="component-search" className="sr-only">
                                Search components
                            </label>
                            <input
                                id="component-search"
                                type="search"
                                value={query}
                                onChange={(event) => handleSearchChange(event.target.value)}
                                placeholder="Filter catalog..."
                                className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                            />
                        </div>
                    </div>
                </div>
            </header>

            {paletteLoaded ? (
                <React.Suspense fallback={null}>
                    <GlobalCommandPalette
                        open={paletteOpen}
                        onOpenChange={setPaletteOpen}
                        onNavigate={navigate}
                    />
                </React.Suspense>
            ) : null}

            <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-10 sm:px-6">
                {demoDx ? (
                    <DemoDxToolbar
                        importStatement={demoDx.importStatement}
                        exampleCode={demoDx.exampleCode}
                        docName={demoDx.docName}
                        storyId={demoDx.storyId}
                    />
                ) : null}

                {route.page === "home" &&
                    (catalog ? (
                        <React.Suspense fallback={renderRouteFallback("home page")}>
                            <HomePage catalog={catalog} />
                        </React.Suspense>
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "catalog" &&
                    (catalog ? (
                        <React.Suspense fallback={renderRouteFallback("component index")}>
                            <CatalogPage
                                catalog={catalog}
                                categoryById={categoryById}
                                title="Component index"
                                description="Search every public module, inspect status metadata, and jump to generated prop tables, copyable examples, or the canonical Storybook docs page."
                                query={route.query}
                            />
                        </React.Suspense>
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "category" &&
                    (catalog ? (
                        <React.Suspense fallback={renderRouteFallback("category")}>
                            <CatalogPage
                                catalog={catalog}
                                categoryById={categoryById}
                                title="Component category"
                                description="Browse modules in this category."
                                categoryId={route.category}
                                query={route.query}
                            />
                        </React.Suspense>
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "component" &&
                    (catalog ? (
                        <React.Suspense fallback={renderRouteFallback("component docs")}>
                            <ComponentDetailPage
                                catalog={catalog}
                                categoryById={categoryById}
                                name={route.name}
                            />
                        </React.Suspense>
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "saas" && (
                    <React.Suspense fallback={renderRouteFallback("SaaS primitives demo")}>
                        <SaasPrimitivesDemoPage />
                    </React.Suspense>
                )}
                {route.page === "billing" && (
                    <React.Suspense fallback={renderRouteFallback("billing demo")}>
                        <BillingDemoPage />
                    </React.Suspense>
                )}
                {route.page === "workspace" && (
                    <React.Suspense fallback={renderRouteFallback("workspace demo")}>
                        <WorkspaceDemoPage />
                    </React.Suspense>
                )}
                {route.page === "app-shell" && (
                    <React.Suspense fallback={renderRouteFallback("app shell demo")}>
                        <AppShellDemoPage />
                    </React.Suspense>
                )}
                {route.page === "auth" && (
                    <React.Suspense fallback={renderRouteFallback("auth demo")}>
                        <AuthDemoPage />
                    </React.Suspense>
                )}
                {route.page === "colors" && (
                    <React.Suspense fallback={renderRouteFallback("colors")}>
                        <ColorsPage />
                    </React.Suspense>
                )}
                {route.page === "theme-studio" && (
                    <React.Suspense fallback={renderRouteFallback("theme studio")}>
                        <ThemeStudioPage preset={route.preset} />
                    </React.Suspense>
                )}
                {(route.page === "panels" || route.page === "features") && (
                    <div className="space-y-8">
                        {route.page === "features" && (
                            <section className="space-y-4">
                                <div>
                                    <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
                                        Features
                                    </h1>
                                    <p className="mt-1 text-sm text-neutral-600">
                                        Interactive demos for composable UI features such as
                                        offering comparisons, panels, docks, and layered frames.
                                    </p>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                                    <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-subtle">
                                        <h2 className="text-sm font-semibold text-neutral-900">
                                            OfferingComparison
                                        </h2>
                                        <p className="mt-1 text-xs text-neutral-600">
                                            Equal-height offering cards with group-owned minimum
                                            heights, a recommended outline, and typed actions.
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-subtle">
                                        <h2 className="text-sm font-semibold text-neutral-900">
                                            PanelFrame
                                        </h2>
                                        <p className="mt-1 text-xs text-neutral-600">
                                            Floatable, left/right docked, maximizable, minimizable,
                                            and closeable chrome wrapper.
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-subtle">
                                        <h2 className="text-sm font-semibold text-neutral-900">
                                            PanelDock
                                        </h2>
                                        <p className="mt-1 text-xs text-neutral-600">
                                            Floating footer tray that groups minimized and closed
                                            panels into drawers.
                                        </p>
                                    </div>
                                    <div className="rounded-xl border border-neutral-200 bg-white p-4 shadow-subtle">
                                        <h2 className="text-sm font-semibold text-neutral-900">
                                            LayerFrame
                                        </h2>
                                        <p className="mt-1 text-xs text-neutral-600">
                                            Component top bar with centered Previous, Drawer, and
                                            Next controls for z-index layered subcontainers.
                                        </p>
                                    </div>
                                </div>
                            </section>
                        )}
                        {route.page === "features" && (
                            <React.Suspense
                                fallback={renderRouteFallback("offering comparison demo")}
                            >
                                <OfferingComparisonDemoPage
                                    renderCodeBlock={(code, label) => (
                                        <CodeBlock code={code} label={label} />
                                    )}
                                />
                            </React.Suspense>
                        )}
                        <React.Suspense fallback={renderRouteFallback("panels demo")}>
                            <PanelsDemoPage
                                renderCodeBlock={(code, label) => (
                                    <CodeBlock code={code} label={label} />
                                )}
                            />
                        </React.Suspense>
                    </div>
                )}
            </main>

            <footer className="border-t border-neutral-200 bg-white py-8">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-neutral-600 sm:flex-row sm:px-6">
                    <p>© {new Date().getFullYear()} @wtasnorg/ui. All rights reserved.</p>
                    <p>Storybook examples · TypeScript-derived props · Locally built docs</p>
                </div>
            </footer>
        </div>
    );
}
