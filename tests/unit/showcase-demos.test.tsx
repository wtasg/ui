import * as React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import OfferingComparisonDemoPage from "../../src/apps/showcase/src/OfferingComparisonDemoPage";

describe("showcase offering comparison demo", () => {
    it("updates layout controls and wires card actions to consumer state", async () => {
        const renderCodeBlock = vi.fn((code: string, label: string) => (
            <pre data-testid="code" aria-label={label}>
                {code}
            </pre>
        ));

        render(<OfferingComparisonDemoPage renderCodeBlock={renderCodeBlock} />);

        const heading = screen.getByRole("heading", { name: "Compare plans for your team" });
        const section = heading.closest("section");
        const region = screen.getByRole("region", { name: "Compare plans for your team" });

        expect(section?.getAttribute("data-height")).toBe("normal");
        expect(region.children).toHaveLength(3);
        expect(screen.getByRole("status").textContent).toBe("No plan selected yet.");

        fireEvent.click(screen.getByRole("button", { name: "Short (500px)" }));
        expect(section?.getAttribute("data-height")).toBe("short");
        expect(
            screen.getByRole("button", { name: "Short (500px)" }).getAttribute("aria-pressed"),
        ).toBe("true");

        fireEvent.click(screen.getByRole("button", { name: "5 plans" }));
        expect(region.children).toHaveLength(5);
        expect(screen.getAllByRole("link", { name: "API docs" })[0]?.getAttribute("href")).toBe(
            "#/component/OfferingComparison",
        );

        const recommendedCard = region.querySelector<HTMLElement>('[data-recommended="true"]');
        expect(recommendedCard).not.toBeNull();
        if (!recommendedCard) {
            return;
        }

        fireEvent.click(within(recommendedCard).getByRole("button", { name: "Learn more" }));
        expect(await screen.findByRole("dialog")).toBeTruthy();
        expect(screen.getByRole("heading", { name: "Team plan details" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Close details" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());

        fireEvent.click(within(recommendedCard).getByRole("button", { name: "Accept plan" }));
        expect(screen.getByRole("status").textContent).toBe("Team is now the selected plan.");

        expect(renderCodeBlock).toHaveBeenCalledWith(
            expect.stringContaining('height="short"'),
            "Offering comparison example",
        );
    });
});
