#!/usr/bin/env node
/**
 * generate-color-palette.mjs
 *
 * Derives the @wtasnorg/ui design-token color palette from
 * src/packages/ui/src/styles/palette.json:
 *
 *   - 16 base colors defined as OKLCH anchors (500 = anchor)
 *   - 5 lightness steps per color: 100 / 300 / 500 / 700 / 900
 *   - 5 semantic roles per color: soft, border, outline, text
 *     (solid = the step ramp itself)
 *
 * Why build-time instead of runtime oklch() lightness tweaks: browsers do
 * not implement gamut mapping for `oklch(from ...)` / `oklab(from ...)`
 * interpolation, so runtime L-tweaking produces unpredictable out-of-gamut
 * colors. This script precomputes everything with proper chroma tapering
 * and sRGB gamut mapping, and emits static oklch() values (see the
 * Modern Web Guidance "color" guide: prefer predefined tokens).
 *
 * Usage:
 *   node scripts/generate-color-palette.mjs                 # dry-run: print to stdout
 *   node scripts/generate-color-palette.mjs --dry-run       # explicit dry-run (default)
 *   node scripts/generate-color-palette.mjs --execute       # write the CSS file
 *   node scripts/generate-color-palette.mjs --execute --out <path>
 *   node scripts/generate-color-palette.mjs --execute --palette <path> --local <path>
 *
 * Repo script convention: --dry-run is the default; mutations happen only
 * under an explicit --execute. --dry-run and --execute are mutually exclusive.
 *
 * An optional palette.local.json (default: next to palette.json) is deep-
 * merged over palette.json so consumers can override individual colors or
 * the global neutral tint without editing library files. Full override
 * workflow is tracked in #104; basic name-based merge lives here.
 *
 * This module also exports its color math (oklchToLinearRgb, maxChroma,
 * relativeLuminance, contrast, buildPalette, ...) for the WCAG test suite
 * tracked in #105.
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const STYLES_DIR = resolve(ROOT, "src/packages/ui/src/styles");
const DEFAULT_PALETTE = resolve(STYLES_DIR, "palette.json");
const DEFAULT_LOCAL = resolve(STYLES_DIR, "palette.local.json");
const DEFAULT_OUT = resolve(STYLES_DIR, "colors.generated.css");

export const SUPPORTED_STEPS = [100, 300, 500, 700, 900];
const GAMUT_TOL = 0.001; // linear-RGB tolerance for gamut checks
const EMIT_CHROMA_MARGIN = 0.99; // emitted chroma = min(target, maxChroma * margin)

// ---------------------------------------------------------------------------
// Color math (OKLab/OKLCH <-> linear sRGB, WCAG luminance/contrast)
// Matrices: Björn Ottosson's OKLab (https://bottosson.github.io/posts/oklab/)
// ---------------------------------------------------------------------------

/** Convert OKLCH (L 0..1, C >= 0, H degrees) to LINEAR sRGB (may be out of [0,1]). */
export function oklchToLinearRgb(L, C, H) {
    const hRad = (((H % 360) + 360) % 360) * (Math.PI / 180);
    const a = C * Math.cos(hRad);
    const b = C * Math.sin(hRad);

    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.291485548 * b;

    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;

    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
}

/** True if linear RGB is inside (or barely outside) the sRGB gamut. */
export function inGamut(rgb) {
    return rgb.every((c) => c >= -GAMUT_TOL && c <= 1 + GAMUT_TOL);
}

/**
 * Maximum in-gamut chroma for a given (L, H) via binary search along the
 * chroma ray (gamut membership is monotone in C for fixed L, H).
 */
export function maxChroma(L, H) {
    let lo = 0;
    let hi = 0.4;
    for (let i = 0; i < 40; i += 1) {
        const mid = (lo + hi) / 2;
        if (inGamut(oklchToLinearRgb(L, mid, H))) lo = mid;
        else hi = mid;
    }
    return lo;
}

