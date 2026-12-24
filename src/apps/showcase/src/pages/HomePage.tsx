import { getStorybookUrl } from "../catalog";
import { CodeBlock } from "../components/ShowcaseUI";
import type { Catalog } from "../types";

export default function HomePage({ catalog }: { catalog: Catalog }) {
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
