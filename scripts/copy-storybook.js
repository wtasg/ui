import fs from "node:fs";
import path from "node:path";
import { ROOT_DIR } from "./lib/public-api.js";

const source = path.join(ROOT_DIR, "storybook-static");
const target = path.join(ROOT_DIR, "io", "storybook");

if (!fs.existsSync(source)) {
    console.error("storybook-static/ does not exist. Run `npm run build-storybook` first.");
    process.exit(1);
}

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.cpSync(source, target, { recursive: true });

console.log(`Copied storybook-static/ to ${path.relative(ROOT_DIR, target)}/ for GitHub Pages.`);
