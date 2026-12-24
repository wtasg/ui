// @vitest-environment node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
// @ts-expect-error - CLI script is plain ESM JavaScript
import { runCodemod, runDoctor, runList, runSearch, runSnippet } from "../../scripts/dx-cli.js";

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
    tempDirs.push(dir);
    return dir;
}

afterEach(() => {
    while (tempDirs.length > 0) {
        const dir = tempDirs.pop();
        if (dir) {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    }
});

describe("DX CLI (scripts/dx-cli.js)", () => {
    it("doctor passes on a valid fixture and catches missing peers / invalid subpaths", () => {
        const goodDir = makeTempDir("wtasg-doctor-good-");
        fs.writeFileSync(
            path.join(goodDir, "package.json"),
            JSON.stringify({
                dependencies: {
                    react: "^19.0.0",
                    "react-dom": "^19.0.0",
                    tailwindcss: "^4.1.0",
                },
            }),
        );
        fs.mkdirSync(path.join(goodDir, "src"), { recursive: true });
        fs.writeFileSync(
            path.join(goodDir, "src", "App.tsx"),
            'import "@wtasnorg/ui/styles.css";\nimport { Button } from "@wtasnorg/ui/primitives/Button";\nexport const A = () => <Button />;\n',
        );

        const goodReport = runDoctor(goodDir);
        expect(goodReport.ok).toBe(true);
        expect(goodReport.issues).toEqual([]);

        const badDir = makeTempDir("wtasg-doctor-bad-");
        fs.writeFileSync(
            path.join(badDir, "package.json"),
            JSON.stringify({
                dependencies: { react: "^17.0.0", tailwindcss: "^3.4.0" },
            }),
        );
        fs.mkdirSync(path.join(badDir, "src"), { recursive: true });
        fs.writeFileSync(
            path.join(badDir, "src", "App.tsx"),
            'import { Nope } from "@wtasnorg/ui/does-not-exist";\n',
        );

        const badReport = runDoctor(badDir);
        expect(badReport.ok).toBe(false);
        const messages = badReport.issues.map((i: { message: string }) => i.message).join("\n");
        expect(messages).toContain("react");
        expect(messages).toContain("tailwindcss");
        expect(messages).toContain("@wtasnorg/ui/does-not-exist");
        expect(messages).toContain("@wtasnorg/ui/styles.css");
    });

    it("lists, searches, and prints module/recipe snippets", () => {
        const listed = runList({ category: "auth" });
        expect(listed.moduleCount).toBeGreaterThan(0);
        expect(listed.modules.every((m: { category: string }) => m.category === "auth")).toBe(true);

        const searched = runSearch("fullWidth", { limit: 5 });
        expect(searched.count).toBeGreaterThan(0);
        expect(searched.results.some((r: { docName: string }) => r.docName === "Button")).toBe(
            true,
        );

        const modSnippet = runSnippet("Button");
        expect(modSnippet.ok).toBe(true);
        expect(modSnippet.kind).toBe("module");
        expect(modSnippet.importPath).toBe("@wtasnorg/ui/primitives/Button");

        const recipeSnippet = runSnippet("app-shell");
        expect(recipeSnippet.ok).toBe(true);
        expect(recipeSnippet.kind).toBe("recipe");
        expect(recipeSnippet.code).toContain("<AppShell");

        expect(runSnippet("DefinitelyMissing").ok).toBe(false);
    });

    it("supports codemod button-props in --dry-run mode and --json CLI output", () => {
        const dir = makeTempDir("wtasg-codemod-");
        const sampleFile = path.join(dir, "Sample.tsx");
        fs.writeFileSync(
            sampleFile,
            'import { Button } from "@wtasnorg/ui/primitives/Button";\nexport const El = () => <Button variant="destructive" radius="full">Delete</Button>;\n',
        );

        const codemodRes = runCodemod("button-props", sampleFile, { dryRun: true });
        expect(codemodRes.ok).toBe(true);
        expect(codemodRes.dryRun).toBe(true);
        // Dry-run must not mutate the file on disk
        expect(fs.readFileSync(sampleFile, "utf-8")).toContain('variant="destructive"');

        const cliPath = path.resolve(process.cwd(), "scripts/dx-cli.js");
        const proc = spawnSync(process.execPath, [cliPath, "snippet", "app-shell", "--json"], {
            encoding: "utf-8",
        });
        expect(proc.status).toBe(0);
        const parsed = JSON.parse(proc.stdout);
        expect(parsed.ok).toBe(true);
        expect(parsed.name).toBe("app-shell");
    });
});
