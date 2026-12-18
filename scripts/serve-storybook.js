import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const rootDirectory = resolve(process.cwd(), "storybook-static");
const port = Number(process.env.PORT ?? 6006);
const host = process.env.HOST ?? "localhost";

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

const send = (response, statusCode, body, contentType = "text/plain; charset=utf-8") => {
    response.writeHead(statusCode, { "Content-Type": contentType });
    response.end(body);
};

const safeDecodePath = (pathname) => {
    try {
        return decodeURIComponent(pathname);
    } catch {
        return pathname;
    }
};

const resolveRequestPath = (requestUrl) => {
    const { pathname } = new URL(requestUrl, `http://${host}:${port}`);
    const decodedPath = safeDecodePath(pathname);
    const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
    const filePath = resolve(rootDirectory, normalize(relativePath));

    if (filePath !== rootDirectory && !filePath.startsWith(`${rootDirectory}${sep}`)) {
        return null;
    }

    return filePath;
};

try {
    const buildStats = await stat(join(rootDirectory, "index.html"));

    if (!buildStats.isFile()) {
        throw new Error("index.html is not a file");
    }
} catch {
    console.error("Storybook has not been built yet.");
    console.error("Run `npm run build-storybook` before starting the preview server.");
    process.exit(1);
}

const server = createServer(async (request, response) => {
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

server.listen(port, host, () => {
    console.log(`Serving storybook-static at http://${host}:${port}`);
});
