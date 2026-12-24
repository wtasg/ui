import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./lib/public-api.js";

const docsDir = path.join(ROOT_DIR, "docs");
const outDir = path.join(ROOT_DIR, "io");
const outDocsDir = path.join(outDir, "docs");

if (!fs.existsSync(docsDir)) {
    console.error("docs/ does not exist. Run `npm run build:docs` first.");
    process.exit(1);
}

fs.rmSync(outDocsDir, { recursive: true, force: true });
fs.mkdirSync(outDocsDir, { recursive: true });

let copiedMarkdown = 0;
for (const entry of fs.readdirSync(docsDir, { withFileTypes: true })) {
    if (!entry.isFile()) {
        continue;
    }
    if (entry.name.endsWith(".md") || entry.name === "catalog.schema.json") {
        fs.copyFileSync(path.join(docsDir, entry.name), path.join(outDocsDir, entry.name));
        if (entry.name.endsWith(".md")) {
            copiedMarkdown += 1;
        }
    }
}

for (const fileName of ["llms.txt", "llms-full.txt"]) {
    const source = path.join(docsDir, fileName);
    if (!fs.existsSync(source)) {
        console.error(`docs/${fileName} does not exist. Run \`npm run build:docs\` first.`);
        process.exit(1);
    }
    const content = fs.readFileSync(source, "utf-8");
    // Preserve local docs-relative copy under io/docs/
    fs.writeFileSync(path.join(outDocsDir, fileName), content, "utf-8");
    // Rewrite docs-relative links for the site root (io/llms.txt, io/llms-full.txt)
    const rootContent = content
        .replaceAll("](./catalog.schema.json)", "](./docs/catalog.schema.json)")
        .replaceAll("](./", "](./docs/")
        .replaceAll("](./docs/catalog.json)", "](./catalog.json)")
        .replaceAll("](./docs/llms-full.txt)", "](./llms-full.txt)")
        .replaceAll("](./docs/docs/", "](./docs/");
    fs.writeFileSync(path.join(outDir, fileName), rootContent, "utf-8");
}

console.log(
    `Copied llms.txt, llms-full.txt, catalog.schema.json, and ${copiedMarkdown} Markdown docs to io/ for GitHub Pages.`,
);
