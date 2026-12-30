#!/usr/bin/env node
/**
 * generate-color-palette.mjs
 *
 * Derives the @wtasnorg/ui design-token color palette from
 * src/packages/ui/src/styles/palette.json:
 *
 *   - 16 base colors defined as OKLCH anchors (500 = anchor)
 *   - 5 lightness steps per color: 100 / 300 / 500 / 700 / 900
 *   - 4 explicit role tokens per color: soft, border, outline, text
 *     (the solid role IS the step ramp itself — see palette.json)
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
 * Theme modes (4 blocks, identical token names — components adapt
 * automatically when ThemeProvider flips data-theme / data-contrast):
 *   :root                                 light (default)
 *   [data-theme="dark"]                   dark — full ramp re-anchored
 *   [data-contrast="high"]                high contrast (light)
 *   [data-theme="dark"][data-contrast="high"]  dark + high contrast
 * Dark mode mirrors the ramp around the anchor (100 = deep surface tint,
 * 900 = bright text step; 500 stays the brand anchor). Dark roles clamp
 * against #171717 (the stricter of the two dark surfaces in globals.css);
 * light roles clamp against white/black. HC mode strengthens role clamps
 * (border 4.5:1, outline 5.5:1, full chroma, soft → near-surface wash).
 *
 * Consumer override workflow:
 *   1. Create src/packages/ui/src/styles/palette.local.json (gitignored).
 *   2. Override colors by name (deep merge per color; the `tint` block
 *      merges key-by-key, so you can override just `chroma`), e.g.:
 *      { "tint": { "hue": 255, "chroma": 0.01 },
 *        "colors": [ { "name": "red", "oklch": [0.58, 0.19, 25] } ] }
 *   3. Re-run: npm run generate:colors -- --execute. NOTE: the committed
 *      default writes the library's colors.generated.css; when running from
 *      a vendored/consumer copy, pass --out <your stylesheet> so you never
 *      touch library files (shipping the generator with the package is
 *      tracked in #107).
 *   4. Drift check: npm run generate:colors (dry-run) piped/diffed against
 *      the committed colors.generated.css must be byte-identical.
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
const PACKAGED_PALETTE = resolve(HERE, "palette.json");
const IS_REPO = existsSync(resolve(STYLES_DIR, "palette.json"));
const DEFAULT_PALETTE = IS_REPO ? resolve(STYLES_DIR, "palette.json") : PACKAGED_PALETTE;
const DEFAULT_LOCAL = IS_REPO
    ? resolve(STYLES_DIR, "palette.local.json")
    : resolve(process.cwd(), "palette.local.json");
const DEFAULT_OUT = IS_REPO
    ? resolve(STYLES_DIR, "colors.generated.css")
    : resolve(process.cwd(), "colors.generated.css");

export const SUPPORTED_STEPS = [100, 300, 500, 700, 900];
// Effectively strict gamut tolerance (float noise only). Emitted values go
// through EMIT_CHROMA_MARGIN (0.99 of maxChroma) and validate() re-checks
// the ROUNDED values, so shipped tokens are strictly inside sRGB.
const GAMUT_TOL = 1e-9;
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
// Memoized: the same (L, H) pairs are queried repeatedly across steps,
// roles, and modes (and by the #105 test suite); the binary search is the
// hot path. Bounded size — safe even if maxChroma becomes a long-lived
// public API fed arbitrary values.
const maxChromaCache = new Map();
const MAX_CHROMA_CACHE_SIZE = 10_000;

export function maxChroma(L, H) {
    const key = `${L}|${H}`;
    const cached = maxChromaCache.get(key);
    if (cached !== undefined) return cached;
    if (maxChromaCache.size >= MAX_CHROMA_CACHE_SIZE) maxChromaCache.clear();
    let lo = 0;
    let hi = 0.4;
    // 28 iterations resolve chroma to ~1.5e-9 — far past the 4-decimal
    // emission precision, and keeps the #105 suite fast.
    for (let i = 0; i < 28; i += 1) {
        const mid = (lo + hi) / 2;
        if (inGamut(oklchToLinearRgb(L, mid, H))) lo = mid;
        else hi = mid;
    }
    maxChromaCache.set(key, lo);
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

/** WCAG contrast ratio between two relative luminances. */
export function contrastVsLuminance(y1, y2) {
    const hi = Math.max(y1, y2);
    const lo = Math.min(y1, y2);
    return (hi + 0.05) / (lo + 0.05);
}

