import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_GLOBALS_CSS_PATH = path.resolve(
    __dirname,
    "../../src/packages/ui/src/styles/globals.css",
);
const DEFAULT_PRESETS_PATH = path.resolve(
    __dirname,
    "../../src/packages/ui/src/theming/presets.json",
);

function extractBlock(css, selector) {
    let searchFrom = 0;
    while (searchFrom < css.length) {
        const start = css.indexOf(selector, searchFrom);
        if (start === -1) {
            return "";
        }
        let cursor = start + selector.length;
        while (cursor < css.length && /\s/.test(css[cursor])) {
            cursor += 1;
        }
        if (css[cursor] === "{") {
            const bodyStart = cursor + 1;
            const bodyEnd = css.indexOf("}", bodyStart);
            return bodyEnd === -1 ? "" : css.slice(bodyStart, bodyEnd);
        }
        searchFrom = start + selector.length;
    }
    return "";
}

function parseCustomProperties(block) {
    const entries = [];
    for (const line of block.split(/\r?\n/)) {
        const trimmed = line.trim();
        const match = /^(--[a-z0-9-]+)\s*:\s*([^;]+);?$/.exec(trimmed);
        if (match) {
            entries.push([match[1], match[2].trim()]);
        }
    }
    return Object.fromEntries(entries);
}

/**
 * Extract design tokens directly from `src/packages/ui/src/styles/globals.css`
 * using linear block/line parsing so catalog metadata never drifts from CSS.
 */
export function loadThemeTokens(cssPath = DEFAULT_GLOBALS_CSS_PATH) {
    const css = fs.readFileSync(cssPath, "utf-8");

    const light = parseCustomProperties(extractBlock(css, ":root"));
    const dark = parseCustomProperties(extractBlock(css, '[data-theme="dark"]'));
    const highContrast = parseCustomProperties(extractBlock(css, '[data-contrast="high"]'));
    const darkHighContrast = parseCustomProperties(
        extractBlock(css, '[data-theme="dark"][data-contrast="high"]'),
    );
    const semanticColors = parseCustomProperties(extractBlock(css, "@theme inline"));
    const themeBlock = parseCustomProperties(extractBlock(css, "@theme"));

    const primary = {};
    const accent = {};
    const shadows = {};
    const animations = {};

    for (const [name, value] of Object.entries(themeBlock)) {
        if (name.startsWith("--color-primary-")) {
            primary[name] = value;
        } else if (name.startsWith("--color-accent-")) {
            accent[name] = value;
        } else if (name.startsWith("--shadow-")) {
            shadows[name] = value;
        } else if (name.startsWith("--animate-")) {
            animations[name] = value;
        }
    }

    const presets = fs.existsSync(DEFAULT_PRESETS_PATH)
        ? JSON.parse(fs.readFileSync(DEFAULT_PRESETS_PATH, "utf-8"))
        : [];

    return {
        source: "src/packages/ui/src/styles/globals.css",
        modes: {
            light,
            dark,
            highContrast,
            darkHighContrast,
        },
        semanticColors,
        palette: {
            primary,
            accent,
        },
        shadows,
        animations,
        presets,
    };
}

/**
 * Extract design tokens referenced by a module's source text, covering both
 * literal `var(--...)` usages and Tailwind v4 semantic utility classes
 * derived from `globals.css`.
 */
export function extractUsedTokens(sourceText, themeTokens) {
    const tokens = new Set();

    for (const match of sourceText.matchAll(
        /var\(\s*(--(?:ui|color|shadow|animate)-[a-z0-9-]+)\s*[,)]/g,
    )) {
        tokens.add(match[1]);
    }

    const colorNames = new Set([
        ...Object.keys(themeTokens.semanticColors ?? {}),
        ...Object.keys(themeTokens.palette?.primary ?? {}),
        ...Object.keys(themeTokens.palette?.accent ?? {}),
    ]);
    for (const match of sourceText.matchAll(
        /(?:bg|text|border|ring|outline|fill|stroke|from|via|to|divide|placeholder)-([a-z][a-z0-9-]*)/g,
    )) {
        const cssVar = `--color-${match[1]}`;
        if (!colorNames.has(cssVar)) {
            continue;
        }
        if (cssVar.startsWith("--color-ui-")) {
            const uiToken = `--ui-color-${cssVar.slice("--color-ui-".length)}`;
            if (themeTokens.semanticColors?.[cssVar] === `var(${uiToken})`) {
                tokens.add(uiToken);
                continue;
            }
        }
        tokens.add(cssVar);
    }

    const shadowNames = new Set(Object.keys(themeTokens.shadows ?? {}));
    for (const match of sourceText.matchAll(/\bshadow-([a-z][a-z0-9-]*)\b/g)) {
        const cssVar = `--shadow-${match[1]}`;
        if (shadowNames.has(cssVar)) {
            tokens.add(cssVar);
        }
    }

    const animationNames = new Set(Object.keys(themeTokens.animations ?? {}));
    for (const match of sourceText.matchAll(/\banimate-([a-z][a-z0-9-]*)\b/g)) {
        const cssVar = `--animate-${match[1]}`;
        if (animationNames.has(cssVar)) {
            tokens.add(cssVar);
        }
    }

    return [...tokens].sort();
}
