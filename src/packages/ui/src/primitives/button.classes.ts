const TEXT_SIZE_NAMES = new Set([
    "xs",
    "sm",
    "base",
    "lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "5xl",
    "6xl",
    "7xl",
    "8xl",
    "9xl",
]);

const FONT_WEIGHT_NAMES = new Set([
    "thin",
    "extralight",
    "light",
    "normal",
    "medium",
    "semibold",
    "bold",
    "extrabold",
    "black",
]);

const BORDER_WIDTH_NAMES = new Set(["0", "2", "4", "8"]);
const BORDER_SIDES = new Set(["x", "y", "s", "e", "t", "r", "b", "l"]);
const RING_WIDTH_NAMES = new Set(["0", "1", "2", "4", "8"]);

const DISPLAY_UTILITIES = new Set([
    "block",
    "inline-block",
    "inline",
    "flex",
    "inline-flex",
    "grid",
    "inline-grid",
    "hidden",
    "contents",
    "table",
    "inline-table",
    "table-caption",
    "table-cell",
    "table-column",
    "table-column-group",
    "table-footer-group",
    "table-header-group",
    "table-row-group",
    "table-row",
    "flow-root",
    "list-item",
]);

const POSITION_UTILITIES = new Set(["static", "fixed", "absolute", "relative", "sticky"]);

const BACKGROUND_PROPERTY_EXACT = new Set([
    "fixed",
    "local",
    "scroll",
    "cover",
    "contain",
    "auto",
    "center",
    "top",
    "bottom",
    "left",
    "right",
    "repeat",
    "no-repeat",
    "repeat-x",
    "repeat-y",
    "repeat-round",
    "repeat-space",
    "none",
    "radial",
    "conic",
]);

const BACKGROUND_PROPERTY_PREFIXES = [
    "clip-",
    "origin-",
    "gradient-",
    "linear-",
    "radial-",
    "conic-",
    "to-",
    "top-",
    "bottom-",
    "left-",
    "right-",
    "center-",
];

const TWO_SEGMENT_GROUP_PREFIXES = [
    "gap-x",
    "gap-y",
    "min-w",
    "max-w",
    "min-h",
    "max-h",
    "inset-x",
    "inset-y",
    "overflow-x",
    "overflow-y",
    "grid-cols",
    "grid-rows",
    "grid-flow",
];

const SIMPLE_GROUP_PREFIXES = new Set([
    "p",
    "px",
    "py",
    "pt",
    "pr",
    "pb",
    "pl",
    "ps",
    "pe",
    "m",
    "mx",
    "my",
    "mt",
    "mr",
    "mb",
    "ml",
    "ms",
    "me",
    "gap",
    "w",
    "h",
    "size",
    "basis",
    "inset",
    "top",
    "right",
    "bottom",
    "left",
    "start",
    "end",
    "z",
    "order",
    "col",
    "row",
    "items",
    "justify",
    "content",
    "self",
    "place",
    "cursor",
    "select",
    "pointer-events",
    "opacity",
    "brightness",
    "contrast",
    "saturate",
    "sepia",
    "grayscale",
    "invert",
    "blur",
    "drop-shadow",
    "backdrop",
    "scale",
    "rotate",
    "translate",
    "skew",
    "transform",
    "origin",
    "transition",
    "duration",
    "delay",
    "ease",
    "animate",
    "leading",
    "tracking",
    "indent",
    "align",
    "whitespace",
    "hyphens",
    "break",
    "decoration",
    "placeholder",
    "caret",
    "accent",
    "appearance",
    "resize",
    "scroll",
    "snap",
    "touch",
    "will-change",
    "overflow",
    "overscroll",
    "object",
    "aspect",
    "columns",
    "float",
    "clear",
    "box",
    "isolate",
    "fill",
    "stroke",
    "divide",
    "space",
    "mix-blend",
]);