// Dark-mode reference surfaces — mirrors --ui-background / --ui-surface in
// src/packages/ui/src/styles/globals.css. Keep in sync (drift check could
// live in #105/#106). #171717 has the HIGHER luminance, so it is the
// STRICTER reference for light-on-dark contrast.
export const DARK_BG_HEX = "#0a0a0a";
export const DARK_SURFACE_HEX = "#171717";

function srgbChannelToLinear(channel255) {
    const s = channel255 / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
}

/** WCAG relative luminance of a #rrggbb hex color. */
export function hexToLuminance(hex) {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
    if (!m) throw new Error(`invalid hex color: ${hex}`);
    const [r, g, b] = [m[1], m[2], m[3]].map((h) => srgbChannelToLinear(parseInt(h, 16)));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const DARK_SURFACE_Y = hexToLuminance(DARK_SURFACE_HEX);
export const DARK_BG_Y = hexToLuminance(DARK_BG_HEX);
// Dark-mode text target: aim for 4.7:1 against the stricter dark surface
// (#171717) so every dark-mode text token keeps margin over the 4.5:1 floor.
// (Passing vs #171717 implies passing vs #0a0a0a and pure black.)
export const DARK_TEXT_TARGET_Y = 4.7 * (DARK_SURFACE_Y + 0.05) - 0.05;

/**
 * Binary-search the OKLCH lightness that yields a target relative luminance
 * (luminance is monotone in L for fixed C, H). `chromaOf(L)` derives chroma
 * from L (e.g. gamut-clamped); defaults to 0 (achromatic). Never default to
 * using L as C — that is wildly out of sRGB gamut.
 */
export function lightnessForLuminance(targetY, H, chromaOf = () => 0) {
    let lo = 0.005;
    let hi = 0.995;
    // 48 iterations resolve L to ~3.5e-15 — well past emission precision.
    for (let i = 0; i < 48; i += 1) {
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
    if (!Number.isFinite(tint.hue) || !Number.isFinite(tint.chroma) || tint.chroma < 0) {
        throw new Error("palette: tint.hue/chroma must be finite and chroma >= 0");
    }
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
        // Number.isFinite, not typeof: NaN/Infinity must fail here with a
        // clear message instead of surfacing later as "outside the gamut".
        if (!Number.isFinite(l)) {
            throw new Error(`palette: color "${entry.name}" is missing an OKLCH lightness value`);
        }
        if (entry.neutral) {
            // Neutrals inherit the global tint hue/chroma (scaled by tintScale)
            // unless they specify their own; any explicit value must be finite.
            if (
                (c !== undefined && !Number.isFinite(c)) ||
                (h !== undefined && !Number.isFinite(h))
            ) {
                throw new Error(
                    `palette: neutral color "${entry.name}" has non-finite oklch values`,
                );
            }
            return {
                name: entry.name,
                neutral: true,
                L: l,
                C: Number.isFinite(c) ? c : tint.chroma * (entry.tintScale ?? 1),
                H: Number.isFinite(h) ? h : tint.hue,
            };
        }
        if (!Number.isFinite(c) || !Number.isFinite(h)) {
            throw new Error(
                `palette: non-neutral color "${entry.name}" needs full finite oklch [L, C, H]`,
            );
        }
        return { name: entry.name, neutral: false, L: l, C: c, H: h };
    });
    return { ...palette, tint, steps, colors };
}

// ---------------------------------------------------------------------------
// Step derivation (light + dark modes) and semantic roles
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

/**
 * Dark-mode lightness targets: the ramp is MIRRORED around the anchor —
 * low steps become deep surface tints, high steps become bright text steps
 * (Radix-style: same token names, re-anchored values). 500 stays the anchor.
 */
export function darkStepLightness(L0, step) {
    switch (step) {
        case 100:
            return L0 * 0.15;
        case 300:
            return L0 * 0.45;
        case 500:
            return L0;
        case 700:
            return L0 + (1 - L0) * 0.45;
        case 900:
            return L0 + (1 - L0) * 0.85;
        default:
            throw new Error(`unknown step ${step}`);
    }
}

/** Dark-mode chroma: mirror of stepChroma (dark steps rich, bright steps pale). */
export function darkStepChroma(C0, cMax, step) {
    switch (step) {
        case 100:
            return Math.min(C0 * 0.75, cMax * 0.85);
        case 300:
            return Math.min(C0 * 0.92, cMax * 0.92);
        case 500:
            return Math.min(C0, cMax);
        case 700:
            return Math.min(C0 * 0.55, cMax * 0.75);
        case 900:
            return Math.min(C0 * 0.22, cMax * 0.45);
        default:
            throw new Error(`unknown step ${step}`);
    }
}

