import fs from "node:fs";
import path from "node:path";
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
import {
    escapeMarkdownText,
    escapeTableCell,
    formatCodeSpan,
} from "./lib/markdown.js";

const DOCS_DIR = path.join(ROOT_DIR, "docs");
const CATALOG_PATH = path.join(DOCS_DIR, "catalog.json");

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function kindLabel(kind) {
    return {
        component: "Component",
        hook: "Hook",
        utility: "Utility",
        type: "Type",
    }[kind] ?? "Export";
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
            const description = prop.description
                ? escapeTableCell(prop.description)
                : "—";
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

function renderModule(moduleRecord, meta, componentProps) {
    const docName = getDocName(moduleRecord);
    const status = getModuleStatus(moduleRecord, meta);
    const description = getModuleDescription(moduleRecord, meta);
    const example = getModuleExample(moduleRecord, meta);
    const primaryComponent =
        moduleRecord.runtimeExports.find(
            (entry) => entry.kind === "component" && entry.name === docName,
        ) ??
        moduleRecord.runtimeExports.find((entry) => entry.kind === "component");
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

function generateDocs() {
    const meta = loadComponentMeta();
    const modules = loadPublicModules();
    const propsByModule = loadComponentProps(modules);
    const catalog = buildCatalog(modules, meta, propsByModule);

    fs.mkdirSync(DOCS_DIR, { recursive: true });

    const generated = [];
    const generatedNames = new Set();

    for (const moduleRecord of modules.values()) {
        const docName = getDocName(moduleRecord);
        const fileName = `${docName}.md`;
        const outputPath = path.join(DOCS_DIR, fileName);
        fs.writeFileSync(
            outputPath,
            renderModule(moduleRecord, meta, propsByModule.get(moduleRecord.key) ?? []),
            "utf-8",
        );
        generated.push(path.relative(ROOT_DIR, outputPath));
        generatedNames.add(fileName);
    }

    fs.writeFileSync(CATALOG_PATH, `${JSON.stringify(catalog, null, 2)}\n`, "utf-8");

    let removed = 0;
    for (const entry of fs.readdirSync(DOCS_DIR, { withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith(".md")) {
            continue;
        }
        if (!generatedNames.has(entry.name)) {
            fs.rmSync(path.join(DOCS_DIR, entry.name), { force: true });
            removed += 1;
        }
    }

    const removedSuffix = removed > 0 ? ` Removed ${removed} stale doc${removed === 1 ? "" : "s"}.` : "";
    console.log(
        `Generated ${generated.length} component docs and docs/catalog.json from TypeScript source.${removedSuffix}`,
    );
}

generateDocs();
