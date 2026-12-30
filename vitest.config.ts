import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

const sharedResolve = {
    alias: {
        "@repo/ui": resolve(rootDirectory, "src/packages/ui/src"),
        "@wtasnorg/ui/colors.css": resolve(
            rootDirectory,
            "src/packages/ui/src/styles/colors.generated.css",
        ),
        "@wtasnorg/ui": resolve(rootDirectory, "src/packages/ui/src/index.ts"),
    },
    dedupe: ["react", "react-dom"],
};

export default defineConfig({
    plugins: [react()],
    test: {
        // Keep Vitest's default per-file isolation: several unit tests mutate
        // window.matchMedia and DOM globals, so sharing module state between
        // files can hide order-dependent leaks.
        globals: true,
        globalSetup: ["./tests/global-setup.ts"],
        coverage: {
            provider: "v8",
            reporter: ["text", "html"],
            reportsDirectory: "coverage",
            include: ["src/packages/ui/src/**/*.{ts,tsx}"],
            exclude: ["src/packages/ui/src/**/*.stories.{ts,tsx}"],
            thresholds: {
                statements: 95,
                branches: 95,
                functions: 95,
                lines: 95,
                // The aggregate target hides regressions in a single file;
                // also enforce a floor for every source module.
                perFile: {
                    statements: 85,
                    branches: 55,
                    functions: 85,
                    lines: 85,
                },
            },
        },
        projects: [
            {
                extends: true,
                test: {
                    name: "unit-vm",
                    // Reuse jsdom once per worker while keeping per-file isolation.
                    pool: "vmThreads",
                    environment: "jsdom",
                    globals: true,
                    setupFiles: ["./tests/setup.ts"],
                    include: ["tests/unit/**/*.test.ts", "tests/unit/**/*.test.tsx"],
                    exclude: [
                        // Rolldown N-API rejects VM-realm Array instances.
                        "tests/unit/performance.test.ts",
                        // Stubs globalThis.window to undefined (non-configurable in vmThreads).
                        "tests/unit/usePanelState.test.ts",
                    ],
                },
            },
            {
                extends: true,
                test: {
                    name: "unit-forks",
                    pool: "forks",
                    environment: "jsdom",
                    globals: true,
                    setupFiles: ["./tests/setup.ts"],
                    include: ["tests/unit/performance.test.ts", "tests/unit/usePanelState.test.ts"],
                },
            },
        ],
    },
    resolve: sharedResolve,
});
