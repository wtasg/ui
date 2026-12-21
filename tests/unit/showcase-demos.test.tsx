import * as React from "react";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import OfferingComparisonDemoPage from "../../src/apps/showcase/src/OfferingComparisonDemoPage";
import SaasPrimitivesDemoPage from "../../src/apps/showcase/src/SaasPrimitivesDemoPage";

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

describe("showcase SaaS primitives demo", () => {
    it("composes the foundational primitives with working interactions", async () => {
        render(<SaasPrimitivesDemoPage />);

        expect(screen.getByRole("heading", { level: 1, name: "SaaS primitives" })).toBeTruthy();
        expect(screen.getByText("$6,986")).toBeTruthy();
        expect(screen.getByText("Acme Inc.")).toBeTruthy();
        expect(screen.getByText("No archived workspaces")).toBeTruthy();
        expect(screen.getByText(/Workspace created/)).toBeTruthy();
        expect(screen.getByText(/import \{ DataTable/)).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Go to next page" }));
        expect(screen.getByText("Umbrella Labs")).toBeTruthy();
        expect(screen.queryByText("Acme Inc.")).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Go to previous page" }));
        expect(screen.getByText("Acme Inc.")).toBeTruthy();

        const checklist = screen.getByRole("region", { name: "Onboarding checklist" });
        fireEvent.click(within(checklist).getByRole("button", { name: "Next" }));
        expect(
            within(checklist)
                .getByRole("button", { name: /Workspace/ })
                .getAttribute("aria-current"),
        ).toBeNull();
        expect(
            within(checklist)
                .getByRole("button", { name: /Billing/ })
                .getAttribute("aria-current"),
        ).toBe("step");

        const settings = screen.getByRole("region", { name: "Team settings" });
        const input = within(settings).getByRole("combobox", { name: "Assign reviewers" });
        fireEvent.focus(input);
        fireEvent.click(within(settings).getByRole("option", { name: /Engineering/ }));
        expect(within(settings).getByRole("button", { name: "Remove Engineering" })).toBeTruthy();

        const file = new File(["hello"], "policy.txt", { type: "text/plain" });
        const fileInput = within(settings).getByLabelText(/Upload workspace documents/);
        fireEvent.change(fileInput, { target: { files: [file] } });
        expect(within(settings).getByText("policy.txt")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Delete workspace" }));
        const dialog = await screen.findByRole("dialog");
        fireEvent.click(within(dialog).getByRole("button", { name: "Delete workspace" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(screen.getByText("Workspace deletion confirmed.")).toBeTruthy();
    });
});