const EXACT_UTILITY_GROUPS: Record<string, string> = {
    underline: "underline",
    "line-through": "line-through",
    "no-underline": "underline",
    truncate: "truncate",
    italic: "font-style",
    "not-italic": "font-style",
    uppercase: "text-transform",
    lowercase: "text-transform",
    capitalize: "text-transform",
    "normal-case": "text-transform",
    antialiased: "font-smoothing",
    "subpixel-antialiased": "font-smoothing",
    "sr-only": "sr",
    "not-sr-only": "sr",
    "text-ellipsis": "text-overflow",
    "text-clip": "text-overflow",
    grow: "grow",
    shrink: "shrink",
};

function isArbitraryColor(value: string): boolean {
    return (
        value.startsWith("[") &&
        (value.includes("#") ||
            value.includes("color:") ||
            value.includes("var(") ||
            value.includes("rgb") ||
            value.includes("hsl") ||
            value.includes("oklch"))
    );
}

function isArbitraryLength(value: string): boolean {
    return value.startsWith("[") && !isArbitraryColor(value);
}

function borderWidthGroup(value: string): string | null {
    if (BORDER_WIDTH_NAMES.has(value) || isArbitraryLength(value)) {
        return "border-width";
    }
    if (BORDER_SIDES.has(value)) {
        return `border-width-${value}`;
    }
    if (value.includes("-")) {
        const [side, ...rest] = value.split("-");
        const remainder = rest.join("-");
        if (
            side &&
            BORDER_SIDES.has(side) &&
            (BORDER_WIDTH_NAMES.has(remainder) || isArbitraryLength(remainder))
        ) {
            return `border-width-${side}`;
        }
    }
    return null;
}

function isRingWidth(value: string): boolean {
    return RING_WIDTH_NAMES.has(value) || isArbitraryLength(value);
}

function splitToken(token: string): { variants: string; utility: string } {
    const quickColon = token.lastIndexOf(":");
    if (quickColon === -1) {
        return { variants: "", utility: token };
    }

    if (!token.includes("[") && !token.includes("(")) {
        return {
            variants: token.slice(0, quickColon + 1),
            utility: token.slice(quickColon + 1),
        };
    }

    let squareDepth = 0;
    let parenDepth = 0;
    let lastColon = -1;

    for (let index = 0; index < token.length; index += 1) {
        const character = token.charAt(index);
        if (character === "[") {
            squareDepth += 1;
        } else if (character === "]") {
            squareDepth -= 1;
        } else if (character === "(") {
            parenDepth += 1;
        } else if (character === ")") {
            parenDepth -= 1;
        } else if (character === ":" && squareDepth === 0 && parenDepth === 0) {
            lastColon = index;
        }
    }

    if (lastColon === -1) {
        return { variants: "", utility: token };
    }

    return {
        variants: token.slice(0, lastColon + 1),
        utility: token.slice(lastColon + 1),
    };
}

function backgroundGroup(rest: string): string {
    if (!rest) {
        return "bg-color";
    }
    if (
        BACKGROUND_PROPERTY_EXACT.has(rest) ||
        BACKGROUND_PROPERTY_PREFIXES.some((prefix) => rest.startsWith(prefix)) ||
        rest.includes("url(")
    ) {
        return "bg-property";
    }
    return "bg-color";
}

function flexGroup(rest: string): string {
    if (
        rest === "row" ||
        rest === "row-reverse" ||
        rest === "col" ||
        rest === "col-reverse" ||
        rest === "wrap" ||
        rest === "wrap-reverse" ||
        rest === "nowrap"
    ) {
        return "flex-flow";
    }
    if (rest === "grow" || rest.startsWith("grow-")) {
        return "grow";
    }
    if (rest === "shrink" || rest.startsWith("shrink-")) {
        return "shrink";
    }
    return "flex";
}

function simpleGroup(name: string): string {
    for (const prefix of TWO_SEGMENT_GROUP_PREFIXES) {
        if (name === prefix || name.startsWith(`${prefix}-`)) {
            return prefix;
        }
    }
    const dash = name.indexOf("-");
    const prefix = dash === -1 ? name : name.slice(0, dash);
    if (SIMPLE_GROUP_PREFIXES.has(prefix)) {
        return prefix;
    }
    return `unique:${name}`;
}

