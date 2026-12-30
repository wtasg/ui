// @vitest-environment node
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, describe, expect, it } from "vitest";
// @ts-expect-error - palette generator is plain ESM JavaScript
import {
    oklchToLinearRgb,
    inGamut,
    maxChroma,
    relativeLuminance,
    contrastVsLuminance,
    hexToLuminance,
    lightnessForLuminance,
    loadPalette,
    mergePalette,
    normalizePalette,
    darkStepLightness,
    MODES,
    LINE_TARGETS,
    DARK_SURFACE_HEX,
    DARK_BG_HEX,
    DARK_SURFACE_Y,
    DARK_BG_Y,
    DARK_TEXT_TARGET_Y,
    buildPalette,
    renderCss,
    validate,
} from "../../scripts/generate-color-palette.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const STYLES_DIR = resolve(HERE, "../../src/packages/ui/src/styles");
const PALETTE_PATH = join(STYLES_DIR, "palette.json");
const CSS_PATH = join(STYLES_DIR, "colors.generated.css");

type Oklch = { L: number; C: number; H: number };
type ParsedBlock = {
    selector: string;
    tokens: Map<string, Oklch>;
    tint: { hue: number; chroma: number } | null;
};

/** Strip CSS comments and parse `selector { --token: oklch(...); }` blocks. */
function parseCss(css: string): ParsedBlock[] {
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
    const blocks: ParsedBlock[] = [];
    const blockRe = /([^{}]+?)\{([^{}]*)\}/g;
    let m: RegExpExecArray | null;
    while ((m = blockRe.exec(stripped)) !== null) {
        const tokens = new Map<string, Oklch>();
        const tokenRe = /--ui-color-([\w-]+?):\s*oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)\s*;/g;
        let t: RegExpExecArray | null;
        while ((t = tokenRe.exec(m[2])) !== null) {
            tokens.set(t[1], { L: +t[2], C: +t[3], H: +t[4] });
        }
        const hue = /--ui-palette-tint-hue:\s*([\d.]+)\s*;/.exec(m[2]);
        const chroma = /--ui-palette-tint-chroma:\s*([\d.]+)\s*;/.exec(m[2]);
        blocks.push({
            selector: m[1].trim(),
            tokens,
            tint: hue && chroma ? { hue: +hue[1], chroma: +chroma[1] } : null,
        });
    }
    return blocks;
}

const isDark = (id: string) => id === "dark" || id === "darkHc";

/**
 * Full matrix check over parsed blocks: strict gamut for every emitted
 * (rounded) token, per-mode contrast floors, anchors, block/token counts,
 * tint vars. Returns problem strings (empty = pass). Used against the
 * committed CSS and — with deliberately corrupted inputs — to prove the
 * suite catches regressions.
 */
