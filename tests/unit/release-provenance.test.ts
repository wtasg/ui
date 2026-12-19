// @vitest-environment node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const ROOT_DIRECTORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const packageJson = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIRECTORY, "package.json"), "utf8"),
) as { name: string; version: string };

describe("release provenance", () => {
    it("packs the package and records tarball integrity and source metadata", () => {
        const tempDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "ui-provenance-test-"));
        const outputPath = path.join(tempDirectory, "provenance.json");

        try {
            const result = spawnSync(
                process.execPath,
                [
                    path.join(ROOT_DIRECTORY, "scripts", "release-provenance.js"),
                    "--output",
                    outputPath,
                ],
                {
                    cwd: ROOT_DIRECTORY,
                    encoding: "utf8",
                    timeout: 120000,
                },
            );

            expect(result.status, result.stderr || result.stdout).toBe(0);
            expect(fs.existsSync(outputPath)).toBe(true);

            const manifest = JSON.parse(fs.readFileSync(outputPath, "utf8")) as {
                schemaVersion: number;
                generatedAt: string;
                package: {
                    name: string;
                    version: string;
                    filename: string;
                    sha256: string;
                    integrity: string;
                    fileCount: number;
                    unpackedSize: number;
                };
                source: {
                    commit: string | null;
                    commitShort: string | null;
                    branch: string | null;
                    tag: string | null;
                    dirty: boolean | null;
                };
                environment: {
                    node: string;
                    npm: string;
                    platform: string;
                    arch: string;
                };
                attestation: { registryProvenance: boolean; reason: string };
            };

            expect(manifest.schemaVersion).toBe(1);
            expect(Number.isNaN(Date.parse(manifest.generatedAt))).toBe(false);
            expect(manifest.package).toMatchObject({
                name: packageJson.name,
                version: packageJson.version,
                filename: `wtasnorg-ui-${packageJson.version}.tgz`,
            });
            expect(manifest.package.sha256).toMatch(/^[a-f0-9]{64}$/);
            expect(manifest.package.integrity).toMatch(/^sha512-[A-Za-z0-9+/]+=*$/);
            expect(manifest.package.fileCount).toBeGreaterThan(0);
            expect(manifest.package.unpackedSize).toBeGreaterThan(0);
            expect(manifest.source.commit).toMatch(/^[a-f0-9]{40}$/);
            expect(manifest.source.commitShort).toMatch(/^[a-f0-9]{7,12}$/);
            expect(typeof manifest.source.branch).toBe("string");
            expect(
                manifest.source.dirty === null || typeof manifest.source.dirty === "boolean",
            ).toBe(true);
            expect(manifest.environment.node).toBe(process.version);
            expect(manifest.environment.npm).toMatch(/^\d+\.\d+\.\d+/);
            expect(manifest.environment.platform).toBe(process.platform);
            expect(manifest.environment.arch).toBe(process.arch);
            expect(manifest.attestation.registryProvenance).toBe(false);
            expect(manifest.attestation.reason).toContain("CI OIDC");
        } finally {
            fs.rmSync(tempDirectory, { recursive: true, force: true });
        }
    }, 120000);
});
