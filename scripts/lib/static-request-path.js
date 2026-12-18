import { normalize, resolve, sep } from "node:path";

export function safeDecodePath(pathname) {
    try {
        return decodeURIComponent(pathname);
    } catch {
        return pathname;
    }
}

export function resolveStaticRequestPath(
    requestUrl,
    { rootDirectory, host = "localhost", port = 6006 },
) {
    if (typeof requestUrl !== "string") {
        return null;
    }

    let pathname;

    try {
        ({ pathname } = new URL(requestUrl, `http://${host}:${port}`));
    } catch {
        return null;
    }

    const decodedPath = safeDecodePath(pathname);
    if (decodedPath.includes("\0")) {
        return null;
    }

    const relativePath = decodedPath === "/" ? "index.html" : decodedPath.replace(/^\/+/, "");
    const filePath = resolve(rootDirectory, normalize(relativePath));

    if (filePath !== rootDirectory && !filePath.startsWith(`${rootDirectory}${sep}`)) {
        return null;
    }

    return filePath;
}