function matrixProblems(
    blocks: ParsedBlock[],
    palette: {
        colors: { name: string; L: number; C: number; H: number }[];
        tint: { hue: number; chroma: number };
    },
): string[] {
    const problems: string[] = [];
    if (blocks.length !== MODES.length) {
        problems.push(`expected ${MODES.length} mode blocks, found ${blocks.length}`);
        return problems;
    }
    const paletteNames = new Set(palette.colors.map((c) => c.name));
    const expectedPerMode = palette.colors.length * 9; // 5 steps + 4 roles
    MODES.forEach((mode, i) => {
        const block = blocks[i];
        if (block.selector !== mode.selector) {
            problems.push(`block ${i}: selector ${block.selector} !== ${mode.selector}`);
        }
        if (!block.tint) {
            problems.push(`${mode.id}: missing tint vars`);
        } else if (
            block.tint.hue !== palette.tint.hue ||
            block.tint.chroma !== palette.tint.chroma
        ) {
            problems.push(`${mode.id}: tint vars do not match palette config`);
        }
        if (block.tokens.size !== expectedPerMode) {
            problems.push(
                `${mode.id}: expected ${expectedPerMode} tokens, found ${block.tokens.size}`,
            );
        }
        const dark = isDark(mode.id);
        const refY = dark ? DARK_SURFACE_Y : 1;
        const targets = LINE_TARGETS[mode.id];
        for (const [tokenName, tok] of block.tokens) {
            const label = `${mode.id}/${tokenName}`;
            if (!inGamut(oklchToLinearRgb(tok.L, tok.C, tok.H))) {
                problems.push(`${label}: outside sRGB gamut`);
                continue;
            }
            const y = relativeLuminance(tok.L, tok.C, tok.H);
            const colorName = tokenName.replace(
                /-(100|300|500|700|900|soft|border|outline|text)$/,
                "",
            );
            if (!paletteNames.has(colorName)) {
                problems.push(`${label}: unknown color family`);
                continue;
            }
            const anchor = palette.colors.find((c) => c.name === colorName);
            if (tokenName.endsWith("-500")) {
                if (tok.L !== anchor.L || tok.C !== anchor.C || tok.H !== anchor.H) {
                    problems.push(`${label}: does not equal the palette anchor`);
                }
            } else if (dark && /-700$/.test(tokenName)) {
                // Dark 700: large-text / UI-component tier (>= 3:1).
                if (contrastVsLuminance(y, refY) < 3) {
                    problems.push(`${label}: < 3:1 vs ${DARK_SURFACE_HEX}`);
                }
            } else if (dark && /-900$/.test(tokenName)) {
                // Dark 900: body-text tier (>= 4.5:1, same floor as text).
                if (contrastVsLuminance(y, refY) < 4.5) {
                    problems.push(`${label}: < 4.5:1 vs ${DARK_SURFACE_HEX}`);
                }
            } else if (tokenName.endsWith("-border")) {
                if (contrastVsLuminance(y, refY) < targets.border) {
                    problems.push(`${label}: < ${targets.border}:1 vs reference surface`);
                }
            } else if (tokenName.endsWith("-outline")) {
                if (contrastVsLuminance(y, refY) < targets.outline) {
                    problems.push(`${label}: < ${targets.outline}:1 vs reference surface`);
                }
            } else if (tokenName.endsWith("-text")) {
                if (dark) {
                    if (contrastVsLuminance(y, DARK_SURFACE_Y) < 4.5) {
                        problems.push(`${label}: < 4.5:1 vs ${DARK_SURFACE_HEX}`);
                    }
                    if (contrastVsLuminance(y, DARK_BG_Y) < 4.5) {
                        problems.push(`${label}: < 4.5:1 vs ${DARK_BG_HEX}`);
                    }
                } else {
                    if (contrastVsLuminance(y, 1) < 4.5) {
                        problems.push(`${label}: < 4.5:1 vs white`);
                    }
                    if (contrastVsLuminance(y, 0) < 4.5) {
                        problems.push(`${label}: < 4.5:1 vs black`);
                    }
                }
            }
        }
    });
    return problems;
}

const palette = loadPalette(PALETTE_PATH, null);
const committedCss = readFileSync(CSS_PATH, "utf8");
const committedBlocks = parseCss(committedCss);

// Temp dirs are tracked and removed afterAll so failed runs don't leak.
const tempDirs: string[] = [];
const makeTempDir = () => {
    const dir = mkdtempSync(join(tmpdir(), "palette-"));
    tempDirs.push(dir);
    return dir;
};
afterAll(() => {
    for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
});

describe("color math primitives", () => {
    it("maps L=0 to black and L=1 (C=0) to white", () => {
        const black = oklchToLinearRgb(0, 0, 200);
        expect(black.every((c) => Math.abs(c) < 1e-9)).toBe(true);
        const white = oklchToLinearRgb(1, 0, 200);
        expect(white.every((c) => Math.abs(c - 1) < 1e-3)).toBe(true);
    });

    it("hexToLuminance matches known anchors", () => {
        expect(hexToLuminance("#ffffff")).toBeCloseTo(1, 6);
        expect(hexToLuminance("#000000")).toBeCloseTo(0, 6);
        expect(hexToLuminance(DARK_SURFACE_HEX)).toBeCloseTo(DARK_SURFACE_Y, 9);
        expect(() => hexToLuminance("nope")).toThrow(/invalid hex/);
    });

    it("contrastVsLuminance is 21:1 for black/white and symmetric", () => {
        expect(contrastVsLuminance(1, 0)).toBeCloseTo(21, 6);
        expect(contrastVsLuminance(0.2, 0.6)).toBeCloseTo(contrastVsLuminance(0.6, 0.2), 9);
    });

    it("lightnessForLuminance defaults to achromatic (review regression: C=L was out of gamut)", () => {
        const L = lightnessForLuminance(0.5, 200);
        expect(relativeLuminance(L, 0, 200)).toBeCloseTo(0.5, 6);
        expect(inGamut(oklchToLinearRgb(L, 0, 200))).toBe(true);
        // Achromatic at Y=0.5 sits around L 0.79 — nowhere near C=L=0.79.
        expect(L).toBeGreaterThan(0.7);
        expect(L).toBeLessThan(0.9);
    });

    it("maxChroma stays in gamut and tapers at extremes", () => {
        const cMid = maxChroma(0.5, 262);
        expect(cMid).toBeGreaterThan(0.1);
        expect(inGamut(oklchToLinearRgb(0.5, cMid, 262))).toBe(true);
        // Very light yellow cannot hold much chroma.
        expect(maxChroma(0.97, 98)).toBeLessThan(0.06);
        // Deep blue boundary (review example: L 0.209 H 262 ~ 0.096 strict).
        expect(maxChroma(0.209, 262)).toBeCloseTo(0.096, 2);
    });

    it("dark surface references match globals.css values", () => {
        expect(DARK_BG_Y).toBeLessThan(DARK_SURFACE_Y);
        // Dark text target aims for 4.7:1 vs the stricter dark surface.
        expect(contrastVsLuminance(DARK_TEXT_TARGET_Y, DARK_SURFACE_Y)).toBeCloseTo(4.7, 1);
    });

    it("dark ramp is monotonically increasing around the anchor", () => {
        for (const L0 of [0.17, 0.45, 0.55, 0.85, 0.985]) {
            const ramp = [100, 300, 500, 700, 900].map((s) => darkStepLightness(L0, s));
            for (let i = 1; i < ramp.length; i += 1) {
                expect(ramp[i]).toBeGreaterThan(ramp[i - 1]);
            }
            expect(ramp[2]).toBe(L0); // 500 stays the anchor
        }
    });
});

