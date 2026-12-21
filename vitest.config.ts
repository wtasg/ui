import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
    plugins: [react()],
    test: {
        // Keep Vitest's default per-file isolation: several unit tests mutate
        // window.matchMedia and DOM globals, so sharing module state between
        // files can hide order-dependent leaks. Tests that do not use DOM APIs
        // opt into the node environment with `// @vitest-environment node` to
        // skip jsdom startup; tests/setup.ts guards its DOM mocks accordingly.
        environment: "jsdom",
        globals: true,
        globalSetup: ["./tests/global-setup.ts"],
        setupFiles: ["./tests/setup.ts"],
        include: ["tests/unit/**/*.test.ts", "tests/unit/**/*.test.tsx"],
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
    },
    resolve: {
        alias: {
            "@repo/ui": resolve(rootDirectory, "src/packages/ui/src"),
            "@wtasnorg/ui": resolve(rootDirectory, "src/packages/ui/src/index.ts"),
        },
        dedupe: ["react", "react-dom"],
    },
});
