import { describe, expect, it } from "vitest";
import {
    escapeMarkdownText,
    escapeTableCell,
    formatCodeSpan,
} from "../../scripts/lib/markdown.js";

describe("Markdown escaping for generated docs", () => {
    it("escapes HTML entities and pipes in prose", () => {
        expect(escapeMarkdownText("<script>alert('x')</script> & more")).toBe(
            "&lt;script&gt;alert('x')&lt;/script&gt; &amp; more",
        );
        expect(escapeTableCell("left & right | up")).toBe("left &amp; right \\| up");
    });

    it("neutralizes links, images, code, emphasis, and block markers", () => {
        expect(escapeMarkdownText("[click](javascript:alert(1))")).toBe(
            "\\[click\\](javascript:alert(1))",
        );
        expect(escapeMarkdownText("![alt](https://evil.example/image.png)")).toBe(
            "\\!\\[alt\\](https://evil.example/image.png)",
        );
        expect(escapeMarkdownText("`code` *em* _u_ ~x~ # heading")).toBe(
            "\\`code\\` \\*em\\* \\_u\\_ \\~x\\~ \\# heading",
        );
        expect(escapeMarkdownText("- list item")).toBe("\\- list item");
        expect(escapeMarkdownText("1. list item")).toBe("1\\. list item");
        expect(escapeMarkdownText("back\\slash")).toBe("back\\\\slash");
    });

    it("collapses whitespace and does not double-escape", () => {
        expect(escapeTableCell(" a\n\t b ")).toBe("a b");
        expect(escapeTableCell("<b>|</b>")).toBe("&lt;b&gt;\\|&lt;/b&gt;");
    });

    it("formats code spans safely without breaking on backticks or table pipes", () => {
        expect(formatCodeSpan("Array<string> | null")).toBe(
            "`Array<string> \\| null`",
        );
        expect(formatCodeSpan("Promise<Record<string, unknown>>")).toBe(
            "`Promise<Record<string, unknown>>`",
        );
        expect(formatCodeSpan("`code`")).toBe("`` `code` ``");
    });
});