/**
 * soft role variants (tinted backgrounds):
 *   light:  ~10% color over white
 *   hc:     near-surface wash (strong border carries the color identity)
 *   dark:   deep tinted surface
 *   darkHc: near-dark-surface wash
 */
export function softRole(L0, C0, H, variant = "light") {
    let L;
    let cFraction;
    let cMaxFraction;
    switch (variant) {
        case "light":
            L = L0 + (1 - L0) * 0.9;
            cFraction = 0.15;
            cMaxFraction = 0.3;
            break;
        case "hc":
            L = 0.985;
            cFraction = 0.08;
            cMaxFraction = 0.15;
            break;
        case "dark":
            L = L0 * 0.25;
            cFraction = 0.25;
            cMaxFraction = 0.5;
            break;
        case "darkHc":
            L = 0.2;
            cFraction = 0.08;
            cMaxFraction = 0.15;
            break;
        default:
            throw new Error(`unknown soft variant ${variant}`);
    }
    const cMax = maxChroma(L, H);
    return { L, C: Math.min(C0 * cFraction, cMax * cMaxFraction * EMIT_CHROMA_MARGIN), H };
}

/**
 * border/outline roles: hairline / focus-ring color clamped to `targetRatio`
 * contrast against a reference surface (`refY` luminance). Starts from
 * `candidateL` and only adjusts when it fails, so color families keep their
 * character. `need: "max"` = color must be DARKER than the reference (light
 * mode, ref = white); `need: "min"` = color must be BRIGHTER (dark mode,
 * ref = #171717). `chromaCap` scales C0 (0.92 slightly desaturates lines;
 * HC modes pass 1.0 for strengthened chroma).
 */
// Luminance headroom so emitted values reliably CLEAR targetRatio: the
// bisection otherwise lands exactly ON the boundary and float comparison
// coin-flips (4.4999999... < 4.5).
const LINE_ROLE_HEADROOM = 0.0005;

export function lineRole(L0, C0, H, opts) {
    const { targetRatio, refY, need, candidateL, chromaCap = 0.92 } = opts;
    const targetY =
        need === "min"
            ? targetRatio * (refY + 0.05) - 0.05 + LINE_ROLE_HEADROOM
            : (refY + 0.05) / targetRatio - 0.05 - LINE_ROLE_HEADROOM;
    const cap = (l) => Math.min(C0 * chromaCap, maxChroma(l, H) * EMIT_CHROMA_MARGIN);
    let L = candidateL;
    let C = cap(L);
    const y = relativeLuminance(L, C, H);
    const ok = need === "min" ? y >= targetY : y <= targetY;
    if (ok) return { L, C, H };
    L = lightnessForLuminance(targetY, H, cap);
    return { L, C: cap(L), H };
}

/**
 * text role: contrast-clamped foreground variant. Light modes pin relative
 * luminance to the narrow band [0.175, 0.1833] so the color reads >= 4.5:1
 * against white AND black (target midpoint ~0.179; consequence: light
 * families' text roles land on same-hue mid-tones). Dark modes target
 * DARK_TEXT_TARGET_Y (>= ~4.7:1 vs #171717, the stricter dark surface).
 * HC modes use the same floors as their base mode — the 7:1 aspiration is
 * not enforceable against both surfaces simultaneously (#105 reports it).
 */
export function textRole(C0, H, targetY = 0.179) {
    const cap = (l) => Math.min(C0, maxChroma(l, H) * EMIT_CHROMA_MARGIN);
    const L = lightnessForLuminance(targetY, H, cap);
    return { L, C: cap(L), H };
}

// ---------------------------------------------------------------------------
// Palette build + CSS emission
// ---------------------------------------------------------------------------

const fmt = (v) => Number(v.toFixed(4));
const oklch = (L, C, H) => `oklch(${fmt(L)} ${fmt(C)} ${fmt(H)})`;

/**
 * Theme modes: identical token names in every block so components adapt
 * automatically when ThemeProvider flips data-theme / data-contrast.
 * Selector order mirrors globals.css (combined selector last — highest
 * specificity wins when both attributes are set).
 */
