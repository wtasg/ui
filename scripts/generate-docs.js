import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    ROOT_DIR,
    getDocName,
    getExportDescription,
    getModuleDescription,
    getModuleExample,
    getModuleStatus,
    loadComponentMeta,
    loadPublicModules,
} from "./lib/public-api.js";
import { loadComponentProps } from "./lib/props.js";
import { buildCatalog } from "./lib/catalog.js";
import { buildCatalogSchema } from "./lib/catalog-schema.js";
import { estimateTokens, renderLlmsFullTxt, renderLlmsTxt } from "./lib/llms.js";
import { buildDocsApiFiles } from "./lib/docs-api.js";
import { escapeMarkdownText, escapeTableCell, formatCodeSpan } from "./lib/markdown.js";

export const DOCS_DIR = path.join(ROOT_DIR, "docs");
const CATALOG_PATH = path.join(DOCS_DIR, "catalog.json");
const ENTRY_PATH = fileURLToPath(import.meta.url);

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function kindLabel(kind) {
    return (
        {
            component: "Component",
            hook: "Hook",
            utility: "Utility",
            type: "Type",
        }[kind] ?? "Export"
    );
}

function renderExport(moduleRecord, entry, meta) {
    const rawDescription = getExportDescription(moduleRecord, entry.name, meta);
    const description = rawDescription
        ? escapeMarkdownText(rawDescription)
        : `${kindLabel(entry.kind)} exported from ${formatCodeSpan(moduleRecord.relativeFile)}.`;

    return `### ${formatCodeSpan(entry.name)}\n\n_${kindLabel(entry.kind)}_\n\n${description}\n\n`;
}

function renderProps(componentProps) {
    const documented = componentProps.filter((component) => component.props.length > 0);
    if (documented.length === 0) {
        return [];
    }

    const lines = ["## Props", ""];

    for (const component of documented) {
        lines.push(`### ${formatCodeSpan(component.name)}`, "");
        lines.push("| Prop | Type | Required | Description |");
        lines.push("| --- | --- | --- | --- |");

        for (const prop of component.props) {
            const description = prop.description ? escapeTableCell(prop.description) : "—";
            lines.push(
                `| ${formatCodeSpan(prop.name)} | ${formatCodeSpan(prop.type)} | ${
                    prop.required ? "Yes" : "No"
                } | ${description} |`,
            );
        }

        lines.push("");
        if (component.inheritsDomAttributes) {
            lines.push(
                "_Also accepts standard HTML/React DOM attributes for the underlying element._",
                "",
            );
        }
    }

    return lines;
}

export function renderModule(moduleRecord, meta, componentProps) {
    const docName = getDocName(moduleRecord);
    const status = getModuleStatus(moduleRecord, meta);
    const description = getModuleDescription(moduleRecord, meta);
    const example = getModuleExample(moduleRecord, meta);
    const primaryComponent =
        moduleRecord.runtimeExports.find(
            (entry) => entry.kind === "component" && entry.name === docName,
        ) ?? moduleRecord.runtimeExports.find((entry) => entry.kind === "component");
    const primaryHook = moduleRecord.runtimeExports.find((entry) => entry.kind === "hook");

    const lines = [];

    if (primaryComponent) {
        lines.push(`# ${docName} Component`, "");
    } else if (primaryHook) {
        lines.push(`# ${docName} Hook`, "");
    } else {
        lines.push(`# ${docName}`, "");
    }

    lines.push(`**Status:** ${capitalize(status)}`, "", escapeMarkdownText(description), "");

    if (example) {
        lines.push("## Usage Example", "", "```tsx", example, "```", "");
    }

    lines.push(...renderProps(componentProps));

    // Component modules list all secondary exports; utility and validation
    // modules list every runtime export because their title is the module name.
    const listedRuntime = primaryComponent
        ? moduleRecord.runtimeExports.filter((entry) => entry.name !== primaryComponent.name)
        : primaryHook
          ? moduleRecord.runtimeExports.filter((entry) => entry.name !== primaryHook.name)
          : moduleRecord.runtimeExports;

    if (listedRuntime.length > 0) {
        lines.push("## Subcomponents & Utilities", "");
        for (const entry of listedRuntime) {
            lines.push(renderExport(moduleRecord, entry, meta));
        }
    }

    if (moduleRecord.typeExports.length > 0) {
        lines.push("## Types", "");
        for (const entry of moduleRecord.typeExports) {
            const description = getExportDescription(moduleRecord, entry.name, meta);
            lines.push(
                description
                    ? `- ${formatCodeSpan(entry.name)} — ${escapeMarkdownText(description)}`
                    : `- ${formatCodeSpan(entry.name)}`,
            );
        }
        lines.push("");
    }

    return `${lines.join("\n").trim()}\n`;
}

/**
 * Build the generated docs and catalog in memory or write/check them on disk.
 * The generated files are deterministic so `check: true` can guard committed
 * documentation against drifting from component metadata and TypeScript types.
 */