describe("committed CSS: full contrast + gamut matrix", () => {
    it("emits 4 mode blocks with matching selectors", () => {
        expect(committedBlocks.map((b) => b.selector)).toEqual(MODES.map((m) => m.selector));
    });

    it("every emitted token is strictly inside sRGB (576 tokens)", () => {
        const total = committedBlocks.reduce((n, b) => n + b.tokens.size, 0);
        expect(total).toBe(576);
        for (const block of committedBlocks) {
            for (const [name, tok] of block.tokens) {
                expect(
                    inGamut(oklchToLinearRgb(tok.L, tok.C, tok.H)),
                    `${block.selector}/${name}`,
                ).toBe(true);
            }
        }
    });

    it("passes the full matrix (contrast floors, anchors, tint vars, counts)", () => {
        expect(matrixProblems(committedBlocks, palette)).toEqual([]);
    });

    it("committed CSS is byte-identical to a fresh generation (determinism / drift)", () => {
        const fresh = renderCss(buildPalette(loadPalette(PALETTE_PATH, null)));
        expect(fresh).toBe(committedCss);
    });

    it("overrides every semantic and neutral --ui-color-* token from globals.css in all 4 modes", () => {
        const globalsCss = readFileSync(join(STYLES_DIR, "globals.css"), "utf8");
        const globalsTokens = new Set(
            [...globalsCss.matchAll(/^\s*(--ui-color-[a-z0-9-]+)\s*:/gm)].map((m) => m[1]),
        );
        expect(globalsTokens.size).toBeGreaterThan(0);

        const stripped = committedCss.replace(/\/\*[\s\S]*?\*\//g, "");
        const blockBodies = [...stripped.matchAll(/\{([^{}]*)\}/g)].map((m) => m[1]);
        expect(blockBodies).toHaveLength(MODES.length);
        for (let i = 0; i < blockBodies.length; i += 1) {
            const aliased = new Set(
                [
                    ...blockBodies[i].matchAll(
                        /^\s*(--ui-color-[a-z0-9-]+)\s*:\s*var\(--ui-color-/gm,
                    ),
                ].map((m) => m[1]),
            );
            for (const token of globalsTokens) {
                expect(aliased.has(token), `${MODES[i].id} missing ${token}`).toBe(true);
            }
        }
    });
});

describe("matrix self-tests: corrupted tokens are caught", () => {
    const cloneBlocks = (): ParsedBlock[] =>
        committedBlocks.map((b) => ({
            selector: b.selector,
            tokens: new Map(b.tokens),
            tint: b.tint ? { ...b.tint } : null,
        }));

    it("catches an out-of-gamut step (deep blue chroma pushed past the boundary)", () => {
        const blocks = cloneBlocks();
        blocks[0].tokens.set("blue-900", { L: 0.209, C: 0.3, H: 262 });
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.includes("blue-900") && p.includes("gamut"))).toBe(true);
    });

    // NOTE: corruption values below are deliberately IN-GAMUT (matrixProblems
    // skips contrast checks for out-of-gamut tokens), and assertions target
    // the specific contrast message — so these tests fail if the contrast
    // checks are ever deleted, not just the gamut check.
    it("catches a too-light border (contrast floor violation)", () => {
        const blocks = cloneBlocks();
        // In-gamut (maxC ~0.052 at L 0.9/H 27) but ~1.35:1 vs white < 3.2:1.
        blocks[0].tokens.set("red-border", { L: 0.9, C: 0.01, H: 27 });
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.includes("red-border") && p.includes("3.2:1"))).toBe(true);
    });

    it("catches a dark text token below 4.5:1 vs the dark surface", () => {
        const blocks = cloneBlocks();
        // dark mode is block index 1
        // In-gamut (maxC ~0.122 at L 0.3/H 27) but ~1.29:1 vs #171717 < 4.5:1.
        blocks[1].tokens.set("red-text", { L: 0.3, C: 0.05, H: 27 });
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.startsWith("dark/red-text") && p.includes("4.5:1"))).toBe(
            true,
        );
    });

    it("catches a dark 900 step below the 4.5:1 body-text tier", () => {
        const blocks = cloneBlocks();
        // In-gamut but ~2.4:1 vs #171717 — below the 900 body-text tier.
        blocks[1].tokens.set("blue-900", { L: 0.45, C: 0.05, H: 262 });
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.startsWith("dark/blue-900") && p.includes("4.5:1"))).toBe(
            true,
        );
    });

    it("catches an anchor drift at step 500", () => {
        const blocks = cloneBlocks();
        blocks[0].tokens.set("green-500", { L: 0.61, C: 0.155, H: 152 });
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.includes("green-500") && p.includes("anchor"))).toBe(true);
    });

    it("catches a missing token and a wrong tint var", () => {
        const blocks = cloneBlocks();
        blocks[0].tokens.delete("teal-soft");
        blocks[2].tint = { hue: 255, chroma: 0.05 };
        const problems = matrixProblems(blocks, palette);
        expect(problems.some((p) => p.includes("expected") && p.includes("tokens"))).toBe(true);
        expect(problems.some((p) => p.includes("tint vars"))).toBe(true);
    });

    it("generator validate() independently catches corrupted in-memory palettes", () => {
        const pristine = buildPalette(loadPalette(PALETTE_PATH, null));
        expect(validate(structuredClone(pristine))).toEqual([]);

        // In-gamut corruption (maxC ~0.052 at L 0.9/H 27): only the contrast
        // floor can fire, proving the validate() contrast path independently.
        const built = structuredClone(pristine);
        built.modes[0].colors.find((c) => c.name === "red").roles.border = {
            L: 0.9,
            C: 0.01,
            H: 27,
        };
        expect(validate(built).some((p) => p.includes("red-border") && p.includes("3.2:1"))).toBe(
            true,
        );

        const built2 = structuredClone(pristine);
        built2.modes[0].colors.find((c) => c.name === "blue").steps[900] = {
            L: 0.209,
            C: 0.3,
            H: 262,
        }; // out of gamut
        expect(validate(built2).some((p) => p.includes("blue-900") && p.includes("gamut"))).toBe(
            true,
        );

        // In-gamut anchor drift (maxC ~0.157 at L 0.76/H 82).
        const built3 = structuredClone(pristine);
        built3.modes[1].colors.find((c) => c.name === "gold").steps[500] = {
            L: 0.76,
            C: 0.12,
            H: 82,
        };
        expect(validate(built3).some((p) => p.includes("gold-500") && p.includes("anchor"))).toBe(
            true,
        );
    });
});

