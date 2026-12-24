import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ROOT_DIR } from "./lib/public-api.js";
import { searchDocsIndex } from "./lib/docs-api.js";
import { resolveStaticRequestPath } from "./lib/static-request-path.js";

const ENTRY_PATH = fileURLToPath(import.meta.url);
const DEFAULT_API_DIR = path.join(ROOT_DIR, "docs", "api", "v1");

const CORS_HEADERS = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

function sendJson(res, statusCode, payload, method = "GET") {
    const body = `${JSON.stringify(payload, null, 2)}\n`;
    res.writeHead(statusCode, {
        ...CORS_HEADERS,
        "Content-Type": "application/json; charset=utf-8",
        "Content-Length": Buffer.byteLength(body),
    });
    if (method === "HEAD") {
        res.end();
        return;
    }
    res.end(body);
}

/**
 * Create a lightweight, zero-dependency HTTP server serving the static Docs API
 * (`docs/api/v1/*.json`) plus dynamic `GET /api/v1/search?q=...` filtering.
 */
export function createDocsApiServer({
    apiDir = DEFAULT_API_DIR,
    host = "127.0.0.1",
    port = 4174,
} = {}) {
    const resolvedApiDir = path.resolve(apiDir);
    const searchIndexPath = path.join(resolvedApiDir, "search-index.json");
    let cachedEntries = null;

    const getSearchEntries = () => {
        if (!cachedEntries) {
            const parsed = JSON.parse(fs.readFileSync(searchIndexPath, "utf-8"));
            cachedEntries = parsed.entries ?? [];
        }
        return cachedEntries;
    };

    return http.createServer((req, res) => {
        const method = req.method ?? "GET";
        if (method === "OPTIONS") {
            res.writeHead(204, CORS_HEADERS);
            res.end();
            return;
        }
        if (method !== "GET" && method !== "HEAD") {
            sendJson(res, 405, { error: "Method not allowed" }, method);
            return;
        }

        let url;
        try {
            url = new URL(req.url ?? "/", `http://${host}:${port}`);
        } catch {
            sendJson(res, 400, { error: "Invalid request URL" }, method);
            return;
        }

        if (url.pathname === "/api/v1/search") {
            try {
                const results = searchDocsIndex(getSearchEntries(), {
                    q: url.searchParams.get("q") ?? "",
                    category: url.searchParams.get("category") ?? "",
                    status: url.searchParams.get("status") ?? "",
                    limit: url.searchParams.get("limit") ?? 25,
                });
                sendJson(res, 200, { count: results.length, results }, method);
            } catch {
                sendJson(res, 500, { error: "Search index unavailable" }, method);
            }
            return;
        }

        if (!url.pathname.startsWith("/api/v1/")) {
            sendJson(res, 404, { error: "Not found" }, method);
            return;
        }

        const relativeRequestPath = url.pathname.slice("/api/v1/".length);
        const filePath = resolveStaticRequestPath(`/${relativeRequestPath}`, {
            rootDirectory: resolvedApiDir,
            host,
            port,
        });

        if (!filePath || !filePath.endsWith(".json") || !fs.existsSync(filePath)) {
            sendJson(res, 404, { error: "Not found" }, method);
            return;
        }

        const body = fs.readFileSync(filePath);
        res.writeHead(200, {
            ...CORS_HEADERS,
            "Content-Type": "application/json; charset=utf-8",
            "Content-Length": body.byteLength,
        });
        if (method === "HEAD") {
            res.end();
            return;
        }
        res.end(body);
    });
}

function main() {
    const port = Number(process.env.PORT) || 4174;
    const host = process.env.HOST || "127.0.0.1";
    if (!fs.existsSync(DEFAULT_API_DIR)) {
        console.error("docs/api/v1/ does not exist. Run `npm run build:docs` first.");
        process.exit(1);
    }

    const server = createDocsApiServer({ apiDir: DEFAULT_API_DIR, host, port });
    server.listen(port, host, () => {
        console.log(`Docs API server listening at http://${host}:${port}/api/v1/index.json`);
    });
}

if (process.argv[1] && path.resolve(process.argv[1]) === ENTRY_PATH) {
    main();
}
