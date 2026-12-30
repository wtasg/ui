// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
    BUTTON_PRIORITIES,
    BUTTON_SHAPES,
    BUTTON_SIZES,
    LEGACY_BUTTON_RADII,
    LEGACY_BUTTON_SIZES,
    LEGACY_BUTTON_VARIANTS,
} from "../../src/packages/ui/src/primitives/button.constants";
import {
    getButtonClasses,
    resolveButtonPriority,
    resolveButtonShape,
} from "../../src/packages/ui/src/primitives/button.styles";

describe("button styles", () => {
    it("exposes the supported button option lists", () => {
        expect(BUTTON_SHAPES).toEqual([
            "rectangle",
            "square",
            "round",
            "circle",
            "squircle",
            "link",
        ]);
        expect(BUTTON_PRIORITIES).toHaveLength(8);
        expect(BUTTON_SIZES).toEqual(["xs", "sm", "md", "lg", "xl"]);
        expect(LEGACY_BUTTON_VARIANTS).toHaveLength(7);
        expect(LEGACY_BUTTON_SIZES).toEqual(["default", "icon"]);
        expect(LEGACY_BUTTON_RADII).toEqual(["default", "px4", "percent4", "full"]);
    });
    it("resolves explicit priorities and shapes first", () => {
        expect(resolveButtonPriority("danger", "outline")).toBe("danger");
        expect(resolveButtonShape("circle", "full")).toBe("circle");
    });

    it("falls back to primary and rectangle when no options are supplied", () => {
        expect(resolveButtonPriority()).toBe("primary");
        expect(resolveButtonShape()).toBe("rectangle");
    });

    it("maps every legacy variant to a priority", () => {
        expect(resolveButtonPriority(undefined, "default")).toBe("primary");
        expect(resolveButtonPriority(undefined, "destructive")).toBe("danger");
        expect(resolveButtonPriority(undefined, "outline")).toBe("tertiary");
        expect(resolveButtonPriority(undefined, "minimal")).toBe("secondary");
        expect(resolveButtonPriority(undefined, "gradient")).toBe("primary");
        expect(resolveButtonPriority(undefined, "elevated")).toBe("primary");
        expect(resolveButtonPriority(undefined, "glass")).toBe("secondary");
    });

    it("maps every legacy radius to a shape", () => {
        expect(resolveButtonShape(undefined, "default")).toBe("rectangle");
        expect(resolveButtonShape(undefined, "px4")).toBe("rectangle");
        expect(resolveButtonShape(undefined, "percent4")).toBe("squircle");
        expect(resolveButtonShape(undefined, "full")).toBe("round");
    });

    it("passes through non-legacy priorities", () => {
        expect(resolveButtonPriority(undefined, "success")).toBe("success");
    });

    it("normalizes legacy sizes and icon-only shapes", () => {
        expect(getButtonClasses({ shape: "rectangle", priority: "primary" })).toContain("h-10");
        expect(
            getButtonClasses({ shape: "rectangle", priority: "primary", size: "default" }),
        ).toContain("h-10");
        expect(
            getButtonClasses({ shape: "rectangle", priority: "primary", size: "icon" }),
        ).toContain("w-10");
        expect(getButtonClasses({ shape: "circle", priority: "primary", size: "lg" })).toContain(
            "h-12",
        );
        expect(getButtonClasses({ shape: "square", priority: "primary", size: "xs" })).toContain(
            "w-6",
        );
    });

    it("combines custom classes and full width styling", () => {
        const classes = getButtonClasses({
            shape: "rectangle",
            priority: "primary",
            size: "sm",
            fullWidth: true,
            className: "custom-class",
        });

        expect(classes).toContain("w-full");
        expect(classes).toContain("custom-class");
        expect(classes).toContain("h-8");
    });

    it("caches base classes without leaking custom classes between calls", () => {
        const options = { shape: "rectangle", priority: "primary", size: "md" } as const;
        const base = getButtonClasses(options);
        const customized = getButtonClasses({ ...options, className: "h-20 custom-class" });
        const cached = getButtonClasses(options);

        expect(customized).toContain("h-20");
        expect(customized).not.toContain("h-10");
        expect(cached).toBe(base);
        expect(cached).not.toContain("custom-class");
        expect(cached).toContain("h-10");
    });

    it("deduplicates conflicting background classes for link shape with primary priority", () => {
        const classes = getButtonClasses({ shape: "link", priority: "primary" });

        expect(classes).toContain("bg-primary-600");
        expect(classes).not.toContain("bg-transparent");
    });
});
