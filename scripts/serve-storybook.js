import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { resolveStaticRequestPath } from "./lib/static-request-path.js";

const DEFAULT_ROOT_DIRECTORY = resolve(process.cwd(), "storybook-static");
const ENTRY_PATH = pathToFileURL(process.argv[1] ?? "").href;

const contentTypes = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".ico": "image/x-icon",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".map": "application/json; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain; charset=utf-8",
    ".webmanifest": "application/manifest+json; charset=utf-8",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
};

function send(response, statusCode, body, contentType = "text/plain; charset=utf-8") {
    response.writeHead(statusCode, {
        "Content-Type": contentType,
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
    });
    response.end(body);
}

export function createStorybookPreviewServer({
    rootDirectory = DEFAULT_ROOT_DIRECTORY,
    host = "localhost",
    port = 6006,
} = {}) {
    const resolveRequestPath = (requestUrl) =>
        resolveStaticRequestPath(requestUrl, { rootDirectory, host, port });

    return createServer(async (request, response) => {
        const filePath = resolveRequestPath(request.url ?? "/");

        if (!filePath) {
            send(response, 403, "Forbidden");
            return;
        }

        try {
            const fileStats = await stat(filePath);

            if (fileStats.isDirectory()) {
                const indexFile = join(filePath, "index.html");
                const indexStats = await stat(indexFile);

                if (indexStats.isFile()) {
                    send(response, 200, await readFile(indexFile), contentTypes[".html"]);
                    return;
                }
            }

            if (!fileStats.isFile()) {
                send(response, 404, "Not found");
                return;
            }

            send(
                response,
                200,
                await readFile(filePath),
                contentTypes[extname(filePath).toLowerCase()] ?? "application/octet-stream",
            );
        } catch (error) {
            if (error?.code === "ENOENT") {
                send(response, 404, "Not found");
                return;
            }

            console.error(error);
            send(response, 500, "Internal server error");
        }
    });
}

export async function startStorybookPreviewServer(options = {}) {
    const host = options.host ?? "localhost";
    const port = options.port ?? 6006;
    const server = createStorybookPreviewServer({ ...options, host, port });

    await new Promise((resolvePromise, reject) => {
        server.once("error", reject);
        server.listen(port, host, () => {
            server.off("error", reject);
            resolvePromise();
        });
    });

    return server;
}

async function main() {
    try {
        const buildStats = await stat(join(DEFAULT_ROOT_DIRECTORY, "index.html"));

        if (!buildStats.isFile()) {
            throw new Error("index.html is not a file");
        }
    } catch {
        console.error("Storybook has not been built yet.");
        console.error("Run `npm run build-storybook` before starting the preview server.");
        process.exit(1);
    }

    const host = process.env.HOST ?? "localhost";
    const port = Number(process.env.PORT ?? 6006);
    await startStorybookPreviewServer({ rootDirectory: DEFAULT_ROOT_DIRECTORY, host, port });
    console.log(`Serving storybook-static at http://${host}:${port}`);
}

if (import.meta.url === ENTRY_PATH) {
    await main();
}
