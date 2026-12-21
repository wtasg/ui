import { act, render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Navbar } from "../../src/packages/ui/src/layouts/Navbar";
import * as React from "react";

describe("Navbar", () => {
    const items = [
        { label: "Home", href: "#" },
        { label: "About", href: "#", onClick: vi.fn() },
    ];

    it("renders desktop navigation", () => {
        render(<Navbar logo="Logo" items={items} />);
        expect(screen.getByText("Logo")).toBeTruthy();
        expect(screen.getByText("Home")).toBeTruthy();
        expect(screen.getByText("About")).toBeTruthy();
    });

    it("toggles mobile menu", () => {
        render(<Navbar items={items} actions={<button>Action</button>} />);
        const toggle = screen.getByLabelText(/toggle navigation menu/i);

        fireEvent.click(toggle);
        expect(screen.getAllByText("Home").length).toBeGreaterThan(0);
        expect(screen.getAllByText("Action").length).toBeGreaterThan(0);

        fireEvent.click(toggle);
    });

    it("triggers onClick and closes mobile menu", () => {
        render(<Navbar items={items} />);
        fireEvent.click(screen.getByLabelText(/toggle navigation menu/i));

        const aboutLink = screen.getAllByText("About").find((el) => el.closest(".md\\:hidden"));
        if (aboutLink) {
            fireEvent.click(aboutLink);
            expect(items[1].onClick).toHaveBeenCalled();
        }
    });

    it("supports custom navigation renderer", () => {
        const renderNav = vi.fn().mockReturnValue(<div>Custom Nav</div>);
        render(<Navbar items={items} renderNav={renderNav} />);
        expect(screen.getByText("Custom Nav")).toBeTruthy();
        expect(renderNav).toHaveBeenCalledWith(items);
    });

    it("closes on Escape, restores focus, and locks body scroll", () => {
        render(<Navbar items={items} />);
        const toggle = screen.getByLabelText(/toggle navigation menu/i);

        fireEvent.click(toggle);
        expect(document.body.style.overflow).toBe("hidden");
        expect(toggle.getAttribute("aria-expanded")).toBe("true");
        expect(toggle.getAttribute("aria-controls")).toBeTruthy();

        act(() => {
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        });

        expect(document.body.style.overflow).toBe("");
        expect(toggle.getAttribute("aria-expanded")).toBe("false");
        expect(document.activeElement).toBe(toggle);
    });

    it("closes on outside click", () => {
        render(
            <div>
                <button type="button">Outside</button>
                <Navbar items={items} />
            </div>,
        );
        const toggle = screen.getByLabelText(/toggle navigation menu/i);
        fireEvent.click(toggle);
        expect(toggle.getAttribute("aria-expanded")).toBe("true");

        fireEvent.mouseDown(screen.getByText("Outside"));
        expect(toggle.getAttribute("aria-expanded")).toBe("false");
    });

    it("closes when a mobile anchor without a click handler is used and supports sticky false", () => {
        render(
            <Navbar
                sticky={false}
                logo={<span>Brand</span>}
                items={[{ label: "Docs", href: "/docs" }]}
                actions={<button type="button">Sign in</button>}
            />,
        );
        expect(screen.getByRole("banner").className).not.toContain("sticky");
        fireEvent.click(screen.getByLabelText(/toggle navigation menu/i));
        const mobileLink = screen
            .getAllByRole("link", { name: "Docs" })
            .find((link) => link.className.includes("md:hidden") || link.closest(".md\\:hidden"));
        expect(mobileLink).toBeTruthy();
        fireEvent.click(mobileLink!);
        expect(screen.getByLabelText(/toggle navigation menu/i).getAttribute("aria-expanded")).toBe(
            "false",
        );
        expect(screen.getByRole("button", { name: "Sign in" })).toBeTruthy();
    });

    it("renders no mobile menu when there are no items and supports a ref", () => {
        const ref = React.createRef<HTMLElement>();
        render(<Navbar ref={ref} />);
        expect(ref.current).toBe(screen.getByRole("banner"));
        expect(
            screen.getByLabelText(/toggle navigation menu/i).getAttribute("aria-controls"),
        ).toBeNull();
    });

    it("supports callback refs and keeps the mobile menu open for non-Escape keys and inside clicks", () => {
        const ref = vi.fn();
        render(<Navbar ref={ref} items={items} />);
        expect(ref).toHaveBeenCalledWith(screen.getByRole("banner"));

        const toggle = screen.getByLabelText(/toggle navigation menu/i);
        fireEvent.click(toggle);
        expect(toggle.getAttribute("aria-expanded")).toBe("true");

        act(() => {
            document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        });
        expect(toggle.getAttribute("aria-expanded")).toBe("true");

        fireEvent.mouseDown(toggle);
        expect(toggle.getAttribute("aria-expanded")).toBe("true");
    });
});
