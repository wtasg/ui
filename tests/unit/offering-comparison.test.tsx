import * as React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    OfferingCard,
    OfferingCardActions,
    OfferingCardBody,
    OfferingCardFooter,
    OfferingCardMedia,
    OfferingComparison,
} from "@repo/ui";

describe("offering comparison", () => {
    it("renders a shared title, labelled scroll region, and height variants", () => {
        const { rerender } = render(
            <OfferingComparison title="Choose a plan">
                <OfferingCard data-testid="card">Starter</OfferingCard>
            </OfferingComparison>,
        );

        const heading = screen.getByRole("heading", { level: 2, name: "Choose a plan" });
        const region = screen.getByRole("region", { name: "Choose a plan" });
        const section = heading.closest("section");
        const card = screen.getByTestId("card");

        expect(region.tabIndex).toBe(0);
        expect(region.className).toContain("overflow-x-auto");
        expect(region.className).toContain("overflow-y-hidden");
        expect(region.className).toContain("items-stretch");
        expect(region.className).toContain("justify-center-safe");
        expect(region.className).toContain("snap-x");
        expect(region.className).toContain("p-2");
        expect(region.className).not.toContain("-mx-1");
        expect(region.className).toContain("[&>*]:min-h-[var(--offering-card-min-height,700px)]");
        expect(section?.getAttribute("data-height")).toBe("normal");
        expect(section?.className).toContain("[--offering-card-min-height:700px]");
        expect(card.className).not.toContain("min-h-");
        expect(card.className).toContain("overflow-hidden");
        expect(card.className).not.toContain("overflow-y-auto");

        rerender(
            <OfferingComparison title="Choose a plan" height="short">
                <OfferingCard data-testid="card">Starter</OfferingCard>
            </OfferingComparison>,
        );

        expect(section?.getAttribute("data-height")).toBe("short");
        expect(section?.className).toContain("[--offering-card-min-height:500px]");

        rerender(
            <OfferingComparison title="Choose a plan" height="long" headingAs="h3">
                <OfferingCard data-testid="card">Starter</OfferingCard>
            </OfferingComparison>,
        );

        expect(screen.getByRole("heading", { level: 3, name: "Choose a plan" })).toBeTruthy();
        expect(section?.getAttribute("data-height")).toBe("long");
        expect(section?.className).toContain("[--offering-card-min-height:900px]");
    });

    it("omits the title and uses a fallback label when none is provided", () => {
        render(
            <OfferingComparison scrollLabel="Compare add-ons">
                <OfferingCard>Starter</OfferingCard>
            </OfferingComparison>,
        );

        expect(screen.queryByRole("heading")).toBeNull();
        expect(screen.getByRole("region", { name: "Compare add-ons" })).toBeTruthy();
        expect(screen.getByRole("region").hasAttribute("scrolllabel")).toBe(false);
    });

    it("renders optional card regions and forwards variants, classes, and refs", () => {
        const mediaRef = React.createRef<HTMLDivElement>();
        const bodyRef = React.createRef<HTMLDivElement>();
        const footerRef = React.createRef<HTMLDivElement>();

        render(
            <OfferingCard data-testid="card" variant="elevated" className="custom-card">
                <OfferingCardMedia ref={mediaRef} data-testid="media">
                    Media
                </OfferingCardMedia>
                <OfferingCardBody ref={bodyRef} data-testid="body">
                    Body
                </OfferingCardBody>
                <OfferingCardFooter ref={footerRef} data-testid="footer">
                    Footer
                </OfferingCardFooter>
            </OfferingCard>,
        );

        const card = screen.getByTestId("card");

        expect(card.className).toContain("shadow-medium");
        expect(card.className).toContain("custom-card");
        expect(card.className).toContain("flex-col");
        expect(mediaRef.current).toBe(screen.getByTestId("media"));
        expect(bodyRef.current?.className).toContain("flex-1");
        expect(footerRef.current?.className).toContain("mt-auto");
        expect(footerRef.current?.className).not.toContain("absolute");
    });

    it("forwards refs and merges custom classes on the comparison group", () => {
        const groupRef = React.createRef<HTMLElement>();

        render(
            <OfferingComparison
                ref={groupRef}
                data-testid="group"
                className="custom-group"
                title="Plans"
            >
                <OfferingCard>Starter</OfferingCard>
            </OfferingComparison>,
        );

        const group = screen.getByTestId("group");
        expect(groupRef.current).toBe(group);
        expect(group.className).toContain("custom-group");
        expect(group.className).toContain("flex-col");
    });

    it("marks a recommended card with an inset outline and screen-reader text", () => {
        const { rerender } = render(
            <OfferingCard data-testid="card" recommended>
                Team
            </OfferingCard>,
        );

        const card = screen.getByTestId("card");

        expect(card.getAttribute("data-recommended")).toBe("true");
        expect(card.className).toContain("outline-2");
        expect(card.className).toContain("-outline-offset-2");
        expect(card.className).toContain("outline-primary-600");
        expect(within(card).getByText("Recommended").className).toContain("sr-only");

        rerender(
            <OfferingCard data-testid="card" recommended recommendedLabel="Empfohlen">
                Team
            </OfferingCard>,
        );

        expect(within(screen.getByTestId("card")).getByText("Empfohlen").className).toContain(
            "sr-only",
        );

        rerender(
            <OfferingCard data-testid="card" recommended recommendedLabel={null}>
                Team
            </OfferingCard>,
        );

        expect(within(screen.getByTestId("card")).queryByText("Recommended")).toBeNull();

        rerender(<OfferingCard data-testid="card">Team</OfferingCard>);

        expect(screen.getByTestId("card").hasAttribute("data-recommended")).toBe(false);
        expect(screen.getByTestId("card").className).not.toContain("outline-2");
    });

    it("renders link, popup, and state actions with the right semantics", () => {
        const onLearnMore = vi.fn();
        const onAccept = vi.fn();

        render(
            <OfferingCard>
                <OfferingCardFooter>
                    <OfferingCardActions
                        data-testid="actions"
                        actions={[
                            {
                                id: "details",
                                label: "Learn more",
                                kind: "popup",
                                emphasis: "primary",
                                onSelect: onLearnMore,
                            },
                            {
                                id: "accept",
                                label: "Accept plan",
                                kind: "action",
                                onSelect: onAccept,
                            },
                            {
                                id: "guide",
                                label: "Read the guide",
                                kind: "link",
                                href: "/guide",
                            },
                        ]}
                    />
                </OfferingCardFooter>
            </OfferingCard>,
        );

        const popup = screen.getByRole("button", { name: "Learn more" });
        expect(popup.getAttribute("type")).toBe("button");
        expect(popup.getAttribute("aria-haspopup")).toBe("dialog");
        expect(popup.className).toContain("bg-primary-600");
        expect(popup.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");

        fireEvent.click(popup);
        expect(onLearnMore).toHaveBeenCalledTimes(1);

        const accept = screen.getByRole("button", { name: "Accept plan" });
        expect(accept.getAttribute("type")).toBe("button");
        expect(accept.className).toContain("bg-[var(--ui-color-neutral-200)]");
        expect(accept.querySelector("svg")).toBeNull();

        fireEvent.click(accept);
        expect(onAccept).toHaveBeenCalledTimes(1);

        const link = screen.getByRole("link", { name: "Read the guide" });
        expect(link.getAttribute("href")).toBe("/guide");
        expect(link.className).toContain("bg-[var(--ui-color-neutral-200)]");
        expect(link.hasAttribute("target")).toBe(false);
        expect(link.querySelector("svg")).toBeNull();

        expect(screen.getByTestId("actions").className).toContain("flex-wrap");
    });

    it("does not submit a surrounding form and respects disabled and loading states", () => {
        const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
            event.preventDefault();
        });
        const onAction = vi.fn();

        render(
            <form onSubmit={onSubmit}>
                <OfferingCard>
                    <OfferingCardBody>
                        <OfferingCardActions
                            actions={[
                                {
                                    id: "pending",
                                    label: "Working",
                                    kind: "action",
                                    loading: true,
                                    onSelect: onAction,
                                },
                                {
                                    id: "disabled",
                                    label: "Unavailable",
                                    kind: "action",
                                    disabled: true,
                                    onSelect: onAction,
                                },
                                {
                                    id: "ready",
                                    label: "Ready",
                                    kind: "action",
                                    onSelect: onAction,
                                },
                            ]}
                        />
                    </OfferingCardBody>
                </OfferingCard>
            </form>,
        );

        const pending = screen.getByRole("button", { name: "Working" });
        expect(pending.getAttribute("aria-busy")).toBe("true");
        expect((pending as HTMLButtonElement).disabled).toBe(true);

        const disabled = screen.getByRole("button", { name: "Unavailable" });
        expect((disabled as HTMLButtonElement).disabled).toBe(true);

        const ready = screen.getByRole("button", { name: "Ready" });
        fireEvent.click(ready);

        expect(onAction).toHaveBeenCalledTimes(1);
        expect(onSubmit).not.toHaveBeenCalled();

        fireEvent.click(pending);
        fireEvent.click(disabled);
        expect(onAction).toHaveBeenCalledTimes(1);
    });

    it("renders nothing for an empty action list", () => {
        const { container } = render(<OfferingCardActions actions={[]} />);

        expect(container.firstChild).toBeNull();
    });
});
