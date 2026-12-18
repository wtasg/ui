const MARKDOWN_DELIMITER_PATTERN = /[\\`*_[\]|~#!]/g;
const LEADING_UNORDERED_LIST_PATTERN = /^[-+]/;
const LEADING_ORDERED_LIST_PATTERN = /^(\d+)([.)])(?=\s|$)/;

function normalizeInlineText(value) {
    return String(value).replace(/\s+/g, " ").trim();
}

function escapeHtmlEntities(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function escapeMarkdownDelimiters(value) {
    return value
        .replace(MARKDOWN_DELIMITER_PATTERN, "\\$&")
        .replace(LEADING_UNORDERED_LIST_PATTERN, "\\$&")
        .replace(LEADING_ORDERED_LIST_PATTERN, "$1\\$2");
}

function escapeMarkdownInline(value) {
    return escapeMarkdownDelimiters(escapeHtmlEntities(normalizeInlineText(value)));
}

/**
 * Escape prose/table-cell text so generated Markdown renders the original
 * characters literally instead of HTML, links, images, emphasis, code, or
 * block markers.
 */
export function escapeTableCell(value) {
    return escapeMarkdownInline(value);
}

export function escapeMarkdownText(value) {
    return escapeMarkdownInline(value);
}

/**
 * Wrap a value in a Markdown code span that cannot be broken out of by
 * backticks and remains a single table cell.
 */
export function formatCodeSpan(value) {
    const text = normalizeInlineText(value).replace(/\|/g, "\\|");
    const longestBacktickRun = Math.max(
        0,
        ...(text.match(/`+/g) ?? []).map((run) => run.length),
    );
    const fence = "`".repeat(longestBacktickRun + 1);
    const needsPadding =
        text.startsWith("`") ||
        text.endsWith("`") ||
        (text.startsWith(" ") && text.endsWith(" ") && text.trim().length > 0);
    const padding = needsPadding ? " " : "";

    return `${fence}${padding}${text}${padding}${fence}`;
}
