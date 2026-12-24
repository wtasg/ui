#!/usr/bin/env node
import fs from "node:fs";
import ts from "typescript";

const LEGACY_VARIANT_MAP = {
    default: "primary",
    destructive: "danger",
    outline: "tertiary",
    minimal: "secondary",
    gradient: "primary",
    elevated: "primary",
    glass: "secondary",
};

const LEGACY_RADIUS_MAP = {
    default: "rectangle",
    px4: "rectangle",
    percent4: "squircle",
    full: "round",
};

const PRIORITIES = new Set([
    "primary",
    "secondary",
    "tertiary",
    "ghost",
    "danger",
    "success",
    "warning",
    "link",
]);

const BUTTON_TAGS = new Set(["Button", "ButtonLink", "IconButton"]);

function getAttributeName(attribute, sourceFile) {
    if (ts.isJsxAttribute(attribute) && ts.isIdentifier(attribute.name)) {
        return attribute.name.text;
    }
    if (ts.isJsxAttribute(attribute)) {
        return attribute.name.getText(sourceFile);
    }
    return null;
}

function getStringValue(attribute) {
    if (!attribute.initializer) {
        return null;
    }
    if (ts.isStringLiteral(attribute.initializer)) {
        return attribute.initializer.text;
    }
    if (
        ts.isJsxExpression(attribute.initializer) &&
        attribute.initializer.expression &&
        ts.isStringLiteral(attribute.initializer.expression)
    ) {
        return attribute.initializer.expression.text;
    }
    return null;
}

function createAttribute(factory, name, originalInitializer, value) {
    const initializer = ts.isJsxExpression(originalInitializer)
        ? factory.createJsxExpression(undefined, factory.createStringLiteral(value))
        : factory.createStringLiteral(value);
    return factory.createJsxAttribute(factory.createIdentifier(name), initializer);
}

function transformTagName(tagName) {
    if (ts.isIdentifier(tagName)) {
        return BUTTON_TAGS.has(tagName.text);
    }
    if (ts.isPropertyAccessExpression(tagName)) {
        return BUTTON_TAGS.has(tagName.name.text);
    }
    return false;
}

function transformAttributes(attributes, factory, sourceFile) {
    const properties = attributes.properties;
    let hasPriority = false;
    let hasShape = false;

    for (const property of properties) {
        if (!ts.isJsxAttribute(property)) {
            continue;
        }
        const name = getAttributeName(property, sourceFile);
        if (name === "priority") {
            hasPriority = true;
        } else if (name === "shape") {
            hasShape = true;
        }
    }

    let changed = false;
    const nextProperties = [];

    for (const property of properties) {
        if (!ts.isJsxAttribute(property)) {
            nextProperties.push(property);
            continue;
        }

        const name = getAttributeName(property, sourceFile);
        if (name === "variant") {
            const legacy = getStringValue(property);
            const mapped =
                legacy === null
                    ? undefined
                    : (LEGACY_VARIANT_MAP[legacy] ?? (PRIORITIES.has(legacy) ? legacy : undefined));
            if (mapped === undefined) {
                nextProperties.push(property);
                continue;
            }
            changed = true;
            if (!hasPriority) {
                nextProperties.push(
                    createAttribute(factory, "priority", property.initializer, mapped),
                );
            }
            continue;
        }

        if (name === "radius") {
            const legacy = getStringValue(property);
            const mapped = legacy === null ? undefined : LEGACY_RADIUS_MAP[legacy];
            if (mapped === undefined) {
                nextProperties.push(property);
                continue;
            }
            changed = true;
            if (!hasShape) {
                nextProperties.push(
                    createAttribute(factory, "shape", property.initializer, mapped),
                );
            }
            continue;
        }

        nextProperties.push(property);
    }

    if (!changed) {
        return attributes;
    }

    return factory.updateJsxAttributes(attributes, nextProperties);
}

/**
 * Rewrite legacy Button `variant` and `radius` props to `priority` and `shape`.
 */
export function transformButtonProps(sourceText, fileName = "component.tsx") {
    const sourceFile = ts.createSourceFile(
        fileName,
        sourceText,
        ts.ScriptTarget.Latest,
        true,
        ts.ScriptKind.TSX,
    );

    const result = ts.transform(sourceFile, [
        (context) => {
            const factory = context.factory;

            const visit = (node) => {
                if (ts.isJsxOpeningElement(node) && transformTagName(node.tagName)) {
                    const attributes = transformAttributes(node.attributes, factory, sourceFile);
                    if (attributes !== node.attributes) {
                        return factory.updateJsxOpeningElement(
                            node,
                            node.tagName,
                            node.typeArguments,
                            attributes,
                        );
                    }
                }

                if (ts.isJsxSelfClosingElement(node) && transformTagName(node.tagName)) {
                    const attributes = transformAttributes(node.attributes, factory, sourceFile);
                    if (attributes !== node.attributes) {
                        return factory.updateJsxSelfClosingElement(
                            node,
                            node.tagName,
                            node.typeArguments,
                            attributes,
                        );
                    }
                }

                return ts.visitEachChild(node, visit, context);
            };

            return (node) => ts.visitNode(node, visit);
        },
    ]);

    try {
        const transformed = result.transformed[0];
        if (result.disabled) {
            return sourceText;
        }
        if (!transformed || transformed === sourceFile) {
            return sourceText;
        }
        return ts.createPrinter({ newLine: ts.NewLineKind.LineFeed }).printFile(transformed);
    } finally {
        result.dispose();
    }
}

const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"]);

function expandInputFiles(inputs) {
    const files = [];
    const walk = (target) => {
        const stat = fs.statSync(target);
        if (stat.isFile()) {
            files.push(target);
            return;
        }
        if (!stat.isDirectory()) {
            return;
        }
        for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
            if (entry.name === "node_modules" || entry.name === "dist" || entry.name === ".git") {
                continue;
            }
            const full = `${target}/${entry.name}`;
            if (entry.isDirectory()) {
                walk(full);
            } else if (
                entry.isFile() &&
                SOURCE_EXTENSIONS.has(entry.name.slice(entry.name.lastIndexOf(".")))
            ) {
                files.push(full);
            }
        }
    };
    for (const input of inputs) {
        walk(input);
    }
    return files;
}

function runCli() {
    const argv = process.argv.slice(2);
    const dryRun = argv.includes("--dry-run");
    const targets = argv.filter((arg) => arg !== "--dry-run");
    if (targets.length === 0) {
        console.error(
            "Usage: node scripts/codemod-button-props.js [--dry-run] <files-or-dirs...>\n" +
                "Rewrites legacy <Button variant> / <Button radius> props to priority / shape.",
        );
        process.exitCode = 1;
        return;
    }

    const files = expandInputFiles(targets);
    let changedFiles = 0;
    for (const file of files) {
        const original = fs.readFileSync(file, "utf-8");
        const next = transformButtonProps(original, file);
        if (next !== original) {
            if (!dryRun) {
                fs.writeFileSync(file, next, "utf-8");
            }
            changedFiles += 1;
            console.log(`${dryRun ? "Would update" : "Updated"} ${file}`);
        }
    }
    console.log(
        changedFiles === 0
            ? "No legacy Button props found."
            : `${dryRun ? "Would update" : "Updated"} ${changedFiles} file${changedFiles === 1 ? "" : "s"}.`,
    );
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
    runCli();
}
