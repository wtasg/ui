import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DEFAULT_OUTPUT_PATH = path.join(ROOT_DIR, "release", "provenance.json");
const ENTRY_PATH = process.argv[1] ? pathToFileURL(process.argv[1]).href : "";
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

function parseArgs(argv) {
    const options = { outputPath: DEFAULT_OUTPUT_PATH, help: false };

    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === "--output" || arg === "-o") {
            const value = argv[index + 1];
            if (!value) {
                throw new Error(`${arg} requires an output path.`);
            }
            options.outputPath = path.resolve(ROOT_DIR, value);
            index += 1;
        } else if (arg === "--help" || arg === "-h") {
            options.help = true;
        } else {
            throw new Error(`Unknown option: ${arg}`);
        }
    }

    return options;
}

function printHelp() {
    console.log(`Usage: node scripts/release-provenance.js [options]

Options:
  --output, -o <file>  Manifest path (default: release/provenance.json)
  --help               Show this help

Packs the publishable package into a temporary directory, records the tarball
SHA-256/SHA-512 integrity, git commit/tag, and tool versions, and writes a
JSON provenance manifest. Run \`npm run validate:package\` first so dist/ is
fresh and validated.
`);
}

function commandResult(command, args, options = {}) {
    return spawnSync(command, args, {
        cwd: ROOT_DIR,
        encoding: "utf8",
        timeout: 120000,
        ...options,
    });
}

function runCommand(command, args) {
    const result = commandResult(command, args);
    if (result.status !== 0) {
        const details = [result.error?.message, result.stdout, result.stderr]
            .filter(Boolean)
            .join("\n");
        throw new Error(`Command failed: ${command} ${args.join(" ")}\n${details}`);
    }
    return result.stdout.trim();
}

function readGit(args) {
    const result = commandResult("git", args, { timeout: 10000 });
    return result.status === 0 ? result.stdout.trim() : null;
}

function buildPackageMetadata(packageJson) {
    const distEntry = path.join(ROOT_DIR, "dist", "index.js");
    if (!fs.existsSync(distEntry)) {
        throw new Error(
            "dist/index.js is missing. Run `npm run validate:package` before creating provenance.",
        );
    }

    const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "wtasnorg-ui-provenance-"));
    try {
        const result = commandResult(npmCommand, [
            "pack",
            "--json",
            "--ignore-scripts",
            "--pack-destination",
            tempDirectory,
        ]);
        if (result.status !== 0) {
            const details = [result.error?.message, result.stdout, result.stderr]
                .filter(Boolean)
                .join("\n");
            throw new Error(`npm pack failed while creating provenance.\n${details}`);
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
        const packed = entries[0];
        if (!packed?.filename) {
            throw new Error("npm pack did not report a tarball filename.");
        }

        const tarballPath = path.join(tempDirectory, packed.filename);
        const tarball = fs.readFileSync(tarballPath);

        return {
            name: packageJson.name,
            version: packageJson.version,
            filename: packed.filename,
            sha256: createHash("sha256").update(tarball).digest("hex"),
            integrity: `sha512-${createHash("sha512").update(tarball).digest("base64")}`,
            fileCount: packed.entryCount ?? packed.files?.length ?? 0,
            unpackedSize: packed.unpackedSize ?? null,
        };
    } finally {
        fs.rmSync(tempDirectory, { recursive: true, force: true });
    }
}

export function createReleaseProvenance() {
    const packageJsonPath = path.join(ROOT_DIR, "package.json");
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
    const status = readGit(["status", "--porcelain"]);
    const manifest = {
        schemaVersion: 1,
        generatedAt: new Date().toISOString(),
        package: buildPackageMetadata(packageJson),
        source: {
            commit: readGit(["rev-parse", "HEAD"]),
            commitShort: readGit(["rev-parse", "--short", "HEAD"]),
            branch: readGit(["rev-parse", "--abbrev-ref", "HEAD"]),
            tag: readGit(["describe", "--tags", "--exact-match"]),
            dirty: status === null ? null : status.length > 0,
        },
        environment: {
            node: process.version,
            npm: runCommand(npmCommand, ["--version"]),
            platform: process.platform,
            arch: process.arch,
        },
        attestation: {
            registryProvenance: false,
            reason: "This repository publishes locally without CI OIDC. Attach this manifest and verify the tarball integrity against npm after publishing.",
        },
    };

    return manifest;
}

function main() {
    const options = parseArgs(process.argv.slice(2));
    if (options.help) {
        printHelp();
        return;
    }

    const manifest = createReleaseProvenance();
    fs.mkdirSync(path.dirname(options.outputPath), { recursive: true });
    fs.writeFileSync(options.outputPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
    const relativeOutput = path.relative(ROOT_DIR, options.outputPath) || options.outputPath;
    console.log(`Release provenance written to ${relativeOutput}`);
    console.log(`  ${manifest.package.name}@${manifest.package.version}`);
    console.log(`  ${manifest.package.filename}`);
    console.log(`  ${manifest.package.integrity}`);
}

if (import.meta.url === ENTRY_PATH) {
    try {
        main();
    } catch (error) {
        console.error(
            `Release provenance failed: ${error instanceof Error ? error.message : error}`,
        );
        process.exit(1);
    }
}
