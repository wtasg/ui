import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogSourcePath = path.resolve(__dirname, "../../../docs/catalog.json");

/**
 * Serve and emit `docs/catalog.json` as a static asset instead of inlining
 * the ~540 KB JSON payload into the showcase JS entry bundle (#94).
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
                next();
            });
        },
        generateBundle() {
            this.emitFile({
                type: "asset",
                fileName: "catalog.json",
                source: fs.readFileSync(catalogSourcePath, "utf-8"),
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
