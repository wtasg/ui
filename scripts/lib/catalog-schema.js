export const CATALOG_SCHEMA_VERSION = "1.1.0";

export function buildCatalogSchema() {
    return {
        $schema: "https://json-schema.org/draft/2020-12/schema",
        $id: "https://wtasg.github.io/ui/docs/catalog.schema.json",
        title: "@wtasnorg/ui Component Catalog",
        description:
            "Single-source-of-truth catalog describing public modules, props, imports, tokens, and recipes for @wtasnorg/ui.",
        type: "object",
        additionalProperties: false,
        required: [
            "version",
            "schemaVersion",
            "packageName",
            "packageVersion",
            "peerDependencies",
            "categories",
            "modules",
            "tokens",
            "recipes",
        ],
        properties: {
            version: { type: "integer", const: 1 },
            schemaVersion: { type: "string", pattern: "^\\d+\\.\\d+\\.\\d+$" },
            packageName: { type: "string", minLength: 1 },
            packageVersion: { type: "string", minLength: 1 },
            peerDependencies: {
                type: "array",
                items: { $ref: "#/$defs/peerDependency" },
            },
            categories: {
                type: "array",
                items: { $ref: "#/$defs/category" },
            },
            modules: {
                type: "array",
                items: { $ref: "#/$defs/module" },
            },
            tokens: { $ref: "#/$defs/tokens" },
            recipes: {
                type: "array",
                items: { $ref: "#/$defs/recipe" },
            },
        },
        $defs: {
            peerDependency: {
                type: "object",
                additionalProperties: false,
                required: ["name", "optional"],
                properties: {
                    name: { type: "string", minLength: 1 },
                    version: { type: ["string", "null"] },
                    optional: { type: "boolean" },
                },
            },
            category: {
                type: "object",
                additionalProperties: false,
                required: ["id", "label", "description"],
                properties: {
                    id: { type: "string", minLength: 1 },
                    label: { type: "string", minLength: 1 },
                    description: { type: "string", minLength: 1 },
                },
            },
            exportEntry: {
                type: "object",
                additionalProperties: false,
                required: ["name", "kind", "description"],
                properties: {
                    name: { type: "string", minLength: 1 },
                    kind: { enum: ["component", "hook", "utility", "type"] },
                    description: { type: ["string", "null"] },
                },
            },
            typeEntry: {
                type: "object",
                additionalProperties: false,
                required: ["name", "description"],
                properties: {
                    name: { type: "string", minLength: 1 },
                    description: { type: ["string", "null"] },
                },
            },
            propEntry: {
                type: "object",
                required: ["name", "type", "required", "description"],
                properties: {
                    name: { type: "string", minLength: 1 },
                    type: { type: "string", minLength: 1 },
                    required: { type: "boolean" },
                    description: { type: ["string", "null"] },
                },
            },
            componentProps: {
                type: "object",
                required: ["name", "props", "inheritsDomAttributes"],
                properties: {
                    name: { type: "string", minLength: 1 },
                    props: { type: "array", items: { $ref: "#/$defs/propEntry" } },
                    inheritsDomAttributes: { type: "boolean" },
                },
            },
            module: {
                type: "object",
                additionalProperties: false,
                required: [
                    "key",
                    "docName",
                    "category",
                    "status",
                    "description",
                    "example",
                    "importPath",
                    "categoryImportPath",
                    "clientBoundary",
                    "peerDependencies",
                    "subcomponents",
                    "tokens",
                    "a11y",
                    "keywords",
                    "docsUrl",
                    "apiUrl",
                    "storybookUrl",
                    "exports",
                    "types",
                    "props",
                    "storyTitle",
                    "storyId",
                    "storyFile",
                ],
                properties: {
                    key: { type: "string", minLength: 1 },
                    docName: { type: "string", minLength: 1 },
                    category: { type: "string", minLength: 1 },
                    status: { enum: ["stable", "experimental", "deprecated"] },
                    description: { type: "string", minLength: 1 },
                    example: { type: ["string", "null"] },
                    importPath: { type: "string", pattern: "^@wtasnorg/ui/" },
                    categoryImportPath: { type: "string", pattern: "^@wtasnorg/ui/" },
                    clientBoundary: { type: "boolean" },
                    peerDependencies: {
                        type: "array",
                        items: {
                            type: "object",
                            additionalProperties: false,
                            required: ["name", "optional"],
                            properties: {
                                name: { type: "string", minLength: 1 },
                                optional: { type: "boolean" },
                            },
                        },
                    },
                    subcomponents: { type: "array", items: { type: "string" } },
                    tokens: { type: "array", items: { type: "string", pattern: "^--" } },
                    a11y: { type: ["string", "null"] },
                    keywords: { type: "array", items: { type: "string" } },
                    docsUrl: { type: "string", pattern: "^docs/[^/\\\\]+\\.md$" },
                    apiUrl: { type: "string", pattern: "^api/v1/modules/[^/\\\\]+\\.json$" },
                    storybookUrl: { type: ["string", "null"] },
                    exports: { type: "array", items: { $ref: "#/$defs/exportEntry" } },
                    types: { type: "array", items: { $ref: "#/$defs/typeEntry" } },
                    props: { type: "array", items: { $ref: "#/$defs/componentProps" } },
                    storyTitle: { type: ["string", "null"] },
                    storyId: { type: ["string", "null"] },
                    storyFile: { type: ["string", "null"] },
                },
            },
            tokens: {
                type: "object",
                required: ["source", "modes", "semanticColors", "palette", "shadows", "animations"],
                properties: {
                    source: { type: "string" },
                    modes: { type: "object" },
                    semanticColors: { type: "object" },
                    palette: { type: "object" },
                    shadows: { type: "object" },
                    animations: { type: "object" },
                    presets: {
                        type: "array",
                        items: { $ref: "#/$defs/themePreset" },
                    },
                },
            },
            themePreset: {
                type: "object",
                additionalProperties: false,
                required: [
                    "name",
                    "primary",
                    "primaryHover",
                    "accent",
                    "background",
                    "foreground",
                    "surface",
                    "border",
                    "radiusPx",
                    "fontScale",
                ],
                properties: {
                    name: { type: "string", minLength: 1 },
                    primary: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    primaryHover: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    accent: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    background: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    foreground: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    surface: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    border: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" },
                    radiusPx: { type: "number", minimum: 0 },
                    fontScale: { type: "number", minimum: 50 },
                },
            },
            recipe: {
                type: "object",
                additionalProperties: false,
                required: ["id", "title", "description", "modules", "importPath", "code"],
                properties: {
                    id: { type: "string", pattern: "^[a-z0-9-]+$" },
                    title: { type: "string", minLength: 1 },
                    description: { type: "string", minLength: 1 },
                    modules: { type: "array", items: { type: "string" } },
                    importPath: { type: "string", pattern: "^@wtasnorg/ui/" },
                    code: { type: "string", minLength: 1 },
                },
            },
        },
    };
}