describe("palette validation & override merge", () => {
    const base = normalizePalette(JSON.parse(readFileSync(PALETTE_PATH, "utf8")));

    it("rejects unsupported step scales", () => {
        expect(() => normalizePalette({ ...base, steps: [50, 200, 500] })).toThrow(
            /unsupported step scale/,
        );
    });

    it("rejects duplicate color names", () => {
        const raw = JSON.parse(readFileSync(PALETTE_PATH, "utf8"));
        const dup = { ...raw, colors: [...raw.colors, raw.colors[0]] };
        expect(() => normalizePalette(dup)).toThrow(/duplicate color name/);
    });

    it("rejects non-finite oklch/tint values with clear errors (not gamut errors)", () => {
        const raw = JSON.parse(readFileSync(PALETTE_PATH, "utf8"));
        expect(() =>
            normalizePalette({
                ...raw,
                colors: [{ name: "nan", oklch: [Number.NaN, 0.1, 20] }],
            }),
        ).toThrow(/missing an OKLCH lightness value/);
        expect(() =>
            normalizePalette({
                ...raw,
                colors: [{ name: "inf", oklch: [0.6, Number.POSITIVE_INFINITY, 20] }],
            }),
        ).toThrow(/needs full finite oklch/);
        expect(() => normalizePalette({ ...raw, tint: { hue: 255, chroma: Number.NaN } })).toThrow(
            /must be finite/,
        );
    });

    it("buildPalette rejects out-of-gamut anchors", () => {
        const bad = {
            ...base,
            colors: [{ name: "neon", neutral: false, L: 0.6, C: 0.4, H: 150 }],
        };
        expect(() => buildPalette(bad)).toThrow(/outside the sRGB gamut/);
    });

    it("explicit --local paths must exist (requireLocal)", () => {
        const dir = makeTempDir();
        expect(() =>
            loadPalette(PALETTE_PATH, join(dir, "missing.json"), { requireLocal: true }),
        ).toThrow(/not found/);
        // Implicit default may be silently absent.
        expect(() => loadPalette(PALETTE_PATH, join(dir, "missing.json"))).not.toThrow();
    });

    it("mergePalette overrides by name, appends new colors, merges tint keys", () => {
        const raw = JSON.parse(readFileSync(PALETTE_PATH, "utf8"));
        const local = {
            tint: { chroma: 0.012 },
            colors: [
                { name: "red", oklch: [0.58, 0.19, 25] },
                { name: "mint", oklch: [0.8, 0.12, 170] },
            ],
        };
        const merged = normalizePalette(mergePalette(raw, local));
        expect(merged.tint).toMatchObject({ hue: 255, chroma: 0.012 });
        const red = merged.colors.find((c) => c.name === "red");
        expect(red).toMatchObject({ C: 0.19, H: 25 });
        expect(merged.colors.find((c) => c.name === "mint")).toBeDefined();
        // Untouched colors keep their base values.
        expect(merged.colors.find((c) => c.name === "blue")).toMatchObject(
            base.colors.find((c) => c.name === "blue"),
        );
        expect(merged.colors.length).toBe(base.colors.length + 1);
    });

    it("override changes only the targeted color across all modes", () => {
        const dir = makeTempDir();
        const localPath = join(dir, "palette.local.json");
        writeFileSync(
            localPath,
            JSON.stringify({ colors: [{ name: "red", oklch: [0.58, 0.19, 25] }] }),
        );
        const built = buildPalette(loadPalette(PALETTE_PATH, localPath));
        const reference = buildPalette(base);
        for (let mi = 0; mi < MODES.length; mi += 1) {
            for (let ci = 0; ci < reference.modes[mi].colors.length; ci += 1) {
                const a = built.modes[mi].colors[ci];
                const b = reference.modes[mi].colors[ci];
                if (a.name === "red") {
                    expect(a.steps[500].C).not.toBe(b.steps[500].C);
                } else {
                    expect(a).toEqual(b);
                }
            }
        }
    });
});

