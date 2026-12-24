function toJson(value) {
    return `${JSON.stringify(value, null, 2)}\n`;
}

function summarizeModule(mod) {
    return {
        key: mod.key,
        docName: mod.docName,
        category: mod.category,
        status: mod.status,
        importPath: mod.importPath,
        clientBoundary: mod.clientBoundary,
        description: mod.description,
        apiUrl: mod.apiUrl,
        docsUrl: mod.docsUrl,
        storybookUrl: mod.storybookUrl,
    };
}

function buildOpenApiSpec(catalog) {
    const serverUrl = "https://wtasg.github.io/ui";
    return {
        openapi: "3.1.0",
        info: {
            title: `${catalog.packageName} Docs API`,
            version: catalog.packageVersion,
            description:
                "Versioned, static-first JSON API describing @wtasnorg/ui components, hooks, utilities, tokens, and recipes.",
        },
        servers: [{ url: serverUrl, description: "GitHub Pages static deployment" }],
        paths: {
            "/api/v1/index.json": {
                get: {
                    summary: "Library stats, categories, and lightweight module directory",
                    responses: {
                        200: {
                            description: "Docs API index payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/categories/{id}.json": {
                get: {
                    summary: "Category metadata and modules in that category",
                    parameters: [
                        {
                            name: "id",
                            in: "path",
                            required: true,
                            schema: { type: "string" },
                        },
                    ],
                    responses: {
                        200: {
                            description: "Category payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/modules/{docName}.json": {
                get: {
                    summary: "Full module metadata, props, types, exports, example, and markdown",
                    parameters: [
                        {
                            name: "docName",
                            in: "path",
                            required: true,
                            schema: { type: "string" },
                        },
                    ],
                    responses: {
                        200: {
                            description: "Module documentation payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/tokens.json": {
                get: {
                    summary: "Design tokens extracted from globals.css",
                    responses: {
                        200: {
                            description: "Theme tokens payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/recipes.json": {
                get: {
                    summary: "Curated multi-component SaaS recipes",
                    responses: {
                        200: {
                            description: "Recipes payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/search-index.json": {
                get: {
                    summary: "Compact pre-tokenized search index for clients and agents",
                    responses: {
                        200: {
                            description: "Search index payload",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/openapi.json": {
                get: {
                    summary: "OpenAPI 3.1 specification for this Docs API",
                    responses: {
                        200: {
                            description: "OpenAPI document",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
            "/api/v1/search": {
                get: {
                    summary: "Dynamic search endpoint (available via scripts/serve-docs-api.js)",
                    parameters: [
                        { name: "q", in: "query", required: false, schema: { type: "string" } },
                        {
                            name: "category",
                            in: "query",
                            required: false,
                            schema: { type: "string" },
                        },
                        {
                            name: "status",
                            in: "query",
                            required: false,
                            schema: { enum: ["stable", "experimental", "deprecated"] },
                        },
                        {
                            name: "limit",
                            in: "query",
                            required: false,
                            schema: { type: "integer", minimum: 1, maximum: 200 },
                        },
                    ],
                    responses: {
                        200: {
                            description: "Ranked search results",
                            content: { "application/json": { schema: { type: "object" } } },
                        },
                    },
                },
            },
        },
    };
}

/**
 * Deterministic ranked search over `search-index.json` entries.
 * Shared by `scripts/serve-docs-api.js`, CLI tooling, and future MCP/Showcase search.
 */
export function searchDocsIndex(entries, { q = "", category = "", status = "", limit = 25 } = {}) {
    const normalizedQuery = String(q).trim().toLowerCase();
    const normalizedCategory = String(category).trim().toLowerCase();
    const normalizedStatus = String(status).trim().toLowerCase();
    const maxResults = Math.max(1, Math.min(200, Number(limit) || 25));

    const scored = [];
    for (const entry of entries) {
        if (normalizedCategory && entry.category.toLowerCase() !== normalizedCategory) {
            continue;
        }
        if (normalizedStatus && entry.status.toLowerCase() !== normalizedStatus) {
            continue;
        }

        let score = 0;
        if (normalizedQuery) {
            const nameLower = entry.docName.toLowerCase();
            const summaryLower = entry.summary.toLowerCase();
            const keywords = entry.keywords ?? [];

            if (nameLower === normalizedQuery) {
                score = 100;
            } else if (nameLower.startsWith(normalizedQuery)) {
                score = 70;
            } else if (nameLower.includes(normalizedQuery)) {
                score = 50;
            } else if (keywords.some((kw) => kw === normalizedQuery)) {
                score = 40;
            } else if (keywords.some((kw) => kw.includes(normalizedQuery))) {
                score = 25;
            } else if (summaryLower.includes(normalizedQuery)) {
                score = 10;
            } else {
                continue;
            }
        }

        scored.push({ entry, score });
    }

    scored.sort(
        (left, right) =>
            right.score - left.score || left.entry.docName.localeCompare(right.entry.docName),
    );

    return scored.slice(0, maxResults).map((item) => item.entry);
}

/**
 * Build all static Docs API files keyed relative to `docs/` (e.g. `api/v1/index.json`).
 */
export function buildDocsApiFiles(catalog, moduleMarkdownByFile = new Map()) {
    const files = new Map();

    const categorySummaries = catalog.categories.map((category) => {
        const modules = catalog.modules.filter((mod) => mod.category === category.id);
        return {
            ...category,
            moduleCount: modules.length,
            apiUrl: `api/v1/categories/${category.id}.json`,
        };
    });

    const stats = {
        categories: catalog.categories.length,
        modules: catalog.modules.length,
        components: catalog.modules.filter((mod) =>
            mod.exports.some((entry) => entry.kind === "component"),
        ).length,
        hooks: catalog.modules.filter((mod) => mod.exports.some((entry) => entry.kind === "hook"))
            .length,
        utilities: catalog.modules.filter((mod) =>
            mod.exports.some((entry) => entry.kind === "utility"),
        ).length,
        recipes: catalog.recipes.length,
    };

    files.set(
        "api/v1/index.json",
        toJson({
            apiVersion: "v1",
            packageName: catalog.packageName,
            packageVersion: catalog.packageVersion,
            schemaVersion: catalog.schemaVersion,
            stats,
            endpoints: {
                tokens: "api/v1/tokens.json",
                recipes: "api/v1/recipes.json",
                searchIndex: "api/v1/search-index.json",
                openapi: "api/v1/openapi.json",
            },
            categories: categorySummaries,
            modules: catalog.modules.map(summarizeModule),
        }),
    );

    for (const category of catalog.categories) {
        const modules = catalog.modules
            .filter((mod) => mod.category === category.id)
            .map(summarizeModule);
        files.set(
            `api/v1/categories/${category.id}.json`,
            toJson({
                apiVersion: "v1",
                ...category,
                moduleCount: modules.length,
                modules,
            }),
        );
    }

    for (const mod of catalog.modules) {
        files.set(
            `api/v1/modules/${mod.docName}.json`,
            toJson({
                apiVersion: "v1",
                packageName: catalog.packageName,
                packageVersion: catalog.packageVersion,
                ...mod,
                markdown: moduleMarkdownByFile.get(`${mod.docName}.md`) ?? null,
            }),
        );
    }

    files.set(
        "api/v1/tokens.json",
        toJson({
            apiVersion: "v1",
            packageVersion: catalog.packageVersion,
            ...catalog.tokens,
        }),
    );

    files.set(
        "api/v1/recipes.json",
        toJson({
            apiVersion: "v1",
            packageVersion: catalog.packageVersion,
            count: catalog.recipes.length,
            recipes: catalog.recipes,
        }),
    );

    const searchEntries = catalog.modules.map((mod) => ({
        docName: mod.docName,
        category: mod.category,
        status: mod.status,
        importPath: mod.importPath,
        clientBoundary: mod.clientBoundary,
        keywords: mod.keywords,
        summary: mod.description.replace(/\s+/g, " ").trim(),
        apiUrl: mod.apiUrl,
        docsUrl: mod.docsUrl,
        storybookUrl: mod.storybookUrl,
    }));

    files.set(
        "api/v1/search-index.json",
        toJson({
            apiVersion: "v1",
            packageVersion: catalog.packageVersion,
            count: searchEntries.length,
            entries: searchEntries,
        }),
    );

    files.set("api/v1/openapi.json", toJson(buildOpenApiSpec(catalog)));

    return files;
}
