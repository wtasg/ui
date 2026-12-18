import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT_DIR } from "./lib/public-api.js";

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

const REQUIRED_PACKED_FILES = [
    "package.json",
    "README.md",
    "SECURITY.md",
    "LICENSE",
    "dist/index.js",
    "dist/index.cjs",
    "dist/index.d.ts",
    "dist/index.d.cts",
    "dist/index.css",
];

const FORBIDDEN_PACKED_PREFIXES = [".github/", "node_modules/", "scripts/", "src/", "tests/"];

function collectExportTargets(value, targets = []) {
    if (typeof value === "string") {
        targets.push(value.replace(/^\.\//, ""));
        return targets;
    }

    if (value && typeof value === "object") {
        for (const nested of Object.values(value)) {
            collectExportTargets(nested, targets);
        }
    }

    return targets;
}

function packDryRun() {
    const result = spawnSync(npmCommand, ["pack", "--dry-run", "--json", "--ignore-scripts"], {
        cwd: ROOT_DIR,
        encoding: "utf8",
    });

    if (result.status !== 0) {
        const details = [result.error?.message, result.stdout, result.stderr]
            .filter(Boolean)
            .join("\n");
        throw new Error(`npm pack --dry-run failed.\n${details}`);
    }

    let packOutput;
    try {
        packOutput = JSON.parse(result.stdout);
    } catch {
        throw new Error(`Could not parse npm pack JSON output:\n${result.stdout}`);
    }

    const entries =
        packOutput && typeof packOutput === "object"
            ? Array.isArray(packOutput)
                ? packOutput
                : Object.values(packOutput)
            : [];
    const first = entries[0];
    if (!first?.files || !Array.isArray(first.files)) {
        throw new Error("npm pack did not report a file list.");
    }

    return first;
}

async function main() {
    const packageJsonPath = path.join(ROOT_DIR, "package.json");
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    const packResult = packDryRun();
    const packedFiles = new Set(packResult.files.map((file) => file.path));

    const missingFiles = REQUIRED_PACKED_FILES.filter((file) => !packedFiles.has(file));
    if (missingFiles.length > 0) {
        throw new Error(`Packed tarball is missing required files: ${missingFiles.join(", ")}`);
    }

    const forbiddenFiles = [...packedFiles].filter(
        (file) =>
            FORBIDDEN_PACKED_PREFIXES.some((prefix) => file.startsWith(prefix)) ||
            file.includes(".stories."),
    );
    if (forbiddenFiles.length > 0) {
        throw new Error(`Packed tarball includes development files: ${forbiddenFiles.join(", ")}`);
    }

    const exportTargets = collectExportTargets(packageJson.exports);
    if (exportTargets.length === 0) {
        throw new Error("package.json does not declare any exports.");
    }

    const missingTargets = exportTargets.filter((target) => !packedFiles.has(target));
    if (missingTargets.length > 0) {
        throw new Error(
            `package.json exports point to files missing from the tarball: ${missingTargets.join(", ")}`,
        );
    }

    const esmModule = await import(pathToFileURL(path.join(ROOT_DIR, "dist/index.js")).href);
    const loadCommonJs = createRequire(import.meta.url);
    const cjsModule = loadCommonJs(path.join(ROOT_DIR, "dist/index.cjs"));

    const expectedExports = [
        ["Button", "object"],
        ["cn", "function"],
        ["useDisclosure", "function"],
        ["useMediaQuery", "function"],
        ["validateContactForm", "function"],
    ];

    for (const [exportName, expectedType] of expectedExports) {
        for (const [format, moduleExports] of [
            ["ESM", esmModule],
            ["CJS", cjsModule],
        ]) {
            if (typeof moduleExports[exportName] !== expectedType) {
                throw new Error(`${format} entrypoint is missing ${exportName} (${expectedType}).`);
            }
        }
    }

    for (const entrypoint of ["dist/index.js", "dist/index.cjs"]) {
        const source = fs.readFileSync(path.join(ROOT_DIR, entrypoint), "utf8");
        const directives = [];
        let rest = source.trimStart();
        while (rest.startsWith('"') || rest.startsWith("'")) {
            const quote = rest[0];
            const closingIndex = rest.indexOf(quote, 1);
            if (closingIndex === -1) {
                break;
            }
            const directive = rest.slice(1, closingIndex);
            const afterQuote = rest.slice(closingIndex + 1).trimStart();
            if (!afterQuote.startsWith(";")) {
                break;
            }
            directives.push(directive);
            rest = afterQuote.slice(1).trimStart();
        }
        if (!directives.includes("use client")) {
            throw new Error(`${entrypoint} is missing the "use client" boundary directive.`);
        }
    }

    const styles = fs.readFileSync(path.join(ROOT_DIR, "dist/index.css"), "utf8");
    if (!styles.includes("--color-primary-600")) {
        throw new Error("dist/index.css is missing expected design tokens.");
    }

    console.log(
        `Package smoke check passed: ${packResult.files.length} packed files, ${exportTargets.length} export targets, ESM/CJS entrypoints, and styles verified.`,
    );
}

try {
    await main();
} catch (error) {
    console.error(`Package validation failed: ${error instanceof Error ? error.message : error}`);
    process.exit(1);
}
