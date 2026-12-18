import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const rootDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
    plugins: [react()],
    test: {
        isolate: false,
        environment: "jsdom",
        globals: true,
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
            },
        },
    },
    resolve: {
        alias: {
            "@repo/ui": resolve(rootDirectory, "src/packages/ui/src"),
        },
        dedupe: ["react", "react-dom"],
    },
});