export function generateDocs({
    docsDir = DOCS_DIR,
    catalogPath = path.join(docsDir, "catalog.json"),
    schemaPath = path.join(docsDir, "catalog.schema.json"),
    check = false,
} = {}) {
    const meta = loadComponentMeta();
    const modules = loadPublicModules();
    const propsByModule = loadComponentProps(modules);
    const catalog = buildCatalog(modules, meta, propsByModule);

    const generated = new Map();
    for (const moduleRecord of modules.values()) {
        const docName = getDocName(moduleRecord);
        const fileName = `${docName}.md`;
        generated.set(
            fileName,
            renderModule(moduleRecord, meta, propsByModule.get(moduleRecord.key) ?? []),
        );
    }
    const catalogContents = `${JSON.stringify(catalog, null, 2)}\n`;
    const schemaContents = `${JSON.stringify(buildCatalogSchema(), null, 2)}\n`;
    const llmsContents = renderLlmsTxt(catalog);
    const llmsFullContents = renderLlmsFullTxt(catalog, generated);
    const apiFiles = buildDocsApiFiles(catalog, generated);
    const expectedFiles = new Map([
        ...generated.entries(),
        ["catalog.json", catalogContents],
        ["catalog.schema.json", schemaContents],
        ["llms.txt", llmsContents],
        ["llms-full.txt", llmsFullContents],
        ...apiFiles.entries(),
    ]);
    const outputPathFor = (fileName) => {
        if (fileName === "catalog.json") {
            return catalogPath;
        }
        if (fileName === "catalog.schema.json") {
            return schemaPath;
        }
        return path.join(docsDir, fileName);
    };
    const formatProjectPath = (filePath) => path.relative(ROOT_DIR, filePath) || filePath;
    const apiRootDir = path.join(docsDir, "api", "v1");
    const listRelativeApiFiles = () => {
        const found = [];
        if (!fs.existsSync(apiRootDir)) {
            return found;
        }
        const walk = (dir) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    walk(full);
                } else if (entry.isFile()) {
                    found.push(path.relative(docsDir, full).replaceAll(path.sep, "/"));
                }
            }
        };
        walk(apiRootDir);
        return found.sort();
    };

    if (check) {
        const differences = [];
        for (const [fileName, contents] of expectedFiles) {
            const outputPath = outputPathFor(fileName);
            const displayPath = formatProjectPath(outputPath);
            if (!fs.existsSync(outputPath)) {
                differences.push(`${displayPath} is missing`);
            } else if (fs.readFileSync(outputPath, "utf-8") !== contents) {
                differences.push(`${displayPath} is out of date`);
            }
        }

        if (fs.existsSync(docsDir)) {
            for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
                if (entry.isFile() && entry.name.endsWith(".md") && !generated.has(entry.name)) {
                    differences.push(
                        `${formatProjectPath(path.join(docsDir, entry.name))} is stale`,
                    );
                }
            }
            for (const relApiFile of listRelativeApiFiles()) {
                if (!apiFiles.has(relApiFile)) {
                    differences.push(
                        `${formatProjectPath(path.join(docsDir, relApiFile))} is stale`,
                    );
                }
            }
        }

        return {
            generated: generated.size,
            removed: 0,
            differences,
        };
    }

    fs.mkdirSync(docsDir, { recursive: true });
    fs.mkdirSync(path.dirname(catalogPath), { recursive: true });
    fs.mkdirSync(path.dirname(schemaPath), { recursive: true });

    for (const [fileName, contents] of expectedFiles) {
        const outputPath = outputPathFor(fileName);
        fs.mkdirSync(path.dirname(outputPath), { recursive: true });
        fs.writeFileSync(outputPath, contents, "utf-8");
    }

    let removed = 0;
    for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith(".md")) {
            continue;
        }
        if (!generated.has(entry.name)) {
            fs.rmSync(path.join(docsDir, entry.name), { force: true });
            removed += 1;
        }
    }

    for (const relApiFile of listRelativeApiFiles()) {
        if (!apiFiles.has(relApiFile)) {
            fs.rmSync(path.join(docsDir, relApiFile), { force: true });
            removed += 1;
        }
    }

    return {
        generated: generated.size,
        removed,
        differences: [],
        llmsTokens: estimateTokens(llmsContents),
        llmsFullTokens: estimateTokens(llmsFullContents),
    };
}

function main() {
    const check = process.argv.includes("--check");
    const result = generateDocs({ catalogPath: CATALOG_PATH, check });

    if (check) {
        if (result.differences.length > 0) {
            console.error("Generated docs are out of date:");
            for (const difference of result.differences) {
                console.error(`- ${difference}`);
            }
            console.error("Run `npm run build:docs` to regenerate them.");
            process.exitCode = 1;
            return;
        }
        console.log(
            `Checked ${result.generated} component docs and docs/catalog.json; everything is up to date.`,
        );
        return;
    }

    const removedSuffix =
        result.removed > 0
            ? ` Removed ${result.removed} stale doc${result.removed === 1 ? "" : "s"}.`
            : "";
    console.log(
        `Generated ${result.generated} component docs, docs/catalog.json, docs/llms.txt (~${result.llmsTokens} tokens), and docs/llms-full.txt (~${result.llmsFullTokens} tokens) from TypeScript source.${removedSuffix}`,
    );
}

if (process.argv[1] && path.resolve(process.argv[1]) === ENTRY_PATH) {
    main();
}