function isSafeRelativePath(value) {
    if (typeof value !== "string" || value.length === 0) {
        return false;
    }
    if (value.includes("..") || value.includes("\\")) {
        return false;
    }
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(value) || value.startsWith("/")) {
        return false;
    }
    return true;
}

/**
 * Lightweight, dependency-free validator enforcing the core structural and
 * path-safety invariants of `docs/catalog.json`.
 */
export function validateCatalog(catalog) {
    const errors = [];

    if (!catalog || typeof catalog !== "object") {
        return ["catalog must be an object"];
    }
    if (catalog.version !== 1) {
        errors.push(`version must be 1 (got ${String(catalog.version)})`);
    }
    if (!/^\d+\.\d+\.\d+$/.test(String(catalog.schemaVersion ?? ""))) {
        errors.push(`schemaVersion must be semver (got ${String(catalog.schemaVersion)})`);
    }
    if (!Array.isArray(catalog.categories) || catalog.categories.length === 0) {
        errors.push("categories must be a non-empty array");
    }
    if (!Array.isArray(catalog.modules) || catalog.modules.length === 0) {
        errors.push("modules must be a non-empty array");
    }
    if (!catalog.tokens || typeof catalog.tokens !== "object") {
        errors.push("tokens must be an object");
    }
    if (!Array.isArray(catalog.recipes)) {
        errors.push("recipes must be an array");
    }

    const moduleKeys = new Set();
    const docNames = new Set();
    const categoryIds = new Set((catalog.categories ?? []).map((cat) => cat.id));

    for (const mod of catalog.modules ?? []) {
        if (moduleKeys.has(mod.key)) {
            errors.push(`duplicate module key: ${mod.key}`);
        }
        moduleKeys.add(mod.key);
        docNames.add(mod.docName);

        if (!categoryIds.has(mod.category)) {
            errors.push(`${mod.docName}: unknown category "${mod.category}"`);
        }
        if (typeof mod.importPath !== "string" || !mod.importPath.startsWith("@wtasnorg/ui/")) {
            errors.push(`${mod.docName}: invalid importPath "${String(mod.importPath)}"`);
        }
        if (typeof mod.clientBoundary !== "boolean") {
            errors.push(`${mod.docName}: clientBoundary must be boolean`);
        }
        if (!Array.isArray(mod.peerDependencies)) {
            errors.push(`${mod.docName}: peerDependencies must be an array`);
        } else {
            for (const dep of mod.peerDependencies) {
                if (
                    !dep ||
                    typeof dep !== "object" ||
                    typeof dep.name !== "string" ||
                    dep.name.length === 0 ||
                    typeof dep.optional !== "boolean"
                ) {
                    errors.push(`${mod.docName}: invalid peerDependency entry`);
                }
            }
        }
        if (!Array.isArray(mod.subcomponents)) {
            errors.push(`${mod.docName}: subcomponents must be an array`);
        }
        if (!Array.isArray(mod.tokens)) {
            errors.push(`${mod.docName}: tokens must be an array`);
        }
        if (!Array.isArray(mod.keywords)) {
            errors.push(`${mod.docName}: keywords must be an array`);
        }
        if (!isSafeRelativePath(mod.docsUrl)) {
            errors.push(`${mod.docName}: unsafe docsUrl "${String(mod.docsUrl)}"`);
        }
        if (!isSafeRelativePath(mod.apiUrl)) {
            errors.push(`${mod.docName}: unsafe apiUrl "${String(mod.apiUrl)}"`);
        }
        if (mod.storybookUrl !== null && !isSafeRelativePath(mod.storybookUrl)) {
            errors.push(`${mod.docName}: unsafe storybookUrl "${String(mod.storybookUrl)}"`);
        }
    }

    const ALLOWED_PRESET_KEYS = new Set([
        "name",
        "primary",
        "primaryHover",
        "accent",
        "background",
        "foreground",
        "surface",
        "border",
        "radiusPx",
        "fontScale",
    ]);
    const presetNames = new Set();
    for (const preset of catalog.tokens?.presets ?? []) {
        if (
            !preset ||
            typeof preset !== "object" ||
            typeof preset.name !== "string" ||
            !preset.name
        ) {
            errors.push("tokens.presets entry must have a non-empty string name");
            continue;
        }
        for (const key of Object.keys(preset)) {
            if (!ALLOWED_PRESET_KEYS.has(key)) {
                errors.push(`preset "${preset.name}": unexpected property "${key}"`);
            }
        }
        const normalizedName = preset.name.toLowerCase();
        if (presetNames.has(normalizedName)) {
            errors.push(`duplicate theme preset name: ${preset.name}`);
        }
        presetNames.add(normalizedName);
        for (const colorKey of [
            "primary",
            "primaryHover",
            "accent",
            "background",
            "foreground",
            "surface",
            "border",
        ]) {
            if (!/^#[0-9a-fA-F]{6}$/.test(String(preset[colorKey] ?? ""))) {
                errors.push(`preset "${preset.name}": invalid hex color for ${colorKey}`);
            }
        }
        if (typeof preset.radiusPx !== "number" || preset.radiusPx < 0) {
            errors.push(`preset "${preset.name}": radiusPx must be a non-negative number`);
        }
        if (typeof preset.fontScale !== "number" || preset.fontScale < 50) {
            errors.push(`preset "${preset.name}": fontScale must be a number >= 50`);
        }
    }

    const exportsByPath = new Map();
    const addExport = (importPath, name) => {
        if (!exportsByPath.has(importPath)) {
            exportsByPath.set(importPath, new Set());
        }
        exportsByPath.get(importPath).add(name);
    };
    for (const mod of catalog.modules ?? []) {
        for (const entry of mod.exports ?? []) {
            addExport("@wtasnorg/ui", entry.name);
            if (mod.categoryImportPath) {
                addExport(mod.categoryImportPath, entry.name);
            }
            if (mod.importPath) {
                addExport(mod.importPath, entry.name);
            }
        }
    }

    for (const recipe of catalog.recipes ?? []) {
        if (!recipe.id || !/^[a-z0-9-]+$/.test(recipe.id)) {
            errors.push(`recipe has invalid id "${String(recipe.id)}"`);
        }
        if (typeof recipe.code !== "string" || recipe.code.trim().length === 0) {
            errors.push(`recipe "${recipe.id}" has empty code`);
        } else {
            const importMatches = recipe.code.matchAll(
                /import\s*\{([^}]+)\}\s*from\s*["'](@wtasnorg\/ui[^"']*)["']/g,
            );
            for (const match of importMatches) {
                const specifier = match[2];
                const allowedExports = exportsByPath.get(specifier);
                if (!allowedExports) {
                    errors.push(`recipe "${recipe.id}" imports from unknown path "${specifier}"`);
                    continue;
                }
                for (const rawName of match[1].split(",")) {
                    const symbol = rawName
                        .replace(/\btype\s+/, "")
                        .split(/\s+as\s+/)[0]
                        .trim();
                    if (symbol && !allowedExports.has(symbol)) {
                        errors.push(
                            `recipe "${recipe.id}" imports unknown symbol "${symbol}" from "${specifier}"`,
                        );
                    }
                }
            }
        }
        for (const ref of recipe.modules ?? []) {
            if (!moduleKeys.has(ref) && !docNames.has(ref)) {
                errors.push(`recipe "${recipe.id}" references unknown module "${ref}"`);
            }
        }
    }

    return errors;
}