describe("role derivation guarantees", () => {
    it("light-mode line roles clear their targets for every color", () => {
        const light = buildPalette(palette).modes.find((m) => m.id === "light");
        for (const c of light.colors) {
            const yB = relativeLuminance(c.roles.border.L, c.roles.border.C, c.roles.border.H);
            const yO = relativeLuminance(c.roles.outline.L, c.roles.outline.C, c.roles.outline.H);
            // Exact targets — no slack: validate() and the committed-CSS
            // matrix enforce the same floors with no tolerance.
            expect(contrastVsLuminance(yB, 1)).toBeGreaterThanOrEqual(LINE_TARGETS.light.border);
            expect(contrastVsLuminance(yO, 1)).toBeGreaterThanOrEqual(LINE_TARGETS.light.outline);
        }
    });

    it("light-mode text roles read >= 4.5:1 on white AND black for every color", () => {
        const built = buildPalette(palette);
        for (const c of built.modes[0].colors) {
            const y = relativeLuminance(c.roles.text.L, c.roles.text.C, c.roles.text.H);
            expect(contrastVsLuminance(y, 1)).toBeGreaterThanOrEqual(4.5);
            expect(contrastVsLuminance(y, 0)).toBeGreaterThanOrEqual(4.5);
        }
    });

    it("HC soft roles are near-surface washes; darkHc soft roles hug the dark surface", () => {
        const built = buildPalette(palette);
        for (const c of built.modes.find((m) => m.id === "hc").colors) {
            expect(c.roles.soft.L).toBeGreaterThanOrEqual(0.98);
        }
        for (const c of built.modes.find((m) => m.id === "darkHc").colors) {
            expect(c.roles.soft.L).toBeGreaterThanOrEqual(0.15);
            expect(c.roles.soft.L).toBeLessThanOrEqual(0.25);
        }
    });

    it("HC border is darker than light border for every clamped family", () => {
        // Families whose light-mode border candidate fails the HC 4.5:1
        // target reach the luminance search in HC; there HC's target must
        // land strictly darker. (Candidate-passing colors keep L and only
        // gain chroma, so they are excluded by construction.)
        const built = buildPalette(palette);
        const light = built.modes.find((m) => m.id === "light");
        const hc = built.modes.find((m) => m.id === "hc");
        const yOf = (c) => relativeLuminance(c.roles.border.L, c.roles.border.C, c.roles.border.H);
        const clamped = light.colors.filter(
            (l) => contrastVsLuminance(yOf(l), 1) < LINE_TARGETS.hc.border,
        );
        expect(clamped.length).toBeGreaterThan(0);
        for (const l of clamped) {
            const h = hc.colors.find((x) => x.name === l.name);
            expect(yOf(h), l.name).toBeLessThan(yOf(l));
        }
    });
});

