import * as React from "react";

const AppShellDemoPage = React.lazy(() => import("./AppShellDemoPage"));
const AuthDemoPage = React.lazy(() => import("./AuthDemoPage"));
const BillingDemoPage = React.lazy(() => import("./BillingDemoPage"));
const OfferingComparisonDemoPage = React.lazy(() => import("./OfferingComparisonDemoPage"));
const PanelsDemoPage = React.lazy(() => import("./PanelsDemoPage"));
const SaasPrimitivesDemoPage = React.lazy(() => import("./SaasPrimitivesDemoPage"));
const ThemeStudioPage = React.lazy(() => import("./ThemeStudioPage"));
const WorkspaceDemoPage = React.lazy(() => import("./WorkspaceDemoPage"));

type PropRow = {
    name: string;
    type: string;
    required: boolean;
    description: string;
};

type ComponentPropTable = {
    name: string;
    props: PropRow[];
    inheritsDomAttributes: boolean;
};

type CatalogExport = {
    name: string;
    kind: string;
    description: string | null;
};

type CatalogType = {
    name: string;
    description: string | null;
};

type CatalogModule = {
    key: string;
    docName: string;
    category: string;
    status: string;
    description: string;
    example: string | null;
    exports: CatalogExport[];
    types: CatalogType[];
    props: ComponentPropTable[];
    storyTitle: string | null;
    storyId: string | null;
    storyFile: string | null;
};

type CategoryInfo = {
    id: string;
    label: string;
    description: string;
};

type Catalog = {
    version: number;
    categories: CategoryInfo[];
    modules: CatalogModule[];
};

type Route =
    | { page: "home" }
    | { page: "catalog"; query: string }
    | { page: "category"; category: string; query: string }
    | { page: "component"; name: string }
    | { page: "panels" }
    | { page: "features" }
    | { page: "saas" }
    | { page: "billing" }
    | { page: "workspace" }
    | { page: "app-shell" }
    | { page: "auth" }
    | { page: "theme-studio" };

let catalogPromise: Promise<Catalog> | null = null;
let cachedCatalog: Catalog | null = null;