/** WCAG 2.x relative luminance of an OKLCH color (channels clamped to [0,1]). */
export function relativeLuminance(L, C, H) {
    const [r, g, b] = oklchToLinearRgb(L, C, H).map((c) => Math.min(1, Math.max(0, c)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of an OKLCH color against pure white (#fff). */
export function contrastVsWhite(L, C, H) {
    return 1.05 / (relativeLuminance(L, C, H) + 0.05);
}

/** WCAG contrast ratio of an OKLCH color against pure black (#000). */
export function contrastVsBlack(L, C, H) {
    return (relativeLuminance(L, C, H) + 0.05) / 0.05;
}

/**
 * Binary-search the OKLCH lightness that yields a target relative luminance
 * (luminance is monotone in L for fixed C, H). `chromaOf(L)` derives chroma
 * from L (e.g. gamut-clamped); defaults to 0 (achromatic). Never default to
 * using L as C — that is wildly out of sRGB gamut.
 */
export function lightnessForLuminance(targetY, H, chromaOf = () => 0) {
    let lo = 0.005;
    let hi = 0.995;
    for (let i = 0; i < 60; i += 1) {
        const mid = (lo + hi) / 2;
        const c = typeof chromaOf === "function" ? chromaOf(mid) : chromaOf;
        if (relativeLuminance(mid, c, H) < targetY) lo = mid;
        else hi = mid;
    }
    return (lo + hi) / 2;
}

// ---------------------------------------------------------------------------
// Palette loading & neutral tint resolution
// ---------------------------------------------------------------------------

export function loadPalette(palettePath, localPath, { requireLocal = false } = {}) {
    const base = JSON.parse(readFileSync(palettePath, "utf8"));
    let merged = base;
    if (localPath && existsSync(localPath)) {
        const local = JSON.parse(readFileSync(localPath, "utf8"));
        merged = mergePalette(base, local);
    } else if (requireLocal && localPath) {
        // An explicit --local path must exist; only the implicit default may
        // be silently absent.
        throw new Error(`palette: explicit local override file not found: ${localPath}`);
    }
    return normalizePalette(merged);
}

/** Deep-merge a local override file over the base palette (name-keyed colors). */
export function mergePalette(base, local) {
    const colors = [...base.colors];
    for (const override of local.colors ?? []) {
        const idx = colors.findIndex((c) => c.name === override.name);
        if (idx >= 0) colors[idx] = { ...colors[idx], ...override };
        else colors.push(override);
    }
    return { ...base, ...local, colors, tint: { ...base.tint, ...(local.tint ?? {}) } };
}

/** Resolve each color entry to a concrete { name, L, C, H, neutral } base. */
export function normalizePalette(palette) {
    const tint = palette.tint ?? { hue: 255, chroma: 0.008 };
    // palette.json's "steps" field is the declared scale; only the default
    // scale is supported (derivation targets are tuned for it), so anything
    // else fails fast instead of being silently ignored.
    const steps = palette.steps ?? SUPPORTED_STEPS;
    if (steps.length !== SUPPORTED_STEPS.length || steps.some((s, i) => s !== SUPPORTED_STEPS[i])) {
        throw new Error(
            `palette: unsupported step scale ${JSON.stringify(steps)}; only ${JSON.stringify(SUPPORTED_STEPS)} is supported`,
        );
    }
    const names = new Set();
    for (const entry of palette.colors ?? []) {
        if (names.has(entry.name)) throw new Error(`palette: duplicate color name "${entry.name}"`);
        names.add(entry.name);
    }
    const colors = (palette.colors ?? []).map((entry) => {
        const [l, c, h] = entry.oklch ?? [];
        if (typeof l !== "number") {
            throw new Error(`palette: color "${entry.name}" is missing an OKLCH lightness value`);
        }
        if (entry.neutral) {
            // Neutrals inherit the global tint hue/chroma (scaled by tintScale)
            // unless they specify their own.
            return {
                name: entry.name,
                neutral: true,
                L: l,
                C: typeof c === "number" ? c : tint.chroma * (entry.tintScale ?? 1),
                H: typeof h === "number" ? h : tint.hue,
            };
        }
        if (typeof c !== "number" || typeof h !== "number") {
            throw new Error(
                `palette: non-neutral color "${entry.name}" needs full oklch [L, C, H]`,
            );
        }
        return { name: entry.name, neutral: false, L: l, C: c, H: h };
    });
    return { ...palette, tint, steps, colors };
}

// ---------------------------------------------------------------------------
// Light-mode derivation (steps + roles). Dark/HC modes land in #104.
// ---------------------------------------------------------------------------

/** Perceptual lightness targets for the 5 steps; 500 is the base anchor. */
export function stepLightness(L0, step) {
    switch (step) {
        case 100:
            return L0 + (1 - L0) * 0.85;
        case 300:
            return L0 + (1 - L0) * 0.45;
        case 500:
            return L0;
        case 700:
            return L0 * 0.62;
        case 900:
            return L0 * 0.38;
        default:
            throw new Error(`unknown step ${step}`);
    }
}

/** Chroma targets per step: tints desaturate, darks stay rich, all gamut-clamped. */
export function stepChroma(C0, cMax, step) {
    switch (step) {
        case 100:
            return Math.min(C0 * 0.22, cMax * 0.45);
        case 300:
            return Math.min(C0 * 0.55, cMax * 0.75);
        case 500:
            return Math.min(C0, cMax);
        case 700:
            return Math.min(C0 * 0.92, cMax * 0.92);
        case 900:
            return Math.min(C0 * 0.75, cMax * 0.85);
        default:
            throw new Error(`unknown step ${step}`);
    }
}

/** soft role: pale tinted background (~10% color over white). */
export function softRole(L0, C0, H) {
    const L = L0 + (1 - L0) * 0.9;
    const cMax = maxChroma(L, H);
    return { L, C: Math.min(C0 * 0.15, cMax * 0.3 * EMIT_CHROMA_MARGIN), H };
}

/**
 * border/outline roles: hairline / focus-ring color with >= 3:1 contrast
 * against white. Starts from the step-700 candidate and only darkens when
 * it fails, so dark families keep their character. `targetRatio` adds head-
 * room (border 3.2, outline 3.5). Chroma caps at C0 * 0.92 in both branches
 * (lines are slightly desaturated).
 *
 * NOTE: with the current palette every color's step-700 candidate already
 * clears 3.5:1, so border and outline emit identical values — they are
 * semantic aliases today; #104 differentiates outline (e.g. visibility on
 * dark surfaces).
 */
export function lineRole(L0, C0, H, targetRatio) {
    const targetY = 1.05 / targetRatio - 0.05;
    const cap = (l) => Math.min(C0 * 0.92, maxChroma(l, H) * EMIT_CHROMA_MARGIN);
    let L = L0 * 0.62;
    let C = cap(L);
    if (relativeLuminance(L, C, H) <= targetY) return { L, C, H };
    L = lightnessForLuminance(targetY, H, cap);
    return { L, C: cap(L), H };
}

/**
 * text role: contrast-clamped foreground variant readable as text on ANY
 * surface — >= 4.5:1 against white AND black. That pins relative luminance
 * to the narrow band [0.175, 0.1833]; we target its midpoint (~0.179) and
 * keep hue with gamut-clamped chroma. Consequence (by design): the text
 * role of light families (white/silver/yellow) lands on a mid-tone of the
 * same hue rather than staying pale.
 */
export function textRole(C0, H) {
    const targetY = 0.179;
    const L = lightnessForLuminance(targetY, H, (l) =>
        Math.min(C0, maxChroma(l, H) * EMIT_CHROMA_MARGIN),
    );
    return { L, C: Math.min(C0, maxChroma(L, H) * EMIT_CHROMA_MARGIN), H };
}

// ---------------------------------------------------------------------------
// Palette build + CSS emission
// ---------------------------------------------------------------------------

const fmt = (v) => Number(v.toFixed(4));
const oklch = (L, C, H) => `oklch(${fmt(L)} ${fmt(C)} ${fmt(H)})`;

/**
 * Build the full light-mode token set. Returns:
 *   { tint, steps, colors: [{ name, neutral, base, steps: {...}, roles: {...} }] }
 * Throws on out-of-gamut base anchors (fix palette.json — 500 must equal the
 * anchor exactly, so anchors must be valid sRGB colors).
 */
export function buildPalette(palette) {
    const steps = palette.steps ?? SUPPORTED_STEPS;
    const colors = palette.colors.map((color) => {
        const { name, neutral, L: L0, C: C0, H: H0 } = color;
        if (!inGamut(oklchToLinearRgb(L0, C0, H0))) {
            const cMax = maxChroma(L0, H0);
            throw new Error(
                `palette: base anchor for "${name}" (oklch(${L0} ${C0} ${H0})) is outside the sRGB gamut; ` +
                    `lower its chroma to <= ${fmt(cMax)}`,
            );
        }
        const cMax500 = maxChroma(L0, H0);
        const stepValues = {};
        for (const step of steps) {
            const L = stepLightness(L0, step);
            const C = step === 500 ? Math.min(C0, cMax500) : stepChroma(C0, maxChroma(L, H0), step);
            stepValues[step] = { L, C: C * (step === 500 ? 1 : EMIT_CHROMA_MARGIN), H: H0 };
        }
        return {
            name,
            neutral,
            base: { L: L0, C: C0, H: H0 },
            steps: stepValues,
            roles: {
                soft: softRole(L0, C0, H0),
                border: lineRole(L0, C0, H0, 3.2),
                outline: lineRole(L0, C0, H0, 3.5),
                text: textRole(C0, H0),
            },
        };
    });
    return { tint: palette.tint, steps, colors };
}

/** Render the generated CSS document (deterministic — no timestamps). */
export function renderCss(built) {
    const lines = [
        "/* GENERATED FILE — DO NOT EDIT.",
        " * Source: src/packages/ui/src/styles/palette.json (+ optional palette.local.json)",
        " * Regenerate: npm run generate:colors -- --execute",
        " * (dry-run by default; see scripts/generate-color-palette.mjs --help)",
        " */",
        "",
        ":root {",
        "    /* Neutral tint config — consumed by scripts/generate-color-palette.mjs.",
        "     Change values in palette.json (or palette.local.json) and re-run the",
        "     generator; these vars document the active configuration. */",
        `    --palette-tint-hue: ${fmt(built.tint.hue)};`,
        `    --palette-tint-chroma: ${fmt(built.tint.chroma)};`,
        "",
    ];
    built.colors.forEach((color, i) => {
        if (i > 0) lines.push("");
        lines.push(`    /* ${color.name}${color.neutral ? " (neutral, tinted)" : ""} */`);
        for (const step of built.steps) {
            const { L, C, H } = color.steps[step];
            lines.push(`    --color-${color.name}-${step}: ${oklch(L, C, H)};`);
        }
        for (const role of ["soft", "border", "outline", "text"]) {
            const { L, C, H } = color.roles[role];
            lines.push(`    --color-${color.name}-${role}: ${oklch(L, C, H)};`);
        }
    });
    lines.push("}");
    lines.push("");
    return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Self-checks (run in every mode; non-zero exit on failure)
// ---------------------------------------------------------------------------

export function validate(built) {
    const problems = [];
    // Validate the ROUNDED values actually emitted to CSS (fmt()), not the
    // internal floats, so checked == shipped.
    const rounded = ({ L, C, H }) => ({ L: fmt(L), C: fmt(C), H: fmt(H) });
    for (const color of built.colors) {
        let prevL = Infinity;
        for (const step of built.steps) {
            const { L, C, H } = color.steps[step];
            if (!inGamut(oklchToLinearRgb(L, C, H)))
                problems.push(`${color.name}-${step}: out of sRGB gamut`);
            if (L >= prevL)
                problems.push(`${color.name}-${step}: lightness not decreasing (${L} >= ${prevL})`);
            prevL = L;
        }
        for (const role of ["soft", "border", "outline", "text"]) {
            const r = rounded(color.roles[role]);
            if (!inGamut(oklchToLinearRgb(r.L, r.C, r.H)))
                problems.push(`${color.name}-${role}: rounded value out of sRGB gamut`);
        }
        const border = rounded(color.roles.border);
        const outline = rounded(color.roles.outline);
        const text = rounded(color.roles.text);
        if (contrastVsWhite(border.L, border.C, border.H) < 3)
            problems.push(`${color.name}-border: < 3:1 vs white`);
        if (contrastVsWhite(outline.L, outline.C, outline.H) < 3)
            problems.push(`${color.name}-outline: < 3:1 vs white`);
        if (contrastVsWhite(text.L, text.C, text.H) < 4.5)
            problems.push(`${color.name}-text: < 4.5:1 vs white`);
        if (contrastVsBlack(text.L, text.C, text.H) < 4.5)
            problems.push(`${color.name}-text: < 4.5:1 vs black`);
    }
    return problems;
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

/** Read a flag's value, failing fast on a missing value or a following flag. */
function takeFlagValue(argv, i, flag) {
    const value = argv[i];
    if (value === undefined) throw new Error(`${flag} requires a value`);
    if (value.startsWith("--"))
        throw new Error(`${flag} requires a value (got another flag: ${value})`);
    return value;
}

function parseArgs(argv) {
    const opts = {
        execute: false,
        dryRun: false,
        palette: DEFAULT_PALETTE,
        local: DEFAULT_LOCAL,
        out: DEFAULT_OUT,
        localExplicit: false,
    };
    for (let i = 0; i < argv.length; i += 1) {
        const arg = argv[i];
        if (arg === "--execute") opts.execute = true;
        else if (arg === "--dry-run") opts.dryRun = true;
        else if (arg === "--palette") {
            i += 1;
            opts.palette = resolve(takeFlagValue(argv, i, arg));
        } else if (arg === "--local") {
            i += 1;
            opts.local = resolve(takeFlagValue(argv, i, arg));
            opts.localExplicit = true;
        } else if (arg === "--out") {
            i += 1;
            opts.out = resolve(takeFlagValue(argv, i, arg));
        } else if (arg === "--help" || arg === "-h") {
            process.stdout.write(
                "Usage: node scripts/generate-color-palette.mjs [--dry-run | --execute] [--palette <file>] [--local <file>] [--out <file>]\n" +
                    "  (default) --dry-run  print generated CSS to stdout, change nothing\n" +
                    "  --execute            write the CSS file (mutates the repo)\n",
            );
            process.exit(0);
        } else throw new Error(`unknown argument: ${arg}`);
    }
    if (opts.execute && opts.dryRun)
        throw new Error("--dry-run and --execute are mutually exclusive");
    return opts;
}

function main() {
    const opts = parseArgs(process.argv.slice(2));
    const palette = loadPalette(opts.palette, opts.local, {
        requireLocal: opts.localExplicit === true,
    });
    const built = buildPalette(palette);
    const css = renderCss(built);

    const problems = validate(built);
    if (problems.length > 0) {
        process.stderr.write(
            `generate-color-palette: validation failed:\n${problems.map((p) => `  - ${p}`).join("\n")}\n`,
        );
        process.exit(1);
    }

    const tokenCount = built.colors.length * (built.steps.length + 4);
    if (opts.execute) {
        writeFileSync(opts.out, css, "utf8");
        process.stdout.write(
            `generate-color-palette: wrote ${tokenCount} tokens (${built.colors.length} colors x ${built.steps.length + 4}) to ${opts.out}\n`,
        );
    } else {
        process.stdout.write(css);
        process.stderr.write(
            `generate-color-palette: dry-run — ${tokenCount} tokens validated; re-run with --execute to write ${opts.out}\n`,
        );
    }
}

const invokedDirectly =
    process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) main();