// ---------------------------------------------------------------------------
// A11y role-usage contract (WCAG 1.4.1 "Use of Color") — #105 scope item.
//
// Semantic state (error / success / warning / info) must NEVER be conveyed
// by color alone: pair the palette's role colors with text, an icon, or a
// shape (Alert / PaymentStatusAlert-style usage). Role contract:
//   - text    : contrast-clamped foreground (>= 4.5:1 dual-surface light;
//               >= ~4.7:1 vs #171717 dark)
//   - border  : 1px hairline, non-text floor 3:1 (LINE_TARGETS per mode)
//   - outline : 2px focus ring, non-text floor 3:1+ (strengthened in HC)
//   - soft    : background tint ONLY — never a state indicator by itself
// The HC 7:1 aspiration is reported, not enforced: no single color can
// reach 7:1 against BOTH white and black (the required luminance bands are
// disjoint), so the enforced dual-surface floor is 4.5:1 — ceiling ~4.58:1,
// asserted below.
// ---------------------------------------------------------------------------

describe("a11y usage notes: color-alone state + 7:1 dual-surface impossibility", () => {
    it("dual-surface contrast ceiling is ~4.58:1 (7:1 vs white AND black is impossible)", () => {
        // Optimal dual-surface contrast: maximize min(1.05/(Y+0.05), (Y+0.05)/0.05).
        // The two ratios cross at (Y+0.05)^2 = 0.0525 -> Y ~ 0.1791, ratio ~4.583.
        const yOpt = Math.sqrt(0.0525) - 0.05;
        const ratioOpt = (yOpt + 0.05) / 0.05;
        expect(ratioOpt).toBeCloseTo(4.583, 2);
        // Numeric confirmation by scan.
        let best = 0;
        for (let y = 0; y <= 1; y += 0.0005) {
            best = Math.max(best, Math.min(1.05 / (y + 0.05), (y + 0.05) / 0.05));
        }
        expect(best).toBeCloseTo(ratioOpt, 1);
        // 7:1 against both surfaces requires disjoint bands (Y <= 0.10 AND
        // Y >= 0.30) — hence the aspiration is reported, never enforced.
        const yFor7VsWhite = 1.05 / 7 - 0.05;
        const yFor7VsBlack = 7 * 0.05 - 0.05;
        expect(yFor7VsBlack).toBeGreaterThan(yFor7VsWhite);
    });

    it("every text role sits at the achievable dual-surface ceiling band", () => {
        // Light-mode text tokens target Y ~ 0.179 (band midpoint): their
        // dual-surface minimum contrast should be ~4.58:1, i.e. at the
        // theoretical ceiling — consumers get the best possible single color.
        const built = buildPalette(palette);
        for (const c of built.modes[0].colors) {
            const y = relativeLuminance(c.roles.text.L, c.roles.text.C, c.roles.text.H);
            const dual = Math.min(contrastVsLuminance(y, 1), contrastVsLuminance(y, 0));
            expect(dual).toBeGreaterThanOrEqual(4.5);
            expect(dual).toBeLessThanOrEqual(4.7);
        }
    });
});
