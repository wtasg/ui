import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extractUsedTokens, loadThemeTokens } from "./tokens.js";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const ROOT_DIR = path.resolve(__dirname, "../..");
export const SRC_DIR = path.join(ROOT_DIR, "src/packages/ui/src");
export const META_PATH = path.join(SRC_DIR, "component-meta.json");

export const CATEGORIES = [
    "primitives",
    "components",
    "layouts",
    "features",
    "billing",
    "auth",
    "forms",
    "theming",
    "icons",
    "hooks",
    "utils",
];

export const COMPONENT_STATUSES = ["stable", "experimental", "deprecated"];

const DOC_NAMES = {
    "form.types": "ContactFormTypes",
    "form.validation": "ContactFormValidation",
};

function resolveModuleFile(fromFile, specifier) {
    const base = path.resolve(path.dirname(fromFile), specifier);
    const candidates = [
        base,
        `${base}.ts`,
        `${base}.tsx`,
        path.join(base, "index.ts"),
        path.join(base, "index.tsx"),
    ];

    for (const candidate of candidates) {
        if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
            return candidate;
        }
    }

    throw new Error(`Unable to resolve "${specifier}" from ${fromFile}`);
}

export function classifyExport(name, typeOnly) {
    if (typeOnly) {
        return "type";
    }
    if (/^use[A-Z]/.test(name)) {
        return "hook";
    }
    if (/^[A-Z]/.test(name)) {
        return "component";
    }
    return "utility";
}

function describeJSDoc(node) {
    const docs = ts.getJSDocCommentsAndTags(node);
    const parts = [];

    for (const doc of docs) {
        if (!ts.isJSDoc(doc)) {
            continue;
        }

        const comment = ts.getTextOfJSDocComment(doc.comment);
        if (comment?.trim()) {
            parts.push(comment.trim());
        }
    }

    return parts.join(" ").replace(/\s+/g, " ").trim();
}

function collectDeclarations(sourceFile) {
    const descriptions = new Map();

    const record = (name, node) => {
        const description = describeJSDoc(node);
        if (name && description) {
            descriptions.set(name, description);
        }
    };

    for (const statement of sourceFile.statements) {
        if (ts.isVariableStatement(statement)) {
            for (const declaration of statement.declarationList.declarations) {
                if (ts.isIdentifier(declaration.name)) {
                    record(declaration.name.text, statement);
                }
            }
            continue;
        }

        if (
            ts.isFunctionDeclaration(statement) ||
            ts.isClassDeclaration(statement) ||
            ts.isInterfaceDeclaration(statement) ||
            ts.isTypeAliasDeclaration(statement) ||
            ts.isEnumDeclaration(statement)
        ) {
            if (statement.name) {
                record(statement.name.text, statement);
            }
        }
    }

    return descriptions;
}

export function loadComponentMeta() {
    const meta = JSON.parse(fs.readFileSync(META_PATH, "utf-8"));

    if (!meta.status || typeof meta.status !== "object") {
        throw new Error("component-meta.json must define a status map");
    }

    for (const [key, status] of Object.entries(meta.status)) {
        if (!COMPONENT_STATUSES.includes(status)) {
            throw new Error(`Invalid status "${status}" for ${key}`);
        }
    }

    return meta;
}

function hasUseClientDirective(sourceFile) {
    for (const statement of sourceFile.statements) {
        if (ts.isExpressionStatement(statement) && ts.isStringLiteral(statement.expression)) {
            if (statement.expression.text === "use client") {
                return true;
            }
            continue;
        }
        break;
    }
    return false;
}

function collectUsedTokens(sourceText, themeTokens) {
    return extractUsedTokens(sourceText, themeTokens);
}

