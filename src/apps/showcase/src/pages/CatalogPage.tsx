import { ComponentCard, SearchSummary } from "../components/ShowcaseUI";
import type { Catalog, CatalogModule, CategoryInfo } from "../types";

function matchesQuery(
    module: CatalogModule,
    query: string,
    categoryById: Map<string, CategoryInfo>,
): boolean {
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

export default function CatalogPage({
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
    const visibleModules = scopedModules.filter((module) =>
        matchesQuery(module, query, categoryById),
    );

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
                        <ComponentCard
                            key={module.key}
                            module={module}
                            categoryById={categoryById}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}
