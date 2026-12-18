import path from "node:path";
import { describe, expect, it } from "vitest";
import {
    resolveStaticRequestPath,
    safeDecodePath,
} from "../../scripts/lib/static-request-path.js";

const rootDirectory = path.resolve("/tmp/storybook-static");
const options = { rootDirectory, host: "localhost", port: 6006 };

describe("Storybook static request path resolution", () => {
    it("resolves root, files, and nested paths inside the build directory", () => {
        expect(resolveStaticRequestPath("/", options)).toBe(
            path.join(rootDirectory, "index.html"),
        );
        expect(resolveStaticRequestPath("/iframe.html", options)).toBe(
            path.join(rootDirectory, "iframe.html"),
        );
        expect(resolveStaticRequestPath("/assets/index.js", options)).toBe(
            path.join(rootDirectory, "assets/index.js"),
        );
        expect(resolveStaticRequestPath("/assets/My%20File.js", options)).toBe(
            path.join(rootDirectory, "assets/My File.js"),
        );
    });

    it("rejects path traversal and null bytes", () => {
        expect(resolveStaticRequestPath("/..%2f..%2fetc/passwd", options)).toBeNull();
        expect(
            resolveStaticRequestPath("/assets/..%2f..%2f..%2fetc/passwd", options),
        ).toBeNull();
        // URL parsing collapses plain dot segments before decoding; encoded
        // separators are the traversal vector handled by the post-decode guard.
        expect(resolveStaticRequestPath("/%2e%2e/%2e%2e/etc/passwd", options)).toBe(
            path.join(rootDirectory, "etc/passwd"),
        );
        expect(resolveStaticRequestPath("/index.html%00.png", options)).toBeNull();
        expect(resolveStaticRequestPath("/%00", options)).toBeNull();
    });

    it("keeps malformed percent escapes inside the root instead of throwing", () => {
        expect(resolveStaticRequestPath("/%", options)).toBe(
            path.join(rootDirectory, "%"),
        );
        expect(resolveStaticRequestPath("/%E0%A4%A", options)).toBe(
            path.join(rootDirectory, "%E0%A4%A"),
        );
        expect(safeDecodePath("/%")).toBe("/%");
    });

    it("rejects invalid request URLs gracefully", () => {
        expect(resolveStaticRequestPath(null, options)).toBeNull();
        expect(resolveStaticRequestPath(undefined, options)).toBeNull();
        expect(resolveStaticRequestPath("http://[invalid", options)).toBeNull();
    });
});
