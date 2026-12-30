// @vitest-environment node
import { describe, expect, it } from "vitest";
import { parseRoute } from "../../src/apps/showcase/src/App";

describe("showcase hash routing", () => {
    it("decodes valid path segments", () => {
        expect(parseRoute("#/component/Button")).toEqual({
            page: "component",
            name: "Button",
        });
        expect(parseRoute("#/component/Form%20Checkbox")).toEqual({
            page: "component",
            name: "Form Checkbox",
        });
        expect(parseRoute("#/category/primitives?q=button")).toEqual({
            page: "category",
            category: "primitives",
            query: "button",
        });
    });

    it("falls back to the raw segment for malformed percent escapes", () => {
        expect(parseRoute("#/component/%")).toEqual({
            page: "component",
            name: "%",
        });
        expect(parseRoute("#/category/%E0%A4%A?q=%")).toEqual({
            page: "category",
            category: "%E0%A4%A",
            query: "%",
        });
    });

    it("falls back to the home route for unknown paths", () => {
        expect(parseRoute("#/unknown")).toEqual({ page: "home" });
        expect(parseRoute("")).toEqual({ page: "home" });
    });

    it("parses the feature and panels demo routes", () => {
        expect(parseRoute("#/features")).toEqual({ page: "features" });
        expect(parseRoute("#/panels")).toEqual({ page: "panels" });
        expect(parseRoute("#/saas")).toEqual({ page: "saas" });
        expect(parseRoute("#/billing")).toEqual({ page: "billing" });
        expect(parseRoute("#/colors")).toEqual({ page: "colors" });
    });

    it("parses Theme Studio preset deep links", () => {
        expect(parseRoute("#/theme-studio")).toEqual({ page: "theme-studio" });
        expect(parseRoute("#/theme-studio?preset=Emerald")).toEqual({
            page: "theme-studio",
            preset: "Emerald",
        });
    });
});
