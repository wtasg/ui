import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ColorsPage from "../../src/apps/showcase/src/ColorsPage";
import palette from "../../src/packages/ui/src/styles/palette.json";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const STYLES_DIR = path.resolve(HERE, "../../src/packages/ui/src/styles");

describe("ColorsPage", () => {
    it("renders all 16 palette rows and toggles theme/contrast modes", () => {
        render(<ColorsPage />);

        expect(screen.getByRole("heading", { level: 1, name: "Colors" })).toBeTruthy();

        for (const color of palette.colors) {
            expect(screen.getByTestId(`palette-row-${color.name}`)).toBeTruthy();
        }

        const preview = screen.getByTestId("colors-preview");
        expect(preview.getAttribute("data-theme")).toBe("light");
        expect(preview.getAttribute("data-contrast")).toBe("normal");

        fireEvent.click(screen.getByRole("button", { name: "Dark" }));
        expect(preview.getAttribute("data-theme")).toBe("dark");
        expect(screen.getByText("Dark", { selector: "strong" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "High contrast" }));
        expect(preview.getAttribute("data-contrast")).toBe("high");
        expect(screen.getByText("Dark + High contrast", { selector: "strong" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Reset" }));
        expect(preview.getAttribute("data-theme")).toBe("light");
        expect(preview.getAttribute("data-contrast")).toBe("normal");
    });

    it("announces selected token when a swatch is clicked", () => {
        render(<ColorsPage />);
        fireEvent.click(screen.getByRole("button", { name: "Copy --ui-color-red-500" }));
        expect(screen.getByText("--ui-color-red-500", { selector: "code" })).toBeTruthy();
    });
});

describe("opt-in palette CSS hygiene", () => {
    it("keeps globals.css free of colors.generated.css and declares decoupled --ui-color-* defaults", () => {
        const globalsCss = fs.readFileSync(path.join(STYLES_DIR, "globals.css"), "utf8");
        expect(globalsCss).not.toContain("colors.generated.css");
        expect(globalsCss).not.toContain("--color-red-500:");
        expect(globalsCss).not.toContain("--color-green-700:");
        expect(globalsCss).not.toContain("--color-gold-500:");

        for (const token of [
            "--ui-color-primary:",
            "--ui-color-danger:",
            "--ui-color-danger-soft:",
            "--ui-color-success:",
            "--ui-color-warning:",
            "--ui-color-info:",
        ]) {
            expect(globalsCss).toContain(token);
        }

        const generatedCss = fs.readFileSync(path.join(STYLES_DIR, "colors.generated.css"), "utf8");
        expect(generatedCss).not.toMatch(/^\s*--color-/m);
        expect(generatedCss).toContain("--ui-color-red-500:");

        const colorsPageSrc = fs.readFileSync(
            path.resolve(HERE, "../../src/apps/showcase/src/ColorsPage.tsx"),
            "utf8",
        );
        expect(colorsPageSrc).toContain('import "@wtasnorg/ui/colors.css";');
    });
});
