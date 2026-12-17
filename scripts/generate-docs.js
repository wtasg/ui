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

const DOCS_DIR = path.join(ROOT_DIR, "docs");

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
    const description =
        getExportDescription(moduleRecord, entry.name, meta) ||
        `${kindLabel(entry.kind)} exported from \`${moduleRecord.relativeFile}\`.`;

    return `### \`${entry.name}\`\n\n_${kindLabel(entry.kind)}_\n\n${description}\n\n`;
}

function renderModule(moduleRecord, meta) {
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

    lines.push(`**Status:** ${capitalize(status)}`, "", description, "");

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
                    ? `- \`${entry.name}\` — ${description}`
                    : `- \`${entry.name}\``,
            );
        }
        lines.push("");
    }

    if (example) {
        lines.push("## Usage Example", "", "```tsx", example, "```", "");
    }

    return `${lines.join("\n").trim()}\n`;
}

function generateDocs() {
    const meta = loadComponentMeta();
    const modules = loadPublicModules();

    fs.mkdirSync(DOCS_DIR, { recursive: true });

    const generated = [];
    const generatedNames = new Set();

    for (const moduleRecord of modules.values()) {
        const docName = getDocName(moduleRecord);
        const fileName = `${docName}.md`;
        const outputPath = path.join(DOCS_DIR, fileName);
        fs.writeFileSync(outputPath, renderModule(moduleRecord, meta), "utf-8");
        generated.push(path.relative(ROOT_DIR, outputPath));
        generatedNames.add(fileName);
    }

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
    console.log(`Generated ${generated.length} component docs from TypeScript source.${removedSuffix}`);
}

generateDocs();
