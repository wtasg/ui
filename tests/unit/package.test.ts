// @vitest-environment node
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";

const ROOT_DIRECTORY = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const DIST_DIRECTORY = path.join(ROOT_DIRECTORY, "dist");
const requireFromRoot = createRequire(import.meta.url);

interface ExportConditions {
    import?: { types?: string; default?: string };
    require?: { types?: string; default?: string };
}

interface PackageJson {
    exports: Record<string, string | ExportConditions>;
    peerDependencies: Record<string, string>;
}

const packageJson = JSON.parse(
    fs.readFileSync(path.join(ROOT_DIRECTORY, "package.json"), "utf8"),
) as PackageJson;

function readOutput(relativePath: string): string {
    return fs.readFileSync(path.join(ROOT_DIRECTORY, relativePath), "utf8");
}

function collectFiles(directory: string, predicate: (file: string) => boolean): string[] {
    const results: string[] = [];
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const fullPath = path.join(directory, entry.name);
        if (entry.isDirectory()) {
            results.push(...collectFiles(fullPath, predicate));
        } else if (predicate(fullPath)) {
            results.push(fullPath);
        }
    }
    return results;
}

function resolveTargetPath(target: string): string {
    return path.join(ROOT_DIRECTORY, target.replace(/^\.\//, ""));
}

describe("tsup library build and package exports", () => {
    // tests/global-setup.ts runs `npm run build:lib` once before all tests so
    // these assertions always inspect fresh output without racing other files.
    it("emits ESM, CJS, declarations, styles, and valid non-empty source maps", () => {
        const requiredOutputs = [
            "dist/index.js",
            "dist/index.cjs",
            "dist/index.d.ts",
            "dist/index.d.cts",
            "dist/index.css",
            "dist/primitives/Button.js",
            "dist/primitives/Button.cjs",
            "dist/primitives/Button.d.ts",
            "dist/primitives/Button.d.cts",
        ];
        for (const output of requiredOutputs) {
            expect(fs.existsSync(path.join(ROOT_DIRECTORY, output)), output).toBe(true);
            expect(fs.statSync(path.join(ROOT_DIRECTORY, output)).size, output).toBeGreaterThan(0);
        }

        expect(readOutput("dist/index.js")).toMatch(/^"use client";\n/);
        expect(readOutput("dist/index.cjs")).toMatch(/^"use client";\n/);
        expect(readOutput("dist/index.css")).toContain("--color-primary-600");
        expect(readOutput("dist/index.css")).toContain("--ui-muted-foreground: #6b6b6b");

        const mapFiles = collectFiles(DIST_DIRECTORY, (file) => file.endsWith(".map"));
        expect(mapFiles.length).toBeGreaterThan(0);
        for (const mapFile of mapFiles) {
            const map = JSON.parse(fs.readFileSync(mapFile, "utf8"));
            expect(Array.isArray(map.sources), mapFile).toBe(true);
            expect(map.sources.length, mapFile).toBeGreaterThan(0);
            expect(typeof map.mappings, mapFile).toBe("string");
            expect(map.mappings.replace(/;/g, "").length, mapFile).toBeGreaterThan(0);
        }
    });

    it("marks only client-boundary modules with the use client directive", () => {
        const markedOutputs = [
            "dist/index.js",
            "dist/index.cjs",
            "dist/primitives/Button.js",
            "dist/primitives/Button.cjs",
            "dist/components/Dialog.js",
            "dist/components/Dialog.cjs",
            "dist/hooks/index.js",
            "dist/hooks/index.cjs",
            "dist/hooks/useDisclosure.js",
            "dist/hooks/useDisclosure.cjs",
            "dist/hooks/useMediaQuery.js",
            "dist/hooks/useMediaQuery.cjs",
            "dist/forms/form.integrations.js",
            "dist/forms/form.integrations.cjs",
            "dist/billing/PricingPlans.js",
            "dist/billing/PricingPlans.cjs",
            "dist/theming/ThemeProvider.js",
            "dist/theming/ThemeProvider.cjs",
            "dist/icons/Icon.js",
            "dist/icons/Icon.cjs",
        ];
        for (const output of markedOutputs) {
            expect(readOutput(output), output).toMatch(/^"use client";\n/);
        }

        const unmarkedOutputs = [
            "dist/utils/cn.js",
            "dist/utils/cn.cjs",
            "dist/utils/index.js",
            "dist/utils/index.cjs",
            "dist/forms/form.validation.js",
            "dist/forms/form.validation.cjs",
            "dist/billing/BillingFormatters.js",
            "dist/billing/BillingFormatters.cjs",
            "dist/primitives/button.types.js",
            "dist/primitives/button.types.cjs",
        ];
        for (const output of unmarkedOutputs) {
            expect(readOutput(output), output).not.toMatch(/^\s*["']use client["'];?/);
        }
    });

    it("declares valid export conditions and existing category and module targets", () => {
        const exportEntries = Object.entries(packageJson.exports);

        for (const [exportKey, target] of exportEntries) {
            if (
                exportKey === "./styles.css" ||
                exportKey === "./colors.css" ||
                exportKey === "./package.json"
            ) {
                expect(typeof target).toBe("string");
                expect(fs.existsSync(resolveTargetPath(target as string)), exportKey).toBe(true);
                continue;
            }

            const conditions = target as ExportConditions;
            expect(conditions.import?.default, exportKey).toMatch(/\.js$/);
            expect(conditions.import?.types, exportKey).toMatch(/\.d\.ts$/);
            expect(conditions.require?.default, exportKey).toMatch(/\.cjs$/);
            expect(conditions.require?.types, exportKey).toMatch(/\.d\.cts$/);

            if (!exportKey.includes("*")) {
                for (const value of [
                    conditions.import?.default,
                    conditions.import?.types,
                    conditions.require?.default,
                    conditions.require?.types,
                ]) {
                    expect(fs.existsSync(resolveTargetPath(value ?? "")), value).toBe(true);
                }
            }
        }

        const wildcardModules: Record<string, string> = {
            primitives: "Button",
            components: "Dialog",
            layouts: "Navbar",
            features: "FeatureChip",
            billing: "PricingPlans",
            forms: "ContactForm",
            theming: "ThemeProvider",
            icons: "Icon",
            hooks: "useMediaQuery",
            utils: "cn",
        };

        for (const [category, moduleName] of Object.entries(wildcardModules)) {
            const conditions = packageJson.exports[`./${category}/*`] as ExportConditions;
            for (const value of [
                conditions.import?.default,
                conditions.import?.types,
                conditions.require?.default,
                conditions.require?.types,
            ]) {
                const target = value?.replace("*", moduleName) ?? "";
                expect(fs.existsSync(resolveTargetPath(target)), target).toBe(true);
            }
        }
    });

    it("exposes package metadata, styles, and root/subpath entry points", () => {
        expect(packageJson.exports["./styles.css"]).toBe("./dist/index.css");
        expect(packageJson.exports["./package.json"]).toBe("./package.json");
        expect(requireFromRoot.resolve("@wtasnorg/ui/package.json")).toBe(
            path.join(ROOT_DIRECTORY, "package.json"),
        );
        expect(requireFromRoot.resolve("@wtasnorg/ui/styles.css")).toBe(
            path.join(DIST_DIRECTORY, "index.css"),
        );
        expect(packageJson.exports["."]).toMatchObject({
            import: { default: "./dist/index.js", types: "./dist/index.d.ts" },
            require: { default: "./dist/index.cjs", types: "./dist/index.d.cts" },
        });
        expect(packageJson.peerDependencies).toMatchObject({
            react: "^18.2.0 || ^19.0.0",
            "react-dom": "^18.2.0 || ^19.0.0",
            tailwindcss: "^4.0.0",
        });
    });

    it("loads root entries and subpaths in both ESM and CJS formats", async () => {
        const esmRoot = await import(pathToFileURL(path.join(DIST_DIRECTORY, "index.js")).href);
        const cjsRoot = requireFromRoot(path.join(DIST_DIRECTORY, "index.cjs"));

        for (const [format, moduleExports] of [
            ["ESM", esmRoot],
            ["CJS", cjsRoot],
        ] as const) {
            expect(typeof moduleExports.Button, format).toBe("object");
            expect(typeof moduleExports.cn, format).toBe("function");
            expect(typeof moduleExports.useMediaQuery, format).toBe("function");
            expect(typeof moduleExports.validateContactForm, format).toBe("function");
            expect(typeof moduleExports.PricingPlans, format).toBe("object");
        }

        const subpaths = [
            ["primitives/Button", "Button", "object"],
            ["components/Dialog", "Dialog", "function"],
            ["hooks/useDisclosure", "useDisclosure", "function"],
            ["hooks/useMediaQuery", "useMediaQuery", "function"],
            ["forms/form.validation", "validateEmail", "function"],
            ["billing/BillingFormatters", "formatCurrency", "function"],
            ["utils/cn", "cn", "function"],
        ] as const;

        for (const [subpath, exportName, expectedType] of subpaths) {
            const esmModule = await import(
                pathToFileURL(path.join(DIST_DIRECTORY, `${subpath}.js`)).href
            );
            const cjsModule = requireFromRoot(path.join(DIST_DIRECTORY, `${subpath}.cjs`));
            expect(typeof esmModule[exportName], `ESM ${subpath}`).toBe(expectedType);
            expect(typeof cjsModule[exportName], `CJS ${subpath}`).toBe(expectedType);
        }
    }, 15000);

    it("passes the package smoke validation, including npm pack contents and self-references", () => {
        const result = spawnSync(
            process.execPath,
            [path.join(ROOT_DIRECTORY, "scripts", "validate-package.js")],
            {
                cwd: ROOT_DIRECTORY,
                encoding: "utf8",
                timeout: 120000,
            },
        );

        expect(result.status, result.stderr || result.stdout).toBe(0);
        expect(result.stdout).toContain("Package smoke check passed");
    }, 120000);
});
