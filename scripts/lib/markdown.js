function normalizeInlineText(value) {
    return String(value).replace(/\s+/g, " ").trim();
}

function escapeHtmlEntities(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

export function escapeCodeSpan(value) {
    return normalizeInlineText(value).replace(/\|/g, "\\|");
}

export function escapeTableCell(value) {
    return escapeHtmlEntities(normalizeInlineText(value)).replace(/\|/g, "\\|");
}

export function escapeMarkdownText(value) {
    return escapeHtmlEntities(normalizeInlineText(value));
}
