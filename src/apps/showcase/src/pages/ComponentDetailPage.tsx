import { getDocsGitHubUrl, getStorybookUrl } from "../catalog";
import { CodeBlock, DemoDxToolbar, KindBadge, StatusBadge } from "../components/ShowcaseUI";
import type { Catalog, CatalogModule, CategoryInfo } from "../types";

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

export default function ComponentDetailPage({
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
    const primaryExports = module.exports.slice(0, 3).map((entry) => entry.name);
    const importTarget = module.importPath ?? `@wtasnorg/ui/${module.category}/${module.docName}`;
    const importStatement =
        primaryExports.length > 0
            ? `import { ${primaryExports.join(", ")} } from "${importTarget}";`
            : `import "${importTarget}";`;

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
                <DemoDxToolbar
                    importStatement={importStatement}
                    exampleCode={module.example}
                    docName={module.docName}
                    storyId={module.storyId}
                />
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
