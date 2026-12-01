import path from "node:path";
import { defineConfig } from "vitest/config";
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';

const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));
export default defineConfig({
  test: {
    isolate: false,
    environment: "jsdom",
    globals: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      reportsDirectory: "coverage",
      include: ["src/packages/ui/src/**/*.{ts,tsx}"]
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ["tests/unit/**/*.test.ts", "tests/unit/**/*.test.tsx"],
        }
      },
      {
        extends: true,
        plugins: [
          react(),
        ],
      }
    ]
  },
  resolve: {
    alias: {
      "@repo/ui": path.resolve(__dirname, "src/packages/ui/src"),
    },
    dedupe: ['react', 'react-dom']
  }
});