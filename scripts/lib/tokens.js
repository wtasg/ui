import fs from "node:fs";
import path from "node:path";
import { SRC_DIR } from "./public-api.js";

const GLOBALS_CSS_PATH = path.join(SRC_DIR, "styles", "globals.css");

function extractBlock(css, selector) {
    const start = css.indexOf(`${selector} {`);
    if (start === -1) {
        return "";
    }
    const bodyStart = start + selector.length + 2;
    const bodyEnd = css.indexOf("}", bodyStart);
    if (bodyEnd === -1) {
        return "";
    }
    return css.slice(bodyStart, bodyEnd);
}

function parseCustomProperties(block) {
    const entries = [];
    for (const line of block.split(/\r?\n/)) {
        const trimmed = line.trim();
        const match = /^(--[a-z0-9-]+)\s*:\s*([^;]+);/.exec(trimmed);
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
export function loadThemeTokens(cssPath = GLOBALS_CSS_PATH) {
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
    };
}
