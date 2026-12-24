import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import ThemeStudioPage, { getContrastRatio } from "../../src/apps/showcase/src/ThemeStudioPage";

describe("ThemeStudioPage", () => {
    it("calculates accurate WCAG contrast ratios", () => {
        expect(getContrastRatio("#000000", "#ffffff")).toBe(21);
        expect(getContrastRatio("#ffffff", "#ffffff")).toBe(1);
        expect(getContrastRatio("#2563eb", "#ffffff")).toBeGreaterThan(4.5);
    });

    it("selects a preset from the route parameter", () => {
        const { rerender } = render(<ThemeStudioPage preset="Emerald" />);
        expect(screen.getByText(/--color-primary-600: #059669/)).toBeTruthy();

        rerender(<ThemeStudioPage preset="Violet" />);
        expect(screen.getByText(/--color-primary-600: #7c3aed/)).toBeTruthy();
    });

    it("switches presets, toggles dark/high-contrast/RTL modes, and updates exported CSS", () => {
        render(<ThemeStudioPage />);

        expect(screen.getByRole("heading", { level: 1 })).toBeTruthy();
        expect(screen.getByText(/--color-primary-600: #2563eb/)).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Emerald" }));
        expect(screen.getByText(/--color-primary-600: #059669/)).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Dark" }));
        fireEvent.click(screen.getByRole("button", { name: "High contrast" }));
        fireEvent.click(screen.getByRole("button", { name: "LTR" }));
        expect(screen.getByText(/Emerald \(dark, high, RTL\)/i)).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Reset defaults" }));
        expect(screen.getByText(/--color-primary-600: #2563eb/)).toBeTruthy();
    });
});
