import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT_DIR } from "./lib/public-api.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const ROOT_LEVEL_DOCS = new Set(["catalog.json", "llms.txt", "llms-full.txt"]);

/**
 * Rewrite Markdown links authored relative to `docs/` so they resolve cleanly
 * from the GitHub Pages site root (`io/`).
 */
export function rewriteRootLlmsLinks(content) {
    return content.replace(/\]\(\.\/([^)]+)\)/g, (full, target) => {
        if (ROOT_LEVEL_DOCS.has(target) || target.startsWith("docs/")) {
            return full;
        }
        return `](./docs/${target})`;
    });
}

/**
 * Copy generated agent docs (`llms.txt`, `llms-full.txt`, `catalog.json`,
 * `catalog.schema.json`, and module Markdown files) into `outDir` (`io/`).
 */
export function copyAgentDocs({
    docsDir = path.join(ROOT_DIR, "docs"),
    outDir = path.join(ROOT_DIR, "io"),
} = {}) {
    if (!fs.existsSync(docsDir)) {
        throw new Error("docs/ does not exist. Run `npm run build:docs` first.");
    }

    const outDocsDir = path.join(outDir, "docs");
    fs.rmSync(outDocsDir, { recursive: true, force: true });
    fs.mkdirSync(outDocsDir, { recursive: true });

    let copiedMarkdown = 0;
    for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
        if (!entry.isFile()) {
            continue;
        }
        if (
            entry.name.endsWith(".md") ||
            entry.name === "catalog.json" ||
            entry.name === "catalog.schema.json"
        ) {
            fs.copyFileSync(path.join(docsDir, entry.name), path.join(outDocsDir, entry.name));
            if (entry.name.endsWith(".md")) {
                copiedMarkdown += 1;
            }
        }
    }

    for (const fileName of ["llms.txt", "llms-full.txt"]) {
        const source = path.join(docsDir, fileName);
        if (!fs.existsSync(source)) {
            throw new Error(`docs/${fileName} does not exist. Run \`npm run build:docs\` first.`);
        }
        const content = fs.readFileSync(source, "utf-8");
        fs.writeFileSync(path.join(outDocsDir, fileName), content, "utf-8");
        fs.writeFileSync(path.join(outDir, fileName), rewriteRootLlmsLinks(content), "utf-8");
    }

    const apiSourceDir = path.join(docsDir, "api", "v1");
    const outApiDir = path.join(outDir, "api", "v1");
    let copiedApiFiles = 0;
    if (fs.existsSync(apiSourceDir)) {
        fs.rmSync(outApiDir, { recursive: true, force: true });
        fs.mkdirSync(path.dirname(outApiDir), { recursive: true });
        fs.cpSync(apiSourceDir, outApiDir, { recursive: true });
        const countFiles = (dir) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    countFiles(full);
                } else if (entry.isFile()) {
                    copiedApiFiles += 1;
                }
            }
        };
        countFiles(outApiDir);
    }

    return { copiedMarkdown, copiedApiFiles };
}

function main() {
    try {
        const { copiedMarkdown, copiedApiFiles } = copyAgentDocs();
        console.log(
            `Copied llms.txt, llms-full.txt, catalog.json, catalog.schema.json, ${copiedMarkdown} Markdown docs, and ${copiedApiFiles} Docs API files to io/ for GitHub Pages.`,
        );
    } catch (error) {
        console.error(error instanceof Error ? error.message : String(error));
        process.exit(1);
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === ENTRY_PATH) {
    main();
}
