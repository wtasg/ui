import * as React from "react";
import { getDocsApiUrl, getDocsMarkdownUrl, getStorybookUrl } from "../catalog";
import type { CatalogModule, CategoryInfo } from "../types";

export function StatusBadge({ status }: { status: string }) {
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

export function KindBadge({ kind }: { kind: string }) {
    return (
        <span className="inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[11px] font-medium capitalize text-neutral-600">
            {kind}
        </span>
    );
}

export function CopyButton({
    text,
    label,
    ariaLabel,
    copiedAriaLabel,
    variant = "dark",
}: {
    text: string;
    label: string;
    ariaLabel?: string;
    copiedAriaLabel?: string;
    variant?: "dark" | "light";
}) {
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

    const styles =
        variant === "light"
            ? "rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs font-medium text-neutral-800 transition hover:border-primary-300 hover:text-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400"
            : "rounded-md border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-neutral-100 transition hover:bg-neutral-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400";

    const computedAriaLabel = copied
        ? (copiedAriaLabel ?? `${label} copied`)
        : (ariaLabel ?? (label.startsWith("Copy ") ? label : `Copy ${label}`));

    return (
        <button
            type="button"
            onClick={handleCopy}
            className={styles}
            aria-label={computedAriaLabel}
        >
            {copied ? "Copied" : label}
        </button>
    );
}

export function CodeBlock({ code, label }: { code: string; label: string }) {
    return (
        <div className="overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 shadow-soft">
            <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-2">
                <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                    {label}
                </span>
                <CopyButton
                    text={code}
                    label="Copy"
                    ariaLabel={`Copy ${label}`}
                    copiedAriaLabel={`${label} copied`}
                />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-100">
                <code>{code}</code>
            </pre>
        </div>
    );
}

/**
 * Compact DX toolbar displayed on demo and component detail pages with
 * copy-import, optional copy-example TSX, and quick-links to Storybook,
 * generated Markdown (`.md`), and versioned Docs API JSON (`.json`).
 */
export function DemoDxToolbar({
    importStatement,
    exampleCode,
    docName,
    storyId,
}: {
    importStatement: string;
    exampleCode?: string | null;
    docName: string;
    storyId?: string | null;
}) {
    return (
        <div
            role="region"
            aria-label={`${docName} developer actions`}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 shadow-subtle"
        >
            <div className="flex min-w-0 flex-wrap items-center gap-2">
                <code className="max-w-full truncate rounded bg-neutral-100 px-2 py-1 font-mono text-xs text-neutral-800">
                    {importStatement}
                </code>
                <CopyButton text={importStatement} label="Copy import" variant="light" />
                {exampleCode ? (
                    <CopyButton text={exampleCode} label="Copy TSX" variant="light" />
                ) : null}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <a
                    href={getStorybookUrl(storyId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-neutral-700 transition hover:border-primary-300 hover:text-primary-700"
                >
                    Storybook ↗
                </a>
                <a
                    href={getDocsMarkdownUrl(docName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-neutral-700 transition hover:border-primary-300 hover:text-primary-700"
                >
                    .md ↗
                </a>
                <a
                    href={getDocsApiUrl(docName)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-neutral-700 transition hover:border-primary-300 hover:text-primary-700"
                >
                    .json ↗
                </a>
            </div>
        </div>
    );
}

export function ComponentCard({
    module,
    categoryById,
}: {
    module: CatalogModule;
    categoryById: Map<string, CategoryInfo>;
}) {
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

export function SearchSummary({ query, count }: { query: string; count: number }) {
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
