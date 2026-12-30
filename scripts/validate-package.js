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
    "dist/colors.css",
    "dist/tools/generate-color-palette.mjs",
    "dist/tools/palette.json",
    "dist/forms/form.integrations.js",
    "dist/forms/form.integrations.cjs",
    "dist/primitives/Button.js",
    "dist/primitives/Button.cjs",
    "dist/primitives/Button.d.ts",
    "dist/primitives/Button.d.cts",
];

const FORBIDDEN_PACKED_PREFIXES = [".github/", "node_modules/", "scripts/", "src/", "tests/"];

function escapeRegExp(value) {
    return value.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}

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

function exportTargetExists(target, packedFiles) {
    if (!target.includes("*")) {
        return packedFiles.has(target);
    }

    const matcher = new RegExp(`^${target.split("*").map(escapeRegExp).join(".*")}$`);
    return [...packedFiles].some((file) => matcher.test(file));
}

const REFERENCE_DIR = path.join(ROOT_DIR, "src/packages/ui/src");

function hasUseClientDirective(source) {
    return /^(["'])use client\1;?\s*(?:\r?\n|$)/.test(source);
}

function isClientBoundarySource(filePath) {
    return (
        filePath.startsWith(`${REFERENCE_DIR}${path.sep}`) &&
        fs.existsSync(filePath) &&
        fs.statSync(filePath).isFile() &&
        hasUseClientDirective(fs.readFileSync(filePath, "utf8"))
    );
}

function resolveEntrySource(entrypoint) {
    const base = entrypoint.replace(/^dist\//, "").replace(/\.(cjs|js)$/, "");
    const candidates = [
        path.join(REFERENCE_DIR, `${base}.ts`),
        path.join(REFERENCE_DIR, `${base}.tsx`),
    ];
    return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
}

function mapHasClientBoundarySource(entrypoint) {
    const mapPath = path.join(ROOT_DIR, `${entrypoint}.map`);
    if (!fs.existsSync(mapPath)) {
        return null;
    }

    const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
    const sources = Array.isArray(map.sources) ? map.sources : [];
    const mapDirectory = path.dirname(path.join(ROOT_DIR, entrypoint));

    return sources.some((source) => isClientBoundarySource(path.resolve(mapDirectory, source)));
}

function shouldHaveUseClientDirective(entrypoint) {
    const entrySource = resolveEntrySource(entrypoint);
    if (entrySource) {
        return isClientBoundarySource(entrySource);
    }

    const mapResult = mapHasClientBoundarySource(entrypoint);
    if (mapResult !== null) {
        return mapResult;
    }

    const source = fs
        .readFileSync(path.join(ROOT_DIR, entrypoint), "utf8")
        .replace(/^["']use strict["'];?/, "")
        .trim();
    if (source) {
        throw new Error(`Could not determine the client boundary origin for ${entrypoint}.`);
    }

    return false;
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

    const missingTargets = exportTargets.filter(
        (target) => !exportTargetExists(target, packedFiles),
    );
    if (missingTargets.length > 0) {
        throw new Error(
            `package.json exports point to files missing from the tarball: ${missingTargets.join(", ")}`,
        );
    }

    const esmRoot = await import(pathToFileURL(path.join(ROOT_DIR, "dist/index.js")).href);
    const loadCommonJs = createRequire(import.meta.url);
    const cjsRoot = loadCommonJs(path.join(ROOT_DIR, "dist/index.cjs"));

    for (const [specifier, expectedPath] of [
        ["@wtasnorg/ui/package.json", packageJsonPath],
        ["@wtasnorg/ui/styles.css", path.join(ROOT_DIR, "dist/index.css")],
        ["@wtasnorg/ui/colors.css", path.join(ROOT_DIR, "dist/colors.css")],
    ]) {
        const resolvedPath = loadCommonJs.resolve(specifier);
        if (resolvedPath !== expectedPath) {
            throw new Error(`${specifier} resolved to ${resolvedPath} instead of ${expectedPath}.`);
        }
    }

    const expectedRootExports = [
        ["Button", "object"],
        ["cn", "function"],
        ["useDisclosure", "function"],
        ["useMediaQuery", "function"],
        ["validateContactForm", "function"],
    ];

    for (const [exportName, expectedType] of expectedRootExports) {
        for (const [format, moduleExports] of [
            ["ESM", esmRoot],
            ["CJS", cjsRoot],
        ]) {
            if (typeof moduleExports[exportName] !== expectedType) {
                throw new Error(`${format} entrypoint is missing ${exportName} (${expectedType}).`);
            }
        }
    }

    const esmButton = await import("@wtasnorg/ui/primitives/Button");
    const cjsButton = loadCommonJs("@wtasnorg/ui/primitives/Button");
    for (const [format, moduleExports] of [
        ["ESM", esmButton],
        ["CJS", cjsButton],
    ]) {
        if (typeof moduleExports.Button !== "object") {
            throw new Error(`${format} primitives/Button subpath is missing Button.`);
        }
    }

    for (const [specifier, exportName] of [
        ["@wtasnorg/ui/utils/cn", "cn"],
        ["@wtasnorg/ui/forms/form.validation", "validateEmail"],
        ["@wtasnorg/ui/hooks/useDisclosure", "useDisclosure"],
        ["@wtasnorg/ui/hooks/useMediaQuery", "useMediaQuery"],
    ]) {
        const esmModule = await import(specifier);
        const cjsModule = loadCommonJs(specifier);
        for (const [format, moduleExports] of [
            ["ESM", esmModule],
            ["CJS", cjsModule],
        ]) {
            if (typeof moduleExports[exportName] !== "function") {
                throw new Error(`${format} ${specifier} subpath is missing ${exportName}.`);
            }
        }
    }

    const jsModules = [...packedFiles].filter((file) => /^dist\/.*\.(js|cjs)$/.test(file));
    const clientModules = [];
    const unmarkedModules = [];
    for (const entrypoint of jsModules) {
        const source = fs.readFileSync(path.join(ROOT_DIR, entrypoint), "utf8");
        const expectsClientDirective = shouldHaveUseClientDirective(entrypoint);
        const hasDirective = hasUseClientDirective(source);

        if (expectsClientDirective && !hasDirective) {
            throw new Error(`${entrypoint} is missing the "use client" boundary directive.`);
        }
        if (!expectsClientDirective && hasDirective) {
            throw new Error(
                `${entrypoint} does not originate from a client-boundary source but incorrectly starts with "use client".`,
            );
        }

        (expectsClientDirective ? clientModules : unmarkedModules).push(entrypoint);
    }

    const styles = fs.readFileSync(path.join(ROOT_DIR, "dist/index.css"), "utf8");
    if (!styles.includes("--color-primary-600")) {
        throw new Error("dist/index.css is missing expected design tokens.");
    }

    console.log(
        `Package smoke check passed: ${packResult.files.length} packed files, ${exportTargets.length} export targets, ${clientModules.length} client-boundary modules, ${unmarkedModules.length} unmarked modules, ESM/CJS entrypoints, package metadata, and styles verified.`,
    );
}

try {
    await main();
} catch (error) {
    console.error(`Package validation failed: ${error instanceof Error ? error.message : error}`);
    process.exit(1);
}
