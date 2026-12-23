import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import {
    CATEGORIES,
    SRC_DIR,
    getDocName,
    getExportDescription,
    getModuleDescription,
    getModuleExample,
    getModuleImportPaths,
    getModuleStatus,
    getPackageInfo,
} from "./public-api.js";
import { CATALOG_SCHEMA_VERSION } from "./catalog-schema.js";
import { RECIPES } from "./recipes.js";
import { loadThemeTokens } from "./tokens.js";

export const CATEGORY_INFO = [
    {
        id: "primitives",
        label: "Primitives",
        description:
            "Typography, layout, buttons, cards, inputs, badges, avatars, and dividers built with Tailwind CSS and class-variance-authority.",
    },
    {
        id: "components",
        label: "Components",
        description:
            "Accessible Radix UI wrappers for dialogs, menus, tabs, accordions, toast notifications, and tooltips.",
    },
    {
        id: "layouts",
        label: "Layouts",
        description:
            "Page sections and chrome for heroes, feature grids, testimonials, blogs, CTAs, navigation, and responsive previews.",
    },
    {
        id: "features",
        label: "Features",
        description:
            "Composed offering comparison, product, beverage hero, contact, chip, and horizontal scroller patterns built from the core primitives.",
    },
    {
        id: "billing",
        label: "Billing and subscriptions",
        description:
            "Subscription pricing, subscription status, usage metering, invoices, payment methods, checkout summaries, and Stripe action/status handling.",
    },
    {
        id: "auth",
        label: "Auth and account",
        description:
            "Authentication forms, OTP verification, OAuth/passkey actions, API keys management, team member administration, and onboarding checklists.",
    },
    {
        id: "forms",
        label: "Forms and validation",
        description:
            "Composable accessible form primitives, submission controls, the contact form composition, and validation helpers.",
    },
    {
        id: "theming",
        label: "Theming",
        description:
            "Theme providers, semantic color tokens, dark mode, high-contrast support, and text direction.",
    },
    {
        id: "icons",
        label: "Icons",
        description: "Accessible icon wrapper built on the Lucide icon set.",
    },
    {
        id: "hooks",
        label: "Hooks",
        description: "Reusable React hooks for disclosure state and responsive media queries.",
    },
    {
        id: "utils",
        label: "Utilities",
        description:
            "Framework-agnostic helpers such as Tailwind-aware class name merging and form validation.",
    },
];

function findFiles(directory, predicate) {
    const results = [];
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const fullPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            results.push(...findFiles(fullPath, predicate));
        } else if (predicate(fullPath)) {
            results.push(fullPath);
        }
    }
    return results;
}

function unwrapExpression(node) {
    let current = node;
    while (
        current &&
        (ts.isSatisfiesExpression(current) ||
            ts.isAsExpression(current) ||
            ts.isParenthesizedExpression(current))
    ) {
        current = current.expression;
    }
    return current;
}

function getProperty(objectLiteral, name) {
    if (!objectLiteral || !ts.isObjectLiteralExpression(objectLiteral)) {
        return null;
    }
    return (
        objectLiteral.properties.find(
            (property) =>
                ts.isPropertyAssignment(property) &&
                ts.isIdentifier(property.name) &&
                property.name.text === name,
        ) ?? null
    );
}

function getStoryMetaTitle(sourceFile) {
    for (const statement of sourceFile.statements) {
        if (!ts.isVariableStatement(statement)) {
            continue;
        }
        for (const declaration of statement.declarationList.declarations) {
            if (
                !ts.isIdentifier(declaration.name) ||
                declaration.name.text !== "meta" ||
                !declaration.initializer
            ) {
                continue;
            }

            const metaObject = unwrapExpression(declaration.initializer);
            const titleProperty = getProperty(metaObject, "title");
            if (titleProperty && ts.isStringLiteralLike(titleProperty.initializer)) {
                return titleProperty.initializer.text;
            }
        }
    }
    return null;
}

function collectUiImports(sourceFile) {
    const imported = new Set();

    for (const statement of sourceFile.statements) {
        if (
            !ts.isImportDeclaration(statement) ||
            !ts.isStringLiteral(statement.moduleSpecifier) ||
            !statement.importClause
        ) {
            continue;
        }

        const specifier = statement.moduleSpecifier.text;
        if (specifier !== "@repo/ui" && !specifier.startsWith("@repo/ui/")) {
            continue;
        }

        const bindings = statement.importClause.namedBindings;
        if (!bindings || !ts.isNamedImports(bindings)) {
            continue;
        }

        for (const element of bindings.elements) {
            imported.add((element.propertyName ?? element.name).text);
        }
    }

    return imported;
}

