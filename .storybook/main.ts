import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import remarkGfm from "remark-gfm";
import { mergeConfig } from "vite";

const rootDirectory = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const config: StorybookConfig = {
    stories: [
        "../src/packages/ui/src/**/*.mdx",
        "../src/packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    ],
    addons: [
        {
            name: "@storybook/addon-docs",
            options: {
                mdxPluginOptions: {
                    mdxCompileOptions: {
                        remarkPlugins: [remarkGfm],
                    },
                },
            },
        },
        "@storybook/addon-a11y",
        "@storybook/addon-vitest",
    ],
    staticDirs: ["../imgs"],
    framework: {
        name: "@storybook/react-vite",
        options: {},
    },
    async viteFinal(viteConfig) {
        return mergeConfig(viteConfig, {
            plugins: [tailwindcss()],
            resolve: {
                alias: {
                    "@repo/ui": resolve(rootDirectory, "src/packages/ui/src"),
                },
            },
        });
    },
};

export default config;