function loadCatalog(): Promise<Catalog> {
    if (cachedCatalog) {
        return Promise.resolve(cachedCatalog);
    }
    if (!catalogPromise) {
        catalogPromise = fetch(`${import.meta.env.BASE_URL}catalog.json`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load catalog (${response.status})`);
                }
                return response.json() as Promise<Catalog>;
            })
            .then((data) => {
                cachedCatalog = data;
                return data;
            })
            .catch((error: unknown) => {
                catalogPromise = null;
                throw error;
            });
    }
    return catalogPromise;
}

function useCatalog(enabled: boolean): { catalog: Catalog | null; error: string | null } {
    const [catalog, setCatalog] = React.useState<Catalog | null>(cachedCatalog);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!enabled || cachedCatalog) {
            return;
        }
        let cancelled = false;
        loadCatalog()
            .then((data) => {
                if (!cancelled) {
                    setCatalog(data);
                    setError(null);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Failed to load catalog.");
                }
            });
        return () => {
            cancelled = true;
        };
    }, [enabled]);

    return { catalog, error };
}

const storybookBaseUrl = import.meta.env.DEV
    ? "http://localhost:6006/"
    : `${import.meta.env.BASE_URL}storybook/`;

function getStorybookUrl(storyId?: string | null): string {
    return storyId
        ? `${storybookBaseUrl}?path=/docs/${encodeURIComponent(storyId)}`
        : storybookBaseUrl;
}

function getDocsGitHubUrl(docName: string): string {
    return `https://github.com/wtasg/ui/blob/main/docs/${encodeURIComponent(docName)}.md`;
}

function safeDecodeSegment(segment: string): string {
    try {
        return decodeURIComponent(segment);
    } catch {
        return segment;
    }
}

export function parseRoute(hash: string): Route {
    const raw = hash.replace(/^#\/?/, "");
    const [pathPart = "", queryPart = ""] = raw.split("?");
    const query = new URLSearchParams(queryPart).get("q") ?? "";
    const segments = pathPart
        .split("/")
        .filter(Boolean)
        .map((segment) => safeDecodeSegment(segment));

    if (segments[0] === "catalog") {
        return { page: "catalog", query };
    }
    if (segments[0] === "panels") {
        return { page: "panels" };
    }
    if (segments[0] === "features") {
        return { page: "features" };
    }
    if (segments[0] === "saas") {
        return { page: "saas" };
    }
    if (segments[0] === "billing") {
        return { page: "billing" };
    }
    if (segments[0] === "workspace") {
        return { page: "workspace" };
    }
    if (segments[0] === "app-shell") {
        return { page: "app-shell" };
    }
    if (segments[0] === "auth") {
        return { page: "auth" };
    }
    if (segments[0] === "theme-studio") {
        return { page: "theme-studio" };
    }
    if (segments[0] === "category" && segments[1]) {
        return { page: "category", category: segments[1], query };
    }
    if (segments[0] === "component" && segments[1]) {
        return { page: "component", name: segments[1] };
    }
    return { page: "home" };
}

function useHashRoute(): [Route, (hash: string, options?: { replace?: boolean }) => void] {
    const [route, setRoute] = React.useState<Route>(() => parseRoute(window.location.hash));

    React.useEffect(() => {
        const handleHashChange = () => setRoute(parseRoute(window.location.hash));
        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    const navigate = React.useCallback((hash: string, options?: { replace?: boolean }) => {
        if (options?.replace) {
            window.history.replaceState(null, "", hash);
        } else {
            window.location.hash = hash;
        }
        setRoute(parseRoute(hash));
    }, []);

    return [route, navigate];
}

function matchesQuery(module: CatalogModule, query: string): boolean {
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
        return true;
    }

    const categoryLabel = categoryById.get(module.category)?.label ?? module.category;
    const haystack = [
        module.docName,
        module.key,
        module.description,
        module.category,
        categoryLabel,
        module.status,
        module.storyTitle ?? "",
        ...module.exports.map((entry) => entry.name),
        ...module.exports.map((entry) => entry.description ?? ""),
        ...module.types.map((entry) => entry.name),
    ]
        .join(" ")
        .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
}

function StatusBadge({ status }: { status: string }) {
    const tone =
        status === "stable"
            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
            : status === "experimental"
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-rose-50 text-rose-700 border-rose-200";

    return (
        <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${tone}`}
        >
            {status}
        </span>
    );
}

function KindBadge({ kind }: { kind: string }) {
    return (
        <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium capitalize text-neutral-600">
            {kind}
        </span>
    );
}

function CopyButton({ text, label }: { text: string; label: string }) {
    const [copied, setCopied] = React.useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch {
            setCopied(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleCopy}
            className="rounded-md border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-100 transition hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            aria-label={copied ? `${label} copied` : `Copy ${label}`}
        >
            {copied ? "Copied" : "Copy"}
        </button>
    );
}

function CodeBlock({ code, label }: { code: string; label: string }) {
    return (
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-soft">
            <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2">
                <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                    {label}
                </span>
                <CopyButton text={code} label={label} />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-100">
                <code>{code}</code>
            </pre>
        </div>
    );
}

function ComponentCard({ module }: { module: CatalogModule }) {
    const runtimeExports = module.exports.map((entry) => entry.name).slice(0, 4);

    return (
        <article className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle transition hover:border-primary-200 hover:shadow-soft">
            <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                    <a
                        href={`#/component/${encodeURIComponent(module.docName)}`}
                        className="text-lg font-bold text-neutral-900 hover:text-primary-700"
                    >
                        {module.docName}
                    </a>
                    <p className="mt-0.5 text-xs font-medium text-neutral-500">
                        {categoryById.get(module.category)?.label ?? module.category}
                    </p>
                </div>
                <StatusBadge status={module.status} />
            </div>

            <p className="mb-4 flex-1 text-sm leading-relaxed text-neutral-600">
                {module.description}
            </p>

            {runtimeExports.length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                    {runtimeExports.map((name) => (
                        <code
                            key={name}
                            className="rounded bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700"
                        >
                            {name}
                        </code>
                    ))}
                    {module.exports.length > runtimeExports.length && (
                        <span className="px-1 text-[11px] text-neutral-500">
                            +{module.exports.length - runtimeExports.length} more
                        </span>
                    )}
                </div>
            )}

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2 text-sm">
                <a
                    href={`#/component/${encodeURIComponent(module.docName)}`}
                    className="font-semibold text-primary-700 hover:text-primary-800"
                >
                    Details
                </a>
                {module.storyId && (
                    <a
                        href={getStorybookUrl(module.storyId)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-neutral-600 hover:text-neutral-900"
                    >
                        Open in Storybook ↗
                    </a>
                )}
            </div>
        </article>
    );
}

function SearchSummary({ query, count }: { query: string; count: number }) {
    if (!query.trim()) {
        return <p className="text-sm text-neutral-500">{count} modules</p>;
    }
    return (
        <p className="text-sm text-neutral-500">
            {count} match{count === 1 ? "" : "es"} for{" "}
            <span className="font-semibold text-neutral-700">“{query}”</span>
        </p>
    );
}

function HomePage({ catalog }: { catalog: Catalog }) {
    const componentCount = catalog.modules.filter((module) =>
        module.exports.some((entry) => entry.kind === "component"),
    ).length;
    const hookCount = catalog.modules.filter((module) =>
        module.exports.some((entry) => entry.kind === "hook"),
    ).length;
    const utilityCount = catalog.modules.filter((module) =>
        module.exports.some((entry) => entry.kind === "utility"),
    ).length;

    const installCode = "npm install @wtasnorg/ui react react-dom tailwindcss";
    const usageCode = `import "@wtasnorg/ui/styles.css";
import { Button } from "@wtasnorg/ui";

export function Example() {
  return <Button priority="primary">Save</Button>;
}`;

    return (
        <div className="space-y-16">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary-50 via-white to-neutral-50 px-6 py-16 text-center shadow-subtle ring-1 ring-neutral-200 sm:px-12">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                    @wtasnorg/ui documentation
                </p>
                <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-neutral-900 sm:text-5xl">
                    A lightweight landing page for a complete React component workbench
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
                    Storybook is the canonical place for interactive component examples, controls,
                    accessibility checks, and guides. Use this portal to search the catalog, review
                    TypeScript-derived prop tables, and copy code snippets.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href={getStorybookUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-primary-600 px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-primary-700"
                    >
                        Open Storybook workbench ↗
                    </a>
                    <a
                        href="#/catalog"
                        className="rounded-lg border border-neutral-300 bg-white px-5 py-2.5 text-sm font-semibold text-neutral-800 transition hover:border-primary-300 hover:text-primary-700"
                    >
                        Browse component index
                    </a>
                    <a
                        href="#/features"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        Explore features
                    </a>
                    <a
                        href="#/saas"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        SaaS primitives demo
                    </a>
                    <a
                        href="#/billing"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        Billing demo
                    </a>
                    <a
                        href="#/workspace"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        Workspace demo
                    </a>
                    <a
                        href="#/app-shell"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        App shell demo
                    </a>
                    <a
                        href="#/auth"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        Auth demo
                    </a>
                    <a
                        href="#/theme-studio"
                        className="rounded-lg border border-primary-200 bg-primary-50 px-5 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
                    >
                        Theme studio
                    </a>
                </div>

                <dl className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
                    {[
                        ["Modules", catalog.modules.length],
                        ["Components", componentCount],
                        ["Hooks", hookCount],
                        ["Utilities", utilityCount],
                    ].map(([label, value]) => (
                        <div
                            key={label}
                            className="rounded-xl border border-neutral-200 bg-white px-4 py-3 shadow-subtle"
                        >
                            <dt className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                {label}
                            </dt>
                            <dd className="mt-1 text-2xl font-extrabold text-neutral-900">
                                {value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                        Quick start
                    </h2>
                    <p className="text-sm leading-relaxed text-neutral-600">
                        Install the package with its peer dependencies, import the shared Tailwind
                        v4 stylesheet once, and start composing from the package root.
                    </p>
                    <CodeBlock code={installCode} label="Install" />
                    <CodeBlock code={usageCode} label="Usage example" />
                </div>

                <div className="space-y-4">
                    <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                        Where documentation lives
                    </h2>
                    <div className="grid gap-4">
                        <a
                            href={getStorybookUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle transition hover:border-primary-200"
                        >
                            <h3 className="font-bold text-neutral-900">Storybook workbench ↗</h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                Canonical interactive examples, prop controls, autodocs,
                                accessibility checks, and long-form guides for every public
                                component, hook, and utility.
                            </p>
                        </a>
                        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle">
                            <h3 className="font-bold text-neutral-900">Component catalog</h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                Searchable index and category landing pages with status metadata,
                                copyable usage examples, and prop tables generated from the library
                                TypeScript types.
                            </p>
                        </div>
                        <a
                            href="https://github.com/wtasg/ui/tree/main/docs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle transition hover:border-primary-200"
                        >
                            <h3 className="font-bold text-neutral-900">
                                Generated Markdown docs ↗
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                                One Markdown file per public module under{" "}
                                <code className="rounded bg-neutral-100 px-1">docs/</code>,
                                including usage examples and TypeScript-derived prop tables.
                            </p>
                        </a>
                    </div>
                </div>
            </section>

            <section className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-neutral-900">
                        Browse by category
                    </h2>
                    <p className="mt-1 text-sm text-neutral-600">
                        Each category has its own landing page in the component index.
                    </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {catalog.categories.map((category) => {
                        const modules = catalog.modules.filter(
                            (module) => module.category === category.id,
                        );
                        return (
                            <a
                                key={category.id}
                                href={`#/category/${encodeURIComponent(category.id)}`}
                                className="flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle transition hover:border-primary-200 hover:shadow-soft"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <h3 className="font-bold text-neutral-900">{category.label}</h3>
                                    <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-semibold text-neutral-600">
                                        {modules.length}
                                    </span>
                                </div>
                                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                                    {category.description}
                                </p>
                                <p className="mt-4 text-xs font-medium text-neutral-500">
                                    {modules
                                        .slice(0, 4)
                                        .map((module) => module.docName)
                                        .join(" · ")}
                                    {modules.length > 4 ? " · …" : ""}
                                </p>
                            </a>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

function CatalogPage({
    catalog,
    categoryById,
    title,
    description,
    categoryId,
    query,
}: {
    catalog: Catalog;
    categoryById: Map<string, CategoryInfo>;
    title: string;
    description: string;
    categoryId?: string;
    query: string;
}) {
    const category = categoryId ? categoryById.get(categoryId) : null;
    const scopedModules = categoryId
        ? catalog.modules.filter((module) => module.category === categoryId)
        : catalog.modules;
    const visibleModules = scopedModules.filter((module) => matchesQuery(module, query));

    if (categoryId && !category) {
        return (
            <section className="rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-subtle">
                <h1 className="text-2xl font-bold text-neutral-900">Category not found</h1>
                <p className="mt-2 text-sm text-neutral-600">
                    The category “{categoryId}” does not exist.
                </p>
                <a
                    href="#/catalog"
                    className="mt-4 inline-block text-sm font-semibold text-primary-700 hover:text-primary-800"
                >
                    Back to the component index
                </a>
            </section>
        );
    }

    return (
        <div className="space-y-8">
            <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 text-sm text-neutral-500"
            >
                <a href="#/" className="hover:text-neutral-900">
                    Home
                </a>
                <span aria-hidden="true">/</span>
                {category ? (
                    <a href="#/catalog" className="hover:text-neutral-900">
                        Component index
                    </a>
                ) : (
                    <span className="text-neutral-900">Component index</span>
                )}
                {category && (
                    <>
                        <span aria-hidden="true">/</span>
                        <span className="text-neutral-900">{category.label}</span>
                    </>
                )}
            </nav>

            <header className="space-y-2">
                <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
                    {category?.label ?? title}
                </h1>
                <p className="max-w-3xl text-sm leading-relaxed text-neutral-600">
                    {category?.description ?? description}
                </p>
            </header>

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    <a
                        href="#/catalog"
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                            !category
                                ? "border-primary-200 bg-primary-50 text-primary-700"
                                : "border-neutral-200 bg-white text-neutral-600 hover:text-neutral-900"
                        }`}
                    >
                        All categories
                    </a>
                    {catalog.categories.map((item) => (
                        <a
                            key={item.id}
                            href={`#/category/${encodeURIComponent(item.id)}`}
                            className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                                category?.id === item.id
                                    ? "border-primary-200 bg-primary-50 text-primary-700"
                                    : "border-neutral-200 bg-white text-neutral-600 hover:text-neutral-900"
                            }`}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
                <SearchSummary query={query} count={visibleModules.length} />
            </div>

            {visibleModules.length === 0 ? (
                <div className="rounded-xl border border-dashed border-neutral-300 bg-white p-10 text-center">
                    <p className="font-semibold text-neutral-800">No components found</p>
                    <p className="mt-1 text-sm text-neutral-600">
                        Try a different search term or browse all categories.
                    </p>
                    {query && (
                        <a
                            href={
                                categoryId
                                    ? `#/category/${encodeURIComponent(categoryId)}`
                                    : "#/catalog"
                            }
                            className="mt-4 inline-block text-sm font-semibold text-primary-700"
                        >
                            Clear search
                        </a>
                    )}
                </div>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleModules.map((module) => (
                        <ComponentCard key={module.key} module={module} />
                    ))}
                </div>
            )}
        </div>
    );
}

function PropsSection({ module }: { module: CatalogModule }) {
    const components = module.props.filter((component) => component.props.length > 0);
    if (components.length === 0) {
        return null;
    }

    return (
        <section className="space-y-5">
            <div>
                <h2 className="text-xl font-bold text-neutral-900">Props</h2>
                <p className="mt-1 text-sm text-neutral-600">
                    Generated from the exported TypeScript component types.
                </p>
            </div>

            {components.map((component) => (
                <div
                    key={component.name}
                    className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-subtle"
                >
                    <div className="border-b border-neutral-200 bg-neutral-50 px-4 py-3">
                        <h3 className="font-mono text-sm font-bold text-neutral-900">
                            {component.name}
                        </h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-neutral-200 text-left text-sm">
                            <thead className="bg-white text-xs uppercase tracking-wider text-neutral-500">
                                <tr>
                                    <th scope="col" className="px-4 py-3 font-semibold">
                                        Prop
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-semibold">
                                        Type
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-semibold">
                                        Required
                                    </th>
                                    <th scope="col" className="px-4 py-3 font-semibold">
                                        Description
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-100">
                                {component.props.map((prop) => (
                                    <tr key={prop.name} className="align-top">
                                        <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-neutral-900">
                                            {prop.name}
                                        </td>
                                        <td className="px-4 py-3 font-mono text-xs text-neutral-700">
                                            {prop.type}
                                        </td>
                                        <td className="px-4 py-3 text-xs text-neutral-600">
                                            {prop.required ? "Yes" : "No"}
                                        </td>
                                        <td className="px-4 py-3 text-xs leading-relaxed text-neutral-600">
                                            {prop.description || "—"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {component.inheritsDomAttributes && (
                        <p className="border-t border-neutral-100 px-4 py-2.5 text-xs text-neutral-500">
                            Also accepts standard HTML/React DOM attributes for the underlying
                            element.
                        </p>
                    )}
                </div>
            ))}
        </section>
    );
}

function ComponentDetailPage({
    catalog,
    categoryById,
    name,
}: {
    catalog: Catalog;
    categoryById: Map<string, CategoryInfo>;
    name: string;
}) {
    const module = catalog.modules.find((entry) => entry.docName === name || entry.key === name);

    if (!module) {
        return (
            <section className="rounded-xl border border-neutral-200 bg-white p-8 text-center shadow-subtle">
                <h1 className="text-2xl font-bold text-neutral-900">Component not found</h1>
                <p className="mt-2 text-sm text-neutral-600">
                    No catalog entry named “{name}” exists.
                </p>
                <a
                    href="#/catalog"
                    className="mt-4 inline-block text-sm font-semibold text-primary-700 hover:text-primary-800"
                >
                    Back to the component index
                </a>
            </section>
        );
    }

    const category = categoryById.get(module.category);

    return (
        <article className="space-y-10">
            <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-sm text-neutral-500"
            >
                <a href="#/" className="hover:text-neutral-900">
                    Home
                </a>
                <span aria-hidden="true">/</span>
                <a href="#/catalog" className="hover:text-neutral-900">
                    Component index
                </a>
                {category && (
                    <>
                        <span aria-hidden="true">/</span>
                        <a
                            href={`#/category/${encodeURIComponent(category.id)}`}
                            className="hover:text-neutral-900"
                        >
                            {category.label}
                        </a>
                    </>
                )}
                <span aria-hidden="true">/</span>
                <span className="text-neutral-900">{module.docName}</span>
            </nav>

            <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                    <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
                        {module.docName}
                    </h1>
                    <StatusBadge status={module.status} />
                    {category && (
                        <a
                            href={`#/category/${encodeURIComponent(category.id)}`}
                            className="text-sm font-medium text-neutral-500 hover:text-neutral-900"
                        >
                            {category.label}
                        </a>
                    )}
                </div>
                <p className="max-w-3xl text-base leading-relaxed text-neutral-600">
                    {module.description}
                </p>
                <div className="flex flex-wrap gap-3 text-sm">
                    {module.storyId && (
                        <a
                            href={getStorybookUrl(module.storyId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-primary-600 px-4 py-2 font-semibold text-white transition hover:bg-primary-700"
                        >
                            Open interactive docs in Storybook ↗
                        </a>
                    )}
                    <a
                        href={getDocsGitHubUrl(module.docName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg border border-neutral-300 bg-white px-4 py-2 font-semibold text-neutral-800 transition hover:border-primary-300 hover:text-primary-700"
                    >
                        View generated Markdown ↗
                    </a>
                </div>
            </header>

            {module.example && (
                <section className="space-y-4">
                    <div>
                        <h2 className="text-xl font-bold text-neutral-900">Usage example</h2>
                        <p className="mt-1 text-sm text-neutral-600">
                            Copy a minimal snippet to get started.
                        </p>
                    </div>
                    <CodeBlock code={module.example} label={`${module.docName} usage example`} />
                </section>
            )}

            <PropsSection module={module} />

            <section className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle">
                    <h2 className="text-lg font-bold text-neutral-900">Runtime exports</h2>
                    <ul className="mt-4 space-y-3">
                        {module.exports.map((entry) => (
                            <li key={entry.name}>
                                <div className="flex flex-wrap items-center gap-2">
                                    <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs font-semibold text-neutral-900">
                                        {entry.name}
                                    </code>
                                    <KindBadge kind={entry.kind} />
                                </div>
                                {entry.description && (
                                    <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                                        {entry.description}
                                    </p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-subtle">
                    <h2 className="text-lg font-bold text-neutral-900">Type exports</h2>
                    {module.types.length === 0 ? (
                        <p className="mt-4 text-sm text-neutral-600">
                            No exported types for this module.
                        </p>
                    ) : (
                        <ul className="mt-4 space-y-3">
                            {module.types.map((entry) => (
                                <li key={entry.name}>
                                    <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-xs font-semibold text-neutral-900">
                                        {entry.name}
                                    </code>
                                    {entry.description && (
                                        <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                                            {entry.description}
                                        </p>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </section>
        </article>
    );
}

export default function App() {
    const [route, navigate] = useHashRoute();
    const query = "query" in route ? route.query : "";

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
                        className="flex items-center gap-4 text-sm font-medium text-neutral-600"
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
                        <a
                            href={getStorybookUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition hover:text-primary-700"
                        >
                            Storybook ↗
                        </a>
                    </nav>

                    <div className="ml-auto w-full sm:w-64">
                        <label htmlFor="component-search" className="sr-only">
                            Search components
                        </label>
                        <input
                            id="component-search"
                            type="search"
                            value={query}
                            onChange={(event) => handleSearchChange(event.target.value)}
                            placeholder="Search components..."
                            className="w-full rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
                        />
                    </div>
                </div>
            </header>

            <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6">
                {route.page === "home" &&
                    (catalog ? <HomePage catalog={catalog} /> : renderCatalogFallback())}
                {route.page === "catalog" &&
                    (catalog ? (
                        <CatalogPage
                            catalog={catalog}
                            categoryById={categoryById}
                            title="Component index"
                            description="Search every public module, inspect status metadata, and jump to generated prop tables, copyable examples, or the canonical Storybook docs page."
                            query={route.query}
                        />
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "category" &&
                    (catalog ? (
                        <CatalogPage
                            catalog={catalog}
                            categoryById={categoryById}
                            title="Component category"
                            description="Browse modules in this category."
                            categoryId={route.category}
                            query={route.query}
                        />
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "component" &&
                    (catalog ? (
                        <ComponentDetailPage
                            catalog={catalog}
                            categoryById={categoryById}
                            name={route.name}
                        />
                    ) : (
                        renderCatalogFallback()
                    ))}
                {route.page === "saas" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading SaaS primitives demo...
                            </div>
                        }
                    >
                        <SaasPrimitivesDemoPage />
                    </React.Suspense>
                )}
                {route.page === "billing" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading billing demo...
                            </div>
                        }
                    >
                        <BillingDemoPage />
                    </React.Suspense>
                )}
                {route.page === "workspace" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading workspace demo...
                            </div>
                        }
                    >
                        <WorkspaceDemoPage />
                    </React.Suspense>
                )}
                {route.page === "app-shell" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading app shell demo...
                            </div>
                        }
                    >
                        <AppShellDemoPage />
                    </React.Suspense>
                )}
                {route.page === "auth" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading auth demo...
                            </div>
                        }
                    >
                        <AuthDemoPage />
                    </React.Suspense>
                )}
                {route.page === "theme-studio" && (
                    <React.Suspense
                        fallback={
                            <div className="py-12 text-center text-sm text-neutral-500">
                                Loading theme studio...
                            </div>
                        }
                    >
                        <ThemeStudioPage />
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
                                fallback={
                                    <div className="py-12 text-center text-sm text-neutral-500">
                                        Loading offering comparison demo...
                                    </div>
                                }
                            >
                                <OfferingComparisonDemoPage
                                    renderCodeBlock={(code, label) => (
                                        <CodeBlock code={code} label={label} />
                                    )}
                                />
                            </React.Suspense>
                        )}
                        <React.Suspense
                            fallback={
                                <div className="py-12 text-center text-sm text-neutral-500">
                                    Loading panels demo...
                                </div>
                            }
                        >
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