export function slugifyStoryTitle(title) {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export function loadStoryPages() {
    const storyFiles = findFiles(SRC_DIR, (file) => file.endsWith(".stories.tsx")).sort();
    const stories = [];

    for (const file of storyFiles) {
        const sourceFile = ts.createSourceFile(
            file,
            fs.readFileSync(file, "utf-8"),
            ts.ScriptTarget.Latest,
            true,
            ts.ScriptKind.TSX,
        );
        const title = getStoryMetaTitle(sourceFile);
        if (!title) {
            continue;
        }

        stories.push({
            file,
            relativeFile: path.relative(SRC_DIR, file),
            title,
            storyId: `${slugifyStoryTitle(title)}--docs`,
            imports: collectUiImports(sourceFile),
        });
    }

    return stories;
}

function pickStoryForModule(moduleRecord, stories) {
    const exportNames = new Set(moduleRecord.exports.map((entry) => entry.name));
    const docName = getDocName(moduleRecord);
    const moduleKey = moduleRecord.key;

    const scored = stories
        .map((story) => {
            const matchingImports = [...story.imports].filter((name) => exportNames.has(name));
            if (matchingImports.length === 0) {
                return null;
            }

            let score = matchingImports.length * 10;
            const baseName = path.basename(story.file, ".stories.tsx");
            if (baseName === moduleKey || baseName === docName) {
                score += 1000;
            }

            const titleName = story.title.split("/").pop() ?? "";
            const normalizedTitleName = slugifyStoryTitle(titleName);
            if (
                normalizedTitleName === slugifyStoryTitle(moduleKey) ||
                normalizedTitleName === slugifyStoryTitle(docName)
            ) {
                score += 500;
            }

            return { story, score };
        })
        .filter(Boolean)
        .sort(
            (left, right) =>
                right.score - left.score ||
                left.story.relativeFile.localeCompare(right.story.relativeFile),
        );

    return scored[0]?.story ?? null;
}

function buildModuleKeywords(moduleRecord, docName, meta) {
    const keywords = new Set([moduleRecord.category]);
    const splitWords = (value) =>
        value
            .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
            .split(/[^a-zA-Z0-9]+/)
            .map((part) => part.trim().toLowerCase())
            .filter((part) => part.length > 1);

    for (const word of splitWords(moduleRecord.key)) {
        keywords.add(word);
    }
    for (const word of splitWords(docName)) {
        keywords.add(word);
    }
    const metaKeywords = meta.keywords?.[moduleRecord.key] ?? meta.keywords?.[docName];
    if (Array.isArray(metaKeywords)) {
        for (const word of metaKeywords) {
            if (typeof word === "string" && word.trim()) {
                keywords.add(word.trim().toLowerCase());
            }
        }
    }
    return [...keywords].sort();
}

function buildModulePeerDeps(moduleRecord, pkgInfo) {
    const deps = [];
    const optionalSet = new Set(
        Object.entries(pkgInfo.peerDependenciesMeta)
            .filter(([, entry]) => Boolean(entry?.optional))
            .map(([name]) => name),
    );
    const pushIfDeclared = (name) => {
        if (Object.prototype.hasOwnProperty.call(pkgInfo.peerDependencies, name)) {
            deps.push({ name, optional: optionalSet.has(name) });
        }
    };

    pushIfDeclared("react");
    pushIfDeclared("react-dom");
    pushIfDeclared("tailwindcss");
    if (moduleRecord.usesLucide) {
        pushIfDeclared("lucide-react");
    }
    if (moduleRecord.usesZod) {
        pushIfDeclared("zod");
    }

    return deps;
}

export function buildCatalog(modules, meta, propsByModule, stories = loadStoryPages()) {
    const pkgInfo = getPackageInfo();
    const categoryOrder = new Map(CATEGORIES.map((category, index) => [category, index]));
    const catalogModules = [];

    for (const moduleRecord of modules.values()) {
        const docName = getDocName(moduleRecord);
        const story = pickStoryForModule(moduleRecord, stories);
        const { importPath, categoryImportPath } = getModuleImportPaths(
            moduleRecord,
            pkgInfo.exports,
        );
        const primaryComponent =
            moduleRecord.runtimeExports.find(
                (entry) => entry.kind === "component" && entry.name === docName,
            ) ?? moduleRecord.runtimeExports.find((entry) => entry.kind === "component");
        const subcomponents = primaryComponent
            ? moduleRecord.runtimeExports
                  .filter(
                      (entry) => entry.kind === "component" && entry.name !== primaryComponent.name,
                  )
                  .map((entry) => entry.name)
            : [];

        catalogModules.push({
            key: moduleRecord.key,
            docName,
            category: moduleRecord.category,
            status: getModuleStatus(moduleRecord, meta),
            description: getModuleDescription(moduleRecord, meta),
            example: getModuleExample(moduleRecord, meta),
            importPath,
            categoryImportPath,
            clientBoundary: Boolean(moduleRecord.clientBoundary),
            peerDependencies: buildModulePeerDeps(moduleRecord, pkgInfo),
            subcomponents,
            tokens: moduleRecord.usedTokens ?? [],
            a11y: meta.a11y?.[moduleRecord.key] ?? meta.a11y?.[docName] ?? null,
            keywords: buildModuleKeywords(moduleRecord, docName, meta),
            docsUrl: `docs/${docName}.md`,
            apiUrl: `api/v1/modules/${docName}.json`,
            storybookUrl: story ? `storybook/?path=/docs/${story.storyId}` : null,
            exports: moduleRecord.runtimeExports.map((entry) => ({
                name: entry.name,
                kind: entry.kind,
                description: getExportDescription(moduleRecord, entry.name, meta),
            })),
            types: moduleRecord.typeExports.map((entry) => ({
                name: entry.name,
                description: getExportDescription(moduleRecord, entry.name, meta),
            })),
            props: propsByModule.get(moduleRecord.key) ?? [],
            storyTitle: story?.title ?? null,
            storyId: story?.storyId ?? null,
            storyFile: story?.relativeFile ?? null,
        });
    }

    catalogModules.sort(
        (left, right) =>
            (categoryOrder.get(left.category) ?? 0) - (categoryOrder.get(right.category) ?? 0) ||
            left.docName.localeCompare(right.docName),
    );

    const peerDependencies = Object.entries(pkgInfo.peerDependencies)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, version]) => ({
            name,
            version,
            optional: Boolean(pkgInfo.peerDependenciesMeta[name]?.optional),
        }));

    return {
        version: 1,
        schemaVersion: CATALOG_SCHEMA_VERSION,
        packageName: pkgInfo.name,
        packageVersion: pkgInfo.version,
        peerDependencies,
        categories: CATEGORY_INFO,
        modules: catalogModules,
        tokens: loadThemeTokens(),
        recipes: RECIPES,
    };
}