export const MODES = [
    {
        id: "light",
        selector: ":root",
        description:
            "Light mode (default) — ramp 100→900 for light surfaces; roles clamped for WCAG AA on white/black.",
    },
    {
        id: "dark",
        selector: '[data-theme="dark"]',
        description:
            "Dark mode — full ramp re-anchored for dark surfaces (100 = deep surface tint, 900 = bright text step; 500 stays the anchor); roles clamped against the stricter dark surface #171717.",
    },
    {
        id: "hc",
        selector: '[data-contrast="high"]',
        description:
            "High contrast (light) — ramp unchanged; border/outline strengthened (4.5:1 / 5.5:1 vs white, full chroma), soft becomes a near-surface wash.",
    },
    {
        id: "darkHc",
        selector: '[data-theme="dark"][data-contrast="high"]',
        description:
            "Dark + high contrast — dark ramp with strengthened role clamps against #171717.",
    },
];

const isDarkMode = (id) => id === "dark" || id === "darkHc";

// Per-mode border/outline contrast targets. WCAG non-text floor is 3:1;
// light/dark add headroom (3.2/3.5), HC strengthens to 4.5/5.5. Single
// source of truth for buildMode AND validate().
export const LINE_TARGETS = {
    light: { border: 3.2, outline: 3.5 },
    dark: { border: 3.2, outline: 3.5 },
    hc: { border: 4.5, outline: 5.5 },
    darkHc: { border: 4.5, outline: 5.5 },
};

/** Build one color's tokens for one mode. */
export function buildMode(color, modeId, steps) {
    const { name, neutral, L: L0, C: C0, H: H0 } = color;
    const dark = isDarkMode(modeId);
    const hc = modeId === "hc" || modeId === "darkHc";
    const stepValues = {};
    for (const step of steps) {
        const L = dark ? darkStepLightness(L0, step) : stepLightness(L0, step);
        const cMax = maxChroma(L, H0);
        const C =
            step === 500
                ? Math.min(C0, cMax)
                : (dark ? darkStepChroma : stepChroma)(C0, cMax, step);
        stepValues[step] = { L, C: C * (step === 500 ? 1 : EMIT_CHROMA_MARGIN), H: H0 };
    }
    const lineOpts = (targetRatio) => ({
        targetRatio,
        refY: dark ? DARK_SURFACE_Y : 1,
        need: dark ? "min" : "max",
        candidateL: dark ? L0 * 0.45 : L0 * 0.62,
        chromaCap: hc ? 1.0 : 0.92,
    });
    const targets = LINE_TARGETS[modeId];
    const roles = {
        soft: softRole(L0, C0, H0, modeId),
        border: lineRole(L0, C0, H0, lineOpts(targets.border)),
        outline: lineRole(L0, C0, H0, lineOpts(targets.outline)),
        text: textRole(C0, H0, dark ? DARK_TEXT_TARGET_Y : 0.179),
    };
    return { name, neutral, base: { L: L0, C: C0, H: H0 }, steps: stepValues, roles };
}

/**
 * Build the full token set for all 4 theme modes. Returns:
 *   { tint, steps, modes: [{ id, selector, description, colors: [...] }] }
 * Throws on out-of-gamut base anchors (fix palette.json — 500 must equal the
 * anchor exactly in every mode, so anchors must be valid sRGB colors).
 */
export function buildPalette(palette) {
    const steps = palette.steps ?? SUPPORTED_STEPS;
    for (const color of palette.colors) {
        const { name, L: L0, C: C0, H: H0 } = color;
        if (!inGamut(oklchToLinearRgb(L0, C0, H0))) {
            const cMax = maxChroma(L0, H0);
            throw new Error(
                `palette: base anchor for "${name}" (oklch(${L0} ${C0} ${H0})) is outside the sRGB gamut; ` +
                    `lower its chroma to <= ${fmt(cMax)}`,
            );
        }
    }
    const modes = MODES.map((mode) => ({
        id: mode.id,
        selector: mode.selector,
        description: mode.description,
        colors: palette.colors.map((color) => buildMode(color, mode.id, steps)),
    }));
    return { tint: palette.tint, steps, modes };
}

