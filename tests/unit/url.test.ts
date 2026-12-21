// @vitest-environment node
/* eslint-disable no-script-url -- test fixtures intentionally contain unsafe URL schemes */
import { describe, expect, it } from "vitest";
import {
    getSafeLinkRel,
    sanitizeImageSrc,
    sanitizeLinkHref,
} from "../../src/packages/ui/src/utils/url";

describe("URL sanitization", () => {
    it("allows relative and explicitly allowed link schemes", () => {
        expect(sanitizeLinkHref("/docs")).toBe("/docs");
        expect(sanitizeLinkHref("  /docs?tab=api#top  ")).toBe("/docs?tab=api#top");
        expect(sanitizeLinkHref("#section")).toBe("#section");
        expect(sanitizeLinkHref("//example.com/path")).toBe("//example.com/path");
        expect(sanitizeLinkHref("https://example.com")).toBe("https://example.com");
        expect(sanitizeLinkHref("http://example.com")).toBe("http://example.com");
        expect(sanitizeLinkHref("mailto:hello@example.com")).toBe("mailto:hello@example.com");
        expect(sanitizeLinkHref("tel:+15555550123")).toBe("tel:+15555550123");
        expect(sanitizeLinkHref("sms:+15555550123")).toBe("sms:+15555550123");
    });

    it("rejects unsafe or obfuscated link schemes", () => {
        expect(sanitizeLinkHref("javascript:alert(1)")).toBeUndefined();
        expect(sanitizeLinkHref("JaVaScRiPt:alert(1)")).toBeUndefined();
        expect(sanitizeLinkHref("java\nscript:alert(1)")).toBeUndefined();
        expect(sanitizeLinkHref("java\tscript:alert(1)")).toBeUndefined();
        expect(sanitizeLinkHref("data:text/html,<script>alert(1)</script>")).toBeUndefined();
        expect(sanitizeLinkHref("vbscript:msgbox(1)")).toBeUndefined();
        expect(sanitizeLinkHref("file:///etc/passwd")).toBeUndefined();
        expect(sanitizeLinkHref("javascript\u0000:alert(1)")).toBeUndefined();
        expect(sanitizeLinkHref("   ")).toBeUndefined();
        expect(sanitizeLinkHref(undefined)).toBeUndefined();
    });

    it("allows safe image sources and blocks script-capable ones", () => {
        expect(sanitizeImageSrc("/avatar.png")).toBe("/avatar.png");
        expect(sanitizeImageSrc("https://cdn.example.com/avatar.png")).toBe(
            "https://cdn.example.com/avatar.png",
        );
        expect(sanitizeImageSrc("blob:https://example.com/123")).toBe(
            "blob:https://example.com/123",
        );
        expect(sanitizeImageSrc("data:image/png;base64,iVBORw0KGgo=")).toBe(
            "data:image/png;base64,iVBORw0KGgo=",
        );
        expect(sanitizeImageSrc("data:image/svg+xml,<svg onload=alert(1)>")).toBeUndefined();
        expect(sanitizeImageSrc("data:text/html,<script>alert(1)</script>")).toBeUndefined();
        expect(sanitizeImageSrc("javascript:alert(1)")).toBeUndefined();
        expect(sanitizeImageSrc("java\nscript:alert(1)")).toBeUndefined();
        expect(sanitizeImageSrc("   ")).toBeUndefined();
        expect(sanitizeImageSrc(undefined)).toBeUndefined();
    });

    it("hardens rel for new browser contexts while preserving safe tokens", () => {
        expect(getSafeLinkRel("_blank", "noreferrer")).toBe("noreferrer noopener");
        expect(getSafeLinkRel("_blank", "opener custom")).toBe("custom noopener noreferrer");
        expect(getSafeLinkRel("new-window", undefined)).toBe("noopener noreferrer");
        expect(getSafeLinkRel("_self", "nofollow")).toBe("nofollow");
        expect(getSafeLinkRel("_parent", "noopener")).toBe("noopener");
        expect(getSafeLinkRel(undefined, "nofollow")).toBe("nofollow");
        expect(getSafeLinkRel(undefined, undefined)).toBeUndefined();
    });
});
