// Control characters are intentionally matched to reject parser-obfuscated URLs.
// eslint-disable-next-line no-control-regex
const ASCII_CONTROL_PATTERN = /[\u0000-\u001f\u007f]/;
// eslint-disable-next-line no-control-regex
const SCHEME_DETECTION_WHITESPACE_PATTERN = /[\u0000-\u0020\u007f]+/g;
const SCHEME_PATTERN = /^([a-z][a-z0-9+.-]*):/i;

const SAFE_LINK_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:", "sms:"]);
const SAFE_IMAGE_PROTOCOLS = new Set(["http:", "https:", "blob:"]);
// Raster data images are safe in an <img> context. SVG data URLs are rejected
// because they can carry scripts or external references.
const SAFE_IMAGE_DATA_URL_PATTERN = /^data:image\/(?:png|jpe?g|gif|webp|avif);/i;

function getProtocol(value: string): string | null {
    const normalized = value.replace(SCHEME_DETECTION_WHITESPACE_PATTERN, "");
    const match = SCHEME_PATTERN.exec(normalized);
    const scheme = match?.[1];
    return scheme ? `${scheme.toLowerCase()}:` : null;
}

/**
 * Validate a navigational URL before passing it to an anchor.
 *
 * Relative URLs (including hash and query links) and an explicit allowlist of
 * safe schemes are accepted. Dangerous or unknown schemes such as
 * `javascript:`, `data:`, and `vbscript:` are rejected. ASCII control
 * characters are rejected to prevent browser URL parser obfuscation.
 */
export function sanitizeLinkHref(value: string | undefined | null): string | undefined {
    if (typeof value !== "string" || ASCII_CONTROL_PATTERN.test(value)) {
        return undefined;
    }

    const trimmed = value.trim();
    if (!trimmed) {
        return undefined;
    }

    const protocol = getProtocol(trimmed);
    if (protocol && !SAFE_LINK_PROTOCOLS.has(protocol)) {
        return undefined;
    }

    return trimmed;
}

/**
 * Validate an image source before passing it to an <img> element.
 *
 * Relative URLs, HTTP(S), blob URLs, and raster data images are accepted.
 * Script-capable or unknown schemes are rejected.
 */
export function sanitizeImageSrc(value: string | undefined | null): string | undefined {
    if (typeof value !== "string" || ASCII_CONTROL_PATTERN.test(value)) {
        return undefined;
    }

    const trimmed = value.trim();
    if (!trimmed) {
        return undefined;
    }

    const protocol = getProtocol(trimmed);
    if (!protocol || SAFE_IMAGE_PROTOCOLS.has(protocol)) {
        return trimmed;
    }

    if (protocol === "data:") {
        const normalized = trimmed.replace(SCHEME_DETECTION_WHITESPACE_PATTERN, "");
        return SAFE_IMAGE_DATA_URL_PATTERN.test(normalized) ? trimmed : undefined;
    }

    return undefined;
}

/**
 * Harden `rel` for targets that open a new browsing context. Explicit safe
 * tokens are preserved, while `opener` is stripped and `noopener noreferrer`
 * are added.
 */
export function getSafeLinkRel(
    target: string | undefined | null,
    rel: string | undefined | null,
): string | undefined {
    const normalizedRel = typeof rel === "string" ? rel.trim() : "";
    const normalizedTarget = typeof target === "string" ? target.trim().toLowerCase() : "";

    if (
        !normalizedTarget ||
        normalizedTarget === "_self" ||
        normalizedTarget === "_top" ||
        normalizedTarget === "_parent"
    ) {
        return normalizedRel || undefined;
    }

    const tokens = new Set(
        normalizedRel
            .split(/\s+/)
            .filter(Boolean)
            .map((token) => token.toLowerCase())
            .filter((token) => token !== "opener"),
    );
    tokens.add("noopener");
    tokens.add("noreferrer");

    return [...tokens].join(" ");
}
