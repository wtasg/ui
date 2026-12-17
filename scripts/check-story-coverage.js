import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import {
    COMPONENT_STATUSES,
    SRC_DIR,
    loadComponentMeta,
    loadPublicModules,
} from "./lib/public-api.js";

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

function getMetaImportBindings(sourceFile) {
    const bindings = new Set();

    for (const statement of sourceFile.statements) {
        if (
            !ts.isImportDeclaration(statement) ||
            !ts.isStringLiteral(statement.moduleSpecifier) ||
            !statement.importClause?.name
        ) {
            continue;
        }

        if (statement.moduleSpecifier.text.endsWith("component-meta.json")) {
            bindings.add(statement.importClause.name.text);
        }
    }

    return bindings;
}

function inspectStoryMeta(sourceFile) {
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
            const parametersProperty = getProperty(metaObject, "parameters");
            const title =
                titleProperty && ts.isStringLiteral(titleProperty.initializer)
                    ? titleProperty.initializer.text
                    : null;
            const parameters = parametersProperty
                ? unwrapExpression(parametersProperty.initializer)
                : null;
            const statusProperty = getProperty(parameters, "status");

            return {
                title,
                statusProperty,
            };
        }
    }

    return { title: null, statusProperty: null };
}

function getMetaStatusKey(node, metaBindings) {
    if (ts.isPropertyAccessExpression(node)) {
        const statusAccess = node.expression;
        if (
            ts.isPropertyAccessExpression(statusAccess) &&
            statusAccess.name.text === "status" &&
            ts.isIdentifier(statusAccess.expression) &&
            metaBindings.has(statusAccess.expression.text)
        ) {
            return node.name.text;
        }
    }

    if (ts.isElementAccessExpression(node)) {
        const statusAccess = node.expression;
        const key = node.argumentExpression;
        if (
            ts.isPropertyAccessExpression(statusAccess) &&
            statusAccess.name.text === "status" &&
            ts.isIdentifier(statusAccess.expression) &&
            metaBindings.has(statusAccess.expression.text) &&
            key &&
            ts.isStringLiteralLike(key)
        ) {
            return key.text;
        }
    }

    return null;
}

function validateStoryStatus(statusProperty, metaBindings, meta) {
    if (!statusProperty) {
        return { valid: false, reason: "missing parameters.status" };
    }

    const value = unwrapExpression(statusProperty.initializer);

    if (ts.isStringLiteralLike(value)) {
        if (COMPONENT_STATUSES.includes(value.text)) {
            return { valid: true };
        }
        return {
            valid: false,
            reason: `invalid status "${value.text}" (expected ${COMPONENT_STATUSES.join(", ")})`,
        };
    }

    const metaKey = getMetaStatusKey(value, metaBindings);
    if (!metaKey) {
        return {
            valid: false,
            reason: `parameters.status must be a ${COMPONENT_STATUSES.join(
                "/",
            )} literal or a componentMeta.status.<Module> reference`,
        };
    }

    const status = meta.status?.[metaKey];
    if (!status) {
        return {
            valid: false,
            reason: `componentMeta.status.${metaKey} is not defined`,
        };
    }
    if (!COMPONENT_STATUSES.includes(status)) {
        return {
            valid: false,
            reason: `componentMeta.status.${metaKey} has invalid value "${status}"`,
        };
    }

    return { valid: true };
}

function collectImports(sourceFile) {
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

function formatMissing(label, entries) {
    if (entries.length === 0) {
        return [];
    }
    return [`${label}: ${entries.map((entry) => entry.name).join(", ")}`];
}

function main() {
    const meta = loadComponentMeta();
    const modules = loadPublicModules();
    const storyFiles = findFiles(SRC_DIR, (file) => file.endsWith(".stories.tsx"));

    const covered = new Set();
    const storyIssues = [];

    for (const storyFile of storyFiles) {
        const sourceFile = ts.createSourceFile(
            storyFile,
            fs.readFileSync(storyFile, "utf-8"),
            ts.ScriptTarget.Latest,
            true,
            ts.ScriptKind.TSX,
        );

        for (const name of collectImports(sourceFile)) {
            covered.add(name);
        }

        const storyMeta = inspectStoryMeta(sourceFile);
        const statusCheck = validateStoryStatus(
            storyMeta.statusProperty,
            getMetaImportBindings(sourceFile),
            meta,
        );
        if (!statusCheck.valid) {
            storyIssues.push(`${path.relative(SRC_DIR, storyFile)} (${statusCheck.reason})`);
        }
    }

    const allExports = [...modules.values()].flatMap((moduleRecord) =>
        moduleRecord.exports.map((entry) => ({
            ...entry,
            module: moduleRecord.key,
            status: meta.status[moduleRecord.key],
        })),
    );

    const byKind = (kind) => allExports.filter((entry) => entry.kind === kind);
    const missing = (kind) => byKind(kind).filter((entry) => !covered.has(entry.name));

    const components = byKind("component");
    const hooks = byKind("hook");
    const utilities = byKind("utility");
    const types = byKind("type");

    const missingComponents = missing("component");
    const missingHooks = missing("hook");
    const missingUtilities = missing("utility");
    const missingTypes = missing("type");

    console.log("Story coverage report");
    console.log(
        `  Components: ${
            components.length - missingComponents.length
        }/${components.length} covered`,
    );
    console.log(
        `  Hooks: ${hooks.length - missingHooks.length}/${hooks.length} covered`,
    );
    console.log(
        `  Utilities: ${
            utilities.length - missingUtilities.length
        }/${utilities.length} covered`,
    );
    console.log(
        `  Types: ${types.length - missingTypes.length}/${types.length} covered (informational)`,
    );
    console.log(
        `  Status metadata: ${storyFiles.length - storyIssues.length}/${
            storyFiles.length
        } story files`,
    );

    const problems = [
        ...formatMissing("Missing component stories", missingComponents),
        ...formatMissing("Missing hook stories", missingHooks),
        ...formatMissing("Missing utility stories", missingUtilities),
    ];

    if (storyIssues.length > 0) {
        problems.push(
            `Invalid story status metadata: ${storyIssues.join(", ")}`,
        );
    }

    if (missingTypes.length > 0) {
        console.log(
            `  Types documented in generated Markdown only: ${missingTypes
                .map((entry) => entry.name)
                .join(", ")}`,
        );
    }

    if (problems.length > 0) {
        console.error("\nStory coverage check failed:");
        for (const problem of problems) {
            console.error(`- ${problem}`);
        }
        process.exitCode = 1;
        return;
    }

    console.log("\nAll public components, hooks, and utilities are covered by stories.");
}

main();