const SEMANTIC_ALIASES = [
    ["--ui-color-primary", "--ui-color-blue-500"],
    ["--ui-color-primary-hover", "--ui-color-blue-700"],
    ["--ui-color-accent", "--ui-color-purple-500"],
    ["--ui-color-ring", "--ui-color-blue-outline"],
    ["--ui-color-danger", "--ui-color-red-500"],
    ["--ui-color-danger-fill", "--ui-color-red-700"],
    ["--ui-color-danger-soft", "--ui-color-red-soft"],
    ["--ui-color-danger-border", "--ui-color-red-border"],
    ["--ui-color-danger-text", "--ui-color-red-text"],
    ["--ui-color-success", "--ui-color-green-500"],
    ["--ui-color-success-fill", "--ui-color-green-700"],
    ["--ui-color-success-soft", "--ui-color-green-soft"],
    ["--ui-color-success-border", "--ui-color-green-border"],
    ["--ui-color-success-text", "--ui-color-green-text"],
    ["--ui-color-warning", "--ui-color-gold-500"],
    ["--ui-color-warning-fill", "--ui-color-brown-500"],
    ["--ui-color-warning-soft", "--ui-color-gold-soft"],
    ["--ui-color-warning-border", "--ui-color-gold-border"],
    ["--ui-color-warning-text", "--ui-color-gold-text"],
    ["--ui-color-info", "--ui-color-blue-500"],
    ["--ui-color-info-soft", "--ui-color-blue-soft"],
    ["--ui-color-info-border", "--ui-color-blue-border"],
    ["--ui-color-info-text", "--ui-color-blue-text"],
    ["--ui-color-neutral-50", "--ui-color-white-500"],
    ["--ui-color-neutral-100", "--ui-color-silver-100"],
    ["--ui-color-neutral-200", "--ui-color-silver-300"],
    ["--ui-color-neutral-300", "--ui-color-silver-500"],
    ["--ui-color-neutral-400", "--ui-color-grey-300"],
    ["--ui-color-neutral-500", "--ui-color-grey-500"],
    ["--ui-color-neutral-600", "--ui-color-slate-500"],
    ["--ui-color-neutral-700", "--ui-color-slate-700"],
    ["--ui-color-neutral-800", "--ui-color-slate-900"],
    ["--ui-color-neutral-900", "--ui-color-black-500"],
    ["--ui-color-neutral-950", "--ui-color-black-900"],
];