function utilityGroup(utility: string): string {
    let name = utility.startsWith("!") ? utility.slice(1) : utility;
    if (name.startsWith("[")) {
        return name;
    }
    if (name.startsWith("-")) {
        name = name.slice(1);
    }

    const exact = EXACT_UTILITY_GROUPS[name];
    if (exact !== undefined) {
        return exact;
    }
    if (DISPLAY_UTILITIES.has(name)) {
        return "display";
    }
    if (POSITION_UTILITIES.has(name)) {
        return "position";
    }
    if (name === "rounded" || name.startsWith("rounded-")) {
        return "rounded";
    }
    if (name === "border") {
        return "border-width";
    }
    if (name.startsWith("border-")) {
        const rest = name.slice("border-".length);
        if (
            rest === "solid" ||
            rest === "dashed" ||
            rest === "dotted" ||
            rest === "double" ||
            rest === "hidden" ||
            rest === "none"
        ) {
            return "border-style";
        }
        if (rest === "collapse" || rest === "separate") {
            return "border-collapse";
        }
        return borderWidthGroup(rest) ?? "border-color";
    }
    if (name === "ring") {
        return "ring-width";
    }
    if (name.startsWith("ring-offset-")) {
        const rest = name.slice("ring-offset-".length);
        return isRingWidth(rest) ? "ring-offset-width" : "ring-offset-color";
    }
    if (name.startsWith("ring-")) {
        const rest = name.slice("ring-".length);
        if (rest === "inset") {
            return "ring-inset";
        }
        return isRingWidth(rest) ? "ring-width" : "ring-color";
    }
    if (name.startsWith("bg-")) {
        return backgroundGroup(name.slice("bg-".length));
    }
    if (name.startsWith("text-")) {
        const rest = name.slice("text-".length);
        return TEXT_SIZE_NAMES.has(rest) || isArbitraryLength(rest) ? "text-size" : "text-color";
    }
    if (name.startsWith("font-")) {
        const rest = name.slice("font-".length);
        return FONT_WEIGHT_NAMES.has(rest) ? "font-weight" : "font-family";
    }
    if (name === "shadow" || name.startsWith("shadow-")) {
        return "shadow";
    }
    if (name === "outline") {
        return "outline-width";
    }
    if (name.startsWith("outline-offset-")) {
        return "outline-offset";
    }
    if (name.startsWith("outline-")) {
        const rest = name.slice("outline-".length);
        if (
            rest === "none" ||
            rest === "hidden" ||
            rest === "dashed" ||
            rest === "dotted" ||
            rest === "double"
        ) {
            return "outline-style";
        }
        return isRingWidth(rest) ? "outline-width" : "outline-color";
    }
    if (name.startsWith("underline-offset-")) {
        return "underline-offset";
    }
    if (name.startsWith("flex-")) {
        return flexGroup(name.slice("flex-".length));
    }
    return simpleGroup(name);
}

const MERGE_CACHE_LIMIT = 256;
const mergeCache = new Map<string, string>();

/**
 * Lightweight class merger for Button internals.
 * Avoids pulling `tailwind-merge` into the consumer Button bundle while still
 * resolving the conflict groups used by Button presets and custom overrides.
 */
export function mergeButtonClasses(...inputs: Array<string | false | null | undefined>): string {
    let cacheKey = "";
    for (const input of inputs) {
        if (input) {
            cacheKey += `${input}\u0000`;
        }
    }

    const cached = mergeCache.get(cacheKey);
    if (cached !== undefined) {
        return cached;
    }

    const result: string[] = [];
    const positions = new Map<string, number>();

    for (const input of inputs) {
        if (!input) {
            continue;
        }
        const tokens =
            input.includes("\n") || input.includes("\t") ? input.split(/\s+/) : input.split(" ");
        for (const token of tokens) {
            if (!token) {
                continue;
            }
            const { variants, utility } = splitToken(token);
            const key = variants + utilityGroup(utility);
            const previous = positions.get(key);
            if (previous !== undefined) {
                result[previous] = "";
            }
            positions.set(key, result.length);
            result.push(token);
        }
    }

    const merged = result.filter((token) => token.length > 0).join(" ");
    if (mergeCache.size >= MERGE_CACHE_LIMIT) {
        mergeCache.clear();
    }
    mergeCache.set(cacheKey, merged);
    return merged;
}
