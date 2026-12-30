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
        fireEvent.click(screen.getByRole("button", { name: "Copy --color-red-500" }));
        expect(screen.getByText("--color-red-500", { selector: "code" })).toBeTruthy();
    });
});

describe("globals.css palette @theme integration", () => {
    it("imports colors.generated.css and registers all 16 × 9 tokens in @theme inline", () => {
        const globalsCss = fs.readFileSync(path.join(STYLES_DIR, "globals.css"), "utf8");
        expect(globalsCss).toContain('@import "./colors.generated.css";');
        expect(globalsCss).toContain("@theme inline {");

        const roles = ["soft", "border", "outline", "text"];
        for (const color of palette.colors) {
            for (const step of palette.steps) {
                const token = `--color-${color.name}-${step}`;
                expect(globalsCss).toContain(`${token}: var(${token});`);
            }
            for (const role of roles) {
                const token = `--color-${color.name}-${role}`;
                expect(globalsCss).toContain(`${token}: var(${token});`);
            }
        }
    });
});