/** Render the generated CSS document (deterministic — no timestamps). */
export function renderCss(built) {
    const lines = [
        "/* GENERATED FILE — DO NOT EDIT.",
        " * Source: src/packages/ui/src/styles/palette.json (+ optional palette.local.json)",
        " * Regenerate: npm run generate:colors -- --execute",
        " * (dry-run by default; see scripts/generate-color-palette.mjs --help)",
        " *",
        " * Four theme mode blocks with identical token names — components adapt",
        " * automatically when ThemeProvider sets data-theme / data-contrast.",
        " */",
    ];
    built.modes.forEach((mode, mi) => {
        if (mi > 0) lines.push("");
        lines.push(`/* ${mode.description} */`);
        lines.push(`${mode.selector} {`);
        lines.push(
            "    /* Neutral tint config — change in palette.json (or palette.local.json) and",
            "     re-run the generator; repeated per block so each is self-contained. */",
            `    --ui-palette-tint-hue: ${fmt(built.tint.hue)};`,
            `    --ui-palette-tint-chroma: ${fmt(built.tint.chroma)};`,
            "",
        );
        mode.colors.forEach((color, i) => {
            if (i > 0) lines.push("");
            lines.push(`    /* ${color.name}${color.neutral ? " (neutral, tinted)" : ""} */`);
            for (const step of built.steps) {
                const { L, C, H } = color.steps[step];
                lines.push(`    --ui-color-${color.name}-${step}: ${oklch(L, C, H)};`);
            }
            for (const role of ["soft", "border", "outline", "text"]) {
                const { L, C, H } = color.roles[role];
                lines.push(`    --ui-color-${color.name}-${role}: ${oklch(L, C, H)};`);
            }
        });
        lines.push(
            "",
            "    /* Semantic & neutral aliases — upgrades globals.css defaults when colors.css is imported */",
        );
        for (const [alias, target] of SEMANTIC_ALIASES) {
            lines.push(`    ${alias}: var(${target});`);
        }
        lines.push("}");
    });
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
    const yOf = ({ L, C, H }) => relativeLuminance(L, C, H);
    for (const mode of built.modes) {
        const dark = isDarkMode(mode.id);
        const refY = dark ? DARK_SURFACE_Y : 1;
        const refName = dark ? DARK_SURFACE_HEX : "white";
        const targets = LINE_TARGETS[mode.id];
        for (const color of mode.colors) {
            let prevL = dark ? -Infinity : Infinity;
            for (const step of built.steps) {
                // Check the ROUNDED value actually emitted, strictly in gamut.
                const r = rounded(color.steps[step]);
                if (!inGamut(oklchToLinearRgb(r.L, r.C, r.H)))
                    problems.push(
                        `${mode.id}/${color.name}-${step}: rounded value out of sRGB gamut`,
                    );
                // Monotonicity on the ROUNDED values, so emitted tokens are
                // guaranteed strictly ordered even for overrides with closely
                // spaced steps.
                if (dark ? r.L <= prevL : r.L >= prevL)
                    problems.push(
                        `${mode.id}/${color.name}-${step}: rounded lightness not ${dark ? "increasing" : "decreasing"} (${r.L} vs ${prevL})`,
                    );
                // Dark ramp tiers (documented contract): 700 is the
                // large-text/UI-component tier (>= 3:1); 900 is the body-text
                // tier (>= 4.5:1, same floor as the text role) vs the dark
                // surface.
                if (dark && step === 700 && contrastVsLuminance(yOf(r), refY) < 3)
                    problems.push(`${mode.id}/${color.name}-700: < 3:1 vs ${refName}`);
                if (dark && step === 900 && contrastVsLuminance(yOf(r), refY) < 4.5)
                    problems.push(`${mode.id}/${color.name}-900: < 4.5:1 vs ${refName}`);
                prevL = r.L;
            }
            // 500 must equal the palette.json anchor in every mode.
            const s500 = rounded(color.steps[500]);
            if (
                Math.abs(s500.L - fmt(color.base.L)) > 1e-9 ||
                Math.abs(s500.C - fmt(color.base.C)) > 1e-9 ||
                Math.abs(s500.H - fmt(color.base.H)) > 1e-9
            )
                problems.push(`${mode.id}/${color.name}-500: does not equal the base anchor`);
            for (const role of ["soft", "border", "outline", "text"]) {
                const r = rounded(color.roles[role]);
                if (!inGamut(oklchToLinearRgb(r.L, r.C, r.H)))
                    problems.push(
                        `${mode.id}/${color.name}-${role}: rounded value out of sRGB gamut`,
                    );
            }
            const border = rounded(color.roles.border);
            const outline = rounded(color.roles.outline);
            const text = rounded(color.roles.text);
            if (contrastVsLuminance(yOf(border), refY) < targets.border)
                problems.push(
                    `${mode.id}/${color.name}-border: < ${targets.border}:1 vs ${refName}`,
                );
            if (contrastVsLuminance(yOf(outline), refY) < targets.outline)
                problems.push(
                    `${mode.id}/${color.name}-outline: < ${targets.outline}:1 vs ${refName}`,
                );
            if (dark) {
                // Passing vs #171717 (higher luminance) implies passing vs
                // #0a0a0a and pure black.
                if (contrastVsLuminance(yOf(text), DARK_SURFACE_Y) < 4.5)
                    problems.push(`${mode.id}/${color.name}-text: < 4.5:1 vs ${DARK_SURFACE_HEX}`);
            } else {
                if (contrastVsLuminance(yOf(text), 1) < 4.5)
                    problems.push(`${mode.id}/${color.name}-text: < 4.5:1 vs white`);
                if (contrastVsLuminance(yOf(text), 0) < 4.5)
                    problems.push(`${mode.id}/${color.name}-text: < 4.5:1 vs black`);
            }
        }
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
                    "  --execute            write the CSS file (mutates the repo)\n" +
                    "  --palette <file>     base palette (default: src/packages/ui/src/styles/palette.json)\n" +
                    "  --local <file>       consumer overrides deep-merged over the base palette\n" +
                    "                       (default: palette.local.json next to palette.json;\n" +
                    "                        explicit paths must exist)\n" +
                    "  --out <file>         output CSS (default: src/packages/ui/src/styles/colors.generated.css)\n" +
                    'Emits 4 theme mode blocks: :root, [data-theme="dark"], [data-contrast="high"],\n' +
                    "and their combination — identical token names in each block.\n",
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

    const colorsPerMode = built.modes[0].colors.length;
    const tokenCount = colorsPerMode * (built.steps.length + 4) * built.modes.length;
    const breakdown = `${colorsPerMode} colors x ${built.steps.length + 4} tokens x ${built.modes.length} modes`;
    if (opts.execute) {
        writeFileSync(opts.out, css, "utf8");
        process.stdout.write(
            `generate-color-palette: wrote ${tokenCount} tokens (${breakdown}) to ${opts.out}\n`,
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
