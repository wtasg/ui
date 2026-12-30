import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogSourcePath = path.resolve(__dirname, "../../../docs/catalog.json");
const searchIndexSourcePath = path.resolve(__dirname, "../../../docs/api/v1/search-index.json");
const apiModulesDir = path.resolve(__dirname, "../../../docs/api/v1/modules");

/**
 * Serve and emit `docs/catalog.json` and `docs/api/v1/search-index.json` as static assets
 * instead of inlining large JSON payloads into the showcase JS entry bundle (#94, #88).
 * In dev mode, also serve `docs/api/v1/modules/*.json` so toolbar `.json` links work locally.
 */
function catalogAssetPlugin(): Plugin {
    return {
        name: "wtasg-catalog-asset",
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const urlPath = (req.url ?? "").split("?")[0];
                if (urlPath === "/ui/catalog.json" || urlPath === "/catalog.json") {
                    res.setHeader("Content-Type", "application/json; charset=utf-8");
                    fs.createReadStream(catalogSourcePath).pipe(res);
                    return;
                }
                if (
                    urlPath === "/ui/api/v1/search-index.json" ||
                    urlPath === "/api/v1/search-index.json"
                ) {
                    res.setHeader("Content-Type", "application/json; charset=utf-8");
                    fs.createReadStream(searchIndexSourcePath).pipe(res);
                    return;
                }
                const modulePrefix = urlPath.startsWith("/ui/api/v1/modules/")
                    ? "/ui/api/v1/modules/"
                    : urlPath.startsWith("/api/v1/modules/")
                      ? "/api/v1/modules/"
                      : null;
                if (modulePrefix) {
                    let fileName;
                    try {
                        fileName = decodeURIComponent(
                            path.basename(urlPath.slice(modulePrefix.length)),
                        );
                    } catch {
                        next();
                        return;
                    }
                    if (/^[A-Za-z0-9._-]+\.json$/.test(fileName)) {
                        const modulePath = path.join(apiModulesDir, fileName);
                        if (fs.existsSync(modulePath)) {
                            res.setHeader("Content-Type", "application/json; charset=utf-8");
                            fs.createReadStream(modulePath).pipe(res);
                            return;
                        }
                    }
                }
                next();
            });
        },
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "catalog.json",
                source: fs.readFileSync(catalogSourcePath, "utf-8"),
            });
            this.emitFile({
                type: "asset",
                fileName: "api/v1/search-index.json",
                source: fs.readFileSync(searchIndexSourcePath, "utf-8"),
            });
        },
    };
}

export default defineConfig({
    base: "/ui/",
    plugins: [react(), tailwindcss(), catalogAssetPlugin()],
    resolve: {
        alias: {
            "@wtasnorg/ui/styles.css": path.resolve(
                __dirname,
                "../../packages/ui/src/styles/globals.css",
            ),
            "@wtasnorg/ui/colors.css": path.resolve(
                __dirname,
                "../../packages/ui/src/styles/colors.generated.css",
            ),
            "@wtasnorg/ui": path.resolve(__dirname, "../../packages/ui/src/index.ts"),
            "@repo/ui": path.resolve(__dirname, "../../packages/ui/src"),
        },
    },
    server: {
        host: "127.0.0.1",
        port: 5173,
        strictPort: true,
    },
    build: {
        outDir: path.resolve(__dirname, "../../../io"),
        emptyOutDir: true,
    },
});