function detectPeerUsage(sourceFile) {
    let usesLucide = false;
    let usesZod = false;

    const markSpecifier = (specifier) => {
        if (specifier === "lucide-react") {
            usesLucide = true;
        } else if (specifier === "zod") {
            usesZod = true;
        }
    };

    const visit = (node) => {
        if (
            (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
            node.moduleSpecifier &&
            ts.isStringLiteral(node.moduleSpecifier)
        ) {
            markSpecifier(node.moduleSpecifier.text);
        } else if (
            ts.isCallExpression(node) &&
            node.expression.kind === ts.SyntaxKind.ImportKeyword &&
            node.arguments.length > 0 &&
            ts.isStringLiteral(node.arguments[0])
        ) {
            markSpecifier(node.arguments[0].text);
        }
        ts.forEachChild(node, visit);
    };

    visit(sourceFile);
    return { usesLucide, usesZod };
}

function loadPackageInfo() {
    const pkgPath = path.join(ROOT_DIR, "package.json");
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    return {
        name: pkg.name ?? "@wtasnorg/ui",
        version: pkg.version ?? "0.0.0",
        exports: pkg.exports ?? {},
        peerDependencies: pkg.peerDependencies ?? {},
        peerDependenciesMeta: pkg.peerDependenciesMeta ?? {},
    };
}

export function getPackageInfo() {
    return loadPackageInfo();
}

export function getModuleImportPaths(moduleRecord, packageExports = loadPackageInfo().exports) {
    const categoryImportPath = `@wtasnorg/ui/${moduleRecord.category}`;
    const exactSubpathKey = `./${moduleRecord.category}/${moduleRecord.key}`;
    const wildcardSubpathKey = `./${moduleRecord.category}/*`;
    const hasSubpathExport =
        Object.prototype.hasOwnProperty.call(packageExports, exactSubpathKey) ||
        Object.prototype.hasOwnProperty.call(packageExports, wildcardSubpathKey);
    const importPath = hasSubpathExport
        ? `@wtasnorg/ui/${moduleRecord.category}/${moduleRecord.key}`
        : categoryImportPath;
    return { importPath, categoryImportPath };
}

export function loadPublicModules() {
    const modules = new Map();

    for (const category of CATEGORIES) {
        const indexPath = path.join(SRC_DIR, category, "index.ts");
        const sourceFile = ts.createSourceFile(
            indexPath,
            fs.readFileSync(indexPath, "utf-8"),
            ts.ScriptTarget.Latest,
            true,
            ts.ScriptKind.TS,
        );

        for (const statement of sourceFile.statements) {
            if (
                !ts.isExportDeclaration(statement) ||
                !statement.exportClause ||
                !ts.isNamedExports(statement.exportClause) ||
                !statement.moduleSpecifier ||
                !ts.isStringLiteral(statement.moduleSpecifier)
            ) {
                continue;
            }

            const moduleFile = resolveModuleFile(indexPath, statement.moduleSpecifier.text);
            const moduleKey = path.basename(moduleFile).replace(/\.[^.]+$/, "");

            if (!modules.has(moduleKey)) {
                modules.set(moduleKey, {
                    key: moduleKey,
                    file: moduleFile,
                    relativeFile: path.relative(ROOT_DIR, moduleFile),
                    category,
                    exports: [],
                });
            }

            const record = modules.get(moduleKey);

            for (const element of statement.exportClause.elements) {
                const name = element.name.text;
                const typeOnly = statement.isTypeOnly || element.isTypeOnly;

                if (record.exports.some((entry) => entry.name === name)) {
                    continue;
                }

                record.exports.push({
                    name,
                    typeOnly,
                    kind: classifyExport(name, typeOnly),
                });
            }
        }
    }

    const themeTokens = loadThemeTokens();
    for (const record of modules.values()) {
        const sourceText = fs.readFileSync(record.file, "utf-8");
        const sourceFile = ts.createSourceFile(
            record.file,
            sourceText,
            ts.ScriptTarget.Latest,
            true,
            record.file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
        );
        const peerUsage = detectPeerUsage(sourceFile);
        record.descriptions = collectDeclarations(sourceFile);
        record.runtimeExports = record.exports.filter((entry) => !entry.typeOnly);
        record.typeExports = record.exports.filter((entry) => entry.typeOnly);
        record.clientBoundary = hasUseClientDirective(sourceFile);
        record.usedTokens = collectUsedTokens(sourceText, themeTokens);
        record.usesLucide = peerUsage.usesLucide;
        record.usesZod = peerUsage.usesZod;
    }

    return modules;
}

export function getDocName(moduleRecord) {
    return DOC_NAMES[moduleRecord.key] || moduleRecord.key;
}

export function getModuleStatus(moduleRecord, meta) {
    const status = meta.status?.[moduleRecord.key];
    if (!status) {
        throw new Error(
            `Missing component status metadata for "${moduleRecord.key}" in component-meta.json`,
        );
    }
    return status;
}

export function getExportDescription(moduleRecord, exportName, meta) {
    return moduleRecord.descriptions.get(exportName) || meta.descriptions?.[exportName] || null;
}

export function getModuleDescription(moduleRecord, meta) {
    const docName = getDocName(moduleRecord);
    const primary = moduleRecord.runtimeExports[0];

    return (
        meta.descriptions?.[moduleRecord.key] ||
        meta.descriptions?.[docName] ||
        (primary ? moduleRecord.descriptions.get(primary.name) : null) ||
        `${docName} is exported from the ${moduleRecord.category} category.`
    );
}

export function getModuleExample(moduleRecord, meta) {
    const docName = getDocName(moduleRecord);
    return meta.examples?.[moduleRecord.key] || meta.examples?.[docName] || null;
}
