/**
 * Lightweight token count heuristic (~4 chars/token for English + Markdown/TSX).
 */
export function estimateTokens(text) {
    return Math.ceil(String(text).length / 4);
}

/**
 * Render a concise `llms.txt` index following https://llmstxt.org conventions.
 * All links are relative to the docs root (`docs/` locally, `/ui/docs/` on GitHub Pages).
 */
export function renderLlmsTxt(catalog) {
    const lines = [
        `# ${catalog.packageName}`,
        "",
        `> React component library (${catalog.packageVersion}) built with Tailwind CSS v4 and Radix UI. ${catalog.modules.length} documented public modules across ${catalog.categories.length} categories.`,
        "",
        "## Quick Start",
        "",
        "```bash",
        "npm install @wtasnorg/ui react react-dom tailwindcss lucide-react",
        "```",
        "",
        "```tsx",
        'import "@wtasnorg/ui/styles.css";',
        'import { Button } from "@wtasnorg/ui/primitives/Button";',
        "```",
        "",
        "## Rules for Coding Agents",
        "",
        "- Prefer exact subpath imports (`@wtasnorg/ui/primitives/Button`, `@wtasnorg/ui/auth`, etc.) over importing the full root barrel.",
        '- `zod` is an **optional** peer dependency. Use async helpers from `@wtasnorg/ui/forms/form.integrations` or `@wtasnorg/ui/auth/auth.validation` (dynamic `import("zod")`); do not statically import `zod` in library modules.',
        '- Modules marked `[client]` include `"use client"` and must run in client components under React Server Components (e.g. Next.js App Router).',
        "- Do not invent component props or exports; verify them in the linked Markdown doc or `catalog.json`.",
        "",
        "## Machine-Readable Artifacts",
        "",
        "- [Component Catalog (JSON)](./catalog.json): Full structured metadata for all modules, props, types, tokens, and recipes.",
        "- [Catalog JSON Schema](./catalog.schema.json): JSON Schema Draft 2020-12 contract for `catalog.json`.",
        "- [Full Consolidated Reference](./llms-full.txt): Single-file docs + recipes + tokens for large-context LLMs.",
        "",
    ];

    for (const category of catalog.categories) {
        const modules = catalog.modules.filter((mod) => mod.category === category.id);
        if (modules.length === 0) {
            continue;
        }
        lines.push(`## ${category.label} (${modules.length})`, "", category.description, "");
        for (const mod of modules) {
            const flags = [
                mod.clientBoundary ? "client" : null,
                mod.status !== "stable" ? mod.status : null,
            ].filter(Boolean);
            const flagSuffix = flags.length > 0 ? ` [${flags.join(", ")}]` : "";
            const summary = mod.description.replace(/\s+/g, " ").trim();
            lines.push(
                `- [${mod.docName}](./${mod.docName}.md) — \`${mod.importPath}\`${flagSuffix}: ${summary}`,
            );
        }
        lines.push("");
    }

    if (catalog.recipes.length > 0) {
        lines.push("## Recipes", "");
        for (const recipe of catalog.recipes) {
            lines.push(
                `- **${recipe.title}** (\`${recipe.id}\`, \`${recipe.importPath}\`): ${recipe.description}`,
            );
        }
        lines.push("");
    }

    return `${lines.join("\n").trim()}\n`;
}

/**
 * Render a single-file `llms-full.txt` combining the concise index, curated
 * SaaS recipes, theme token summary, and every module's Markdown reference.
 */
export function renderLlmsFullTxt(catalog, moduleMarkdownByFile) {
    const sections = [renderLlmsTxt(catalog).trim()];

    if (catalog.tokens?.modes?.light) {
        const tokenLines = [
            "## Design Tokens Summary",
            "",
            `Source: \`${catalog.tokens.source}\``,
            "",
            "### Semantic Colors (`@theme inline`)",
            "",
        ];
        for (const [name, value] of Object.entries(catalog.tokens.semanticColors ?? {})) {
            tokenLines.push(`- \`${name}\`: \`${value}\``);
        }
        sections.push(tokenLines.join("\n"));
    }

    if (catalog.recipes.length > 0) {
        const recipeLines = ["## Recipe Code Snippets", ""];
        for (const recipe of catalog.recipes) {
            recipeLines.push(
                `### ${recipe.title} (\`${recipe.id}\`)`,
                "",
                recipe.description,
                "",
                "```tsx",
                recipe.code,
                "```",
                "",
            );
        }
        sections.push(recipeLines.join("\n").trim());
    }

    const moduleDocs = ["## Module References", ""];
    for (const mod of catalog.modules) {
        const markdown = moduleMarkdownByFile.get(`${mod.docName}.md`);
        if (markdown) {
            moduleDocs.push(markdown.trim(), "", "---", "");
        }
    }
    sections.push(moduleDocs.join("\n").trim());

    return `${sections.join("\n\n")}\n`;
}
