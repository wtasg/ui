// @vitest-environment node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { request } from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
// @ts-expect-error - preview server tooling is plain ESM JavaScript
import {
    createStorybookPreviewServer,
    startStorybookPreviewServer,
} from "../../scripts/serve-storybook.js";

interface HttpResponse {
    status: number;
    headers: Record<string, string | string[] | undefined>;
    body: Buffer;
}

let tempRoot = "";
let siteRoot = "";
let server: ReturnType<typeof createStorybookPreviewServer>;
let serverPort = 0;

function requestPath(requestPath: string, port = serverPort): Promise<HttpResponse> {
    return new Promise((resolve, reject) => {
        const req = request(
            {
                host: "127.0.0.1",
                port,
                method: "GET",
                path: requestPath,
            },
            (response) => {
                const chunks: Buffer[] = [];
                response.on("data", (chunk: Buffer) => chunks.push(chunk));
                response.on("end", () => {
                    resolve({
                        status: response.statusCode ?? 0,
                        headers: response.headers,
                        body: Buffer.concat(chunks),
                    });
                });
            },
        );
        req.on("error", reject);
        req.end();
    });
}

describe("Storybook static preview server", () => {
    beforeAll(async () => {
        tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-preview-"));
        siteRoot = path.join(tempRoot, "storybook-static");
        fs.mkdirSync(path.join(siteRoot, "assets"), { recursive: true });
        fs.mkdirSync(path.join(siteRoot, "nested"), { recursive: true });
        fs.mkdirSync(path.join(siteRoot, "empty-dir"), { recursive: true });
        fs.writeFileSync(path.join(siteRoot, "index.html"), "<html>root index</html>");
        fs.writeFileSync(path.join(siteRoot, "nested", "index.html"), "nested index");
        fs.writeFileSync(path.join(siteRoot, "assets", "app.js"), "export const app = 1;");
        fs.writeFileSync(path.join(siteRoot, "assets", "data.json"), '{"ok":true}');
        fs.writeFileSync(path.join(siteRoot, "assets", "style.css"), "body { color: black; }");
        fs.writeFileSync(
            path.join(siteRoot, "assets", "unknown.bin"),
            Buffer.from([0x00, 0x01, 0x02]),
        );
        fs.writeFileSync(path.join(siteRoot, "not-a-dir"), "file");
        fs.writeFileSync(path.join(tempRoot, "secret.txt"), "secret");

        server = await startStorybookPreviewServer({
            rootDirectory: siteRoot,
            host: "127.0.0.1",
            port: 0,
        });
        const address = server.address();
        if (!address || typeof address === "string") {
            throw new Error("Preview server did not expose a TCP address.");
        }
        serverPort = address.port;
    });

    afterAll(async () => {
        if (server) {
            server.closeAllConnections?.();
            await new Promise<void>((resolve, reject) => {
                server.close((error) => (error ? reject(error) : resolve()));
            });
        }
        if (tempRoot) {
            fs.rmSync(tempRoot, { recursive: true, force: true });
        }
    });

    it("serves the root index, directory indexes, and typed assets with security headers", async () => {
        const root = await requestPath("/");
        expect(root.status).toBe(200);
        expect(root.body.toString()).toBe("<html>root index</html>");
        expect(root.headers["content-type"]).toBe("text/html; charset=utf-8");
        expect(root.headers["x-content-type-options"]).toBe("nosniff");
        expect(root.headers["referrer-policy"]).toBe("no-referrer");

        const nested = await requestPath("/nested");
        expect(nested.status).toBe(200);
        expect(nested.body.toString()).toBe("nested index");

        const script = await requestPath("/assets/app.js");
        expect(script.status).toBe(200);
        expect(script.headers["content-type"]).toBe("text/javascript; charset=utf-8");

        const json = await requestPath("/assets/data.json");
        expect(json.status).toBe(200);
        expect(json.headers["content-type"]).toBe("application/json; charset=utf-8");
        expect(json.body.toString()).toBe('{"ok":true}');

        const css = await requestPath("/assets/style.css");
        expect(css.status).toBe(200);
        expect(css.headers["content-type"]).toBe("text/css; charset=utf-8");

        const binary = await requestPath("/assets/unknown.bin");
        expect(binary.status).toBe(200);
        expect(binary.headers["content-type"]).toBe("application/octet-stream");
        expect(binary.body).toEqual(Buffer.from([0x00, 0x01, 0x02]));
    });

    it("returns 404 for missing files and directories without an index", async () => {
        expect((await requestPath("/missing.html")).status).toBe(404);
        expect((await requestPath("/empty-dir")).status).toBe(404);
    });

    it("returns 403 for traversal and null-byte paths", async () => {
        const traversal = await requestPath("/..%2fsecret.txt");
        expect(traversal.status).toBe(403);
        expect(traversal.body.toString()).toBe("Forbidden");

        const nullByte = await requestPath("/index.html%00.png");
        expect(nullByte.status).toBe(403);
    });

    it("returns 500 for unexpected filesystem errors", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
        try {
            const response = await requestPath("/not-a-dir/child");
            expect(response.status).toBe(500);
            expect(response.body.toString()).toBe("Internal server error");
            expect(consoleError).toHaveBeenCalled();
        } finally {
            consoleError.mockRestore();
        }
    });

    it("exits with a helpful message when the preview build is missing", () => {
        const emptyDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "wtasg-preview-empty-"));
        try {
            const scriptPath = path.resolve(
                path.dirname(fileURLToPath(import.meta.url)),
                "../../scripts/serve-storybook.js",
            );
            const result = spawnSync(process.execPath, [scriptPath], {
                cwd: emptyDirectory,
                encoding: "utf8",
                timeout: 15000,
            });

            expect(result.status).toBe(1);
            expect(result.stderr).toContain("Storybook has not been built yet.");
            expect(result.stderr).toContain("npm run build-storybook");
        } finally {
            fs.rmSync(emptyDirectory, { recursive: true, force: true });
        }
    });
});
