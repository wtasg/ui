import { describe, expect, it } from "vitest";
import {
    escapeCodeSpan,
    escapeMarkdownText,
    escapeTableCell,
} from "../../scripts/lib/markdown.js";

describe("Markdown escaping for generated docs", () => {
    it("escapes HTML entities and pipes in prose", () => {
        expect(escapeMarkdownText("<script>alert('x')</script> & more")).toBe(
            "&lt;script&gt;alert('x')&lt;/script&gt; &amp; more",
        );
        expect(escapeTableCell("left & right | up")).toBe("left &amp; right \\| up");
    });

    it("collapses whitespace and does not double-escape", () => {
        expect(escapeTableCell(" a\n\t b ")).toBe("a b");
        expect(escapeTableCell("<b>|</b>")).toBe("&lt;b&gt;\\|&lt;/b&gt;");
    });

    it("keeps code spans literal while escaping table delimiters", () => {
        expect(escapeCodeSpan("Array<string> | null")).toBe(
            "Array<string> \\| null",
        );
        expect(escapeCodeSpan("Promise<Record<string, unknown>>")).toBe(
            "Promise<Record<string, unknown>>",
        );
    });
});
