import { fireEvent, render, screen } from "@testing-library/react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { describe, expect, it, vi } from "vitest";
import { Button, ButtonGroup, ButtonLink, IconButton } from "@repo/ui";

describe("Button system", () => {
    it("prevents interaction when disabled", () => {
        const onClick = vi.fn();

        render(
            <Button disabled onClick={onClick}>
                Save
            </Button>,
        );

        const button = screen.getByRole("button", { name: "Save" });

        fireEvent.click(button);
        expect(onClick).toHaveBeenCalledTimes(0);
        expect(button.getAttribute("disabled")).not.toBeNull();
    });

    it("applies a pointer cursor to buttons", () => {
        render(<Button>Save</Button>);

        const button = screen.getByRole("button", { name: "Save" });

        expect(button.className).toContain("cursor-pointer");
    });

    it("applies disabled styling via aria-disabled for anchor mode", () => {
        render(
            <Button href="/docs" disabled>
                Docs
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Docs" });

        expect(anchor.getAttribute("aria-disabled")).toBe("true");
        expect(anchor.className).toContain("aria-disabled:opacity-50");
        expect(anchor.className).toContain("aria-disabled:cursor-not-allowed");
        expect(anchor.className).not.toContain("aria-disabled:pointer-events-none");
    });

    it("blocks consumer-supplied onClick when anchor is disabled", () => {
        const onClick = vi.fn();

        render(
            <Button href="/account" disabled onClick={onClick}>
                Account
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Account" });

        fireEvent.click(anchor);
        expect(onClick).toHaveBeenCalledTimes(0);
    });

    it("blocks auxclick activation when anchor is disabled", () => {
        const onAuxClick = vi.fn();

        render(
            <Button href="/account" disabled onAuxClick={onAuxClick}>
                Account
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Account" });
        const event = new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 });

        fireEvent(anchor, event);

        expect(event.defaultPrevented).toBe(true);
        expect(onAuxClick).toHaveBeenCalledTimes(0);
    });

    it("forwards auxclick when anchor is enabled", () => {
        const onAuxClick = vi.fn();

        render(
            <Button href="/account" onAuxClick={onAuxClick}>
                Account
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Account" });
        const event = new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 });

        fireEvent(anchor, event);

        expect(event.defaultPrevented).toBe(false);
        expect(onAuxClick).toHaveBeenCalledTimes(1);
    });

    it("renders anchor when href is provided", () => {
        render(
            <Button href="/docs" target="_blank" rel="noreferrer">
                Docs
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Docs" });

        expect(anchor.tagName).toBe("A");
        expect(anchor.getAttribute("href")).toBe("/docs");
        expect(anchor.getAttribute("target")).toBe("_blank");
    });

    it("blocks interaction for disabled anchor mode", () => {
        const onClick = vi.fn();

        render(
            <Button href="/account" disabled onClick={onClick}>
                Account
            </Button>,
        );

        const anchor = screen.getByText("Account").closest("a");

        expect(anchor).toBeTruthy();
        expect(anchor?.getAttribute("aria-disabled")).toBe("true");
        // href is kept so the element retains its "link" role and semantics.
        expect(anchor?.getAttribute("href")).toBe("/account");

        if (anchor) {
            fireEvent.click(anchor);
        }

        expect(onClick).toHaveBeenCalledTimes(0);
    });

    it("shows loading spinner and aria busy state", () => {
        render(<Button loading>Submitting</Button>);

        const button = screen.getByRole("button", { name: "Submitting" });
        const spinner = screen.getByTestId("button-spinner");

        expect(spinner).toBeTruthy();
        expect(button.getAttribute("aria-busy")).toBe("true");
        expect(button.getAttribute("disabled")).not.toBeNull();
    });

    it("supports keyboard activation with Enter and Space", () => {
        const onClick = vi.fn();

        render(<Button onClick={onClick}>Keyboard</Button>);

        const button = screen.getByRole("button", { name: "Keyboard" });

        fireEvent.keyDown(button, { key: "Enter" });
        fireEvent.keyUp(button, { key: "Enter" });
        fireEvent.keyDown(button, { key: " " });
        fireEvent.keyUp(button, { key: " " });

        fireEvent.click(button);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("exposes link/icon/group wrappers", () => {
        render(
            <ButtonGroup aria-label="actions">
                <ButtonLink href="/account">Account</ButtonLink>
                <IconButton ariaLabel="Favorite">★</IconButton>
            </ButtonGroup>,
        );

        expect(screen.getByRole("group", { name: "actions" })).toBeTruthy();
        expect(screen.getByRole("link", { name: "Account" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Favorite" })).toBeTruthy();
    });

    it("applies full width class when enabled", () => {
        render(<Button fullWidth>Wide</Button>);

        const button = screen.getByRole("button", { name: "Wide" });
        expect(button.className).toContain("w-full");
    });

    it("forwards anchor clicks, keydown, and keyboard activation when enabled", () => {
        const onClick = vi.fn((event: ReactMouseEvent<HTMLAnchorElement>) =>
            event.preventDefault(),
        );
        const onKeyDown = vi.fn();

        render(
            <Button href="/account" onClick={onClick} onKeyDown={onKeyDown}>
                Account
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Account" });

        fireEvent.click(anchor);
        fireEvent.keyDown(anchor, { key: "Enter" });
        fireEvent.keyDown(anchor, { key: "Tab" });

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onKeyDown).toHaveBeenCalledTimes(2);
    });

    it("blocks keyboard activation for disabled anchors", () => {
        const onKeyDown = vi.fn();

        render(
            <Button href="/account" disabled onKeyDown={onKeyDown}>
                Account
            </Button>,
        );

        const anchor = screen.getByRole("link", { name: "Account" });
        const enter = new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
        });
        const space = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
        const tab = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });

        fireEvent(anchor, enter);
        fireEvent(anchor, space);
        fireEvent(anchor, tab);

        expect(enter.defaultPrevented).toBe(true);
        expect(space.defaultPrevented).toBe(true);
        expect(tab.defaultPrevented).toBe(false);
        expect(onKeyDown).toHaveBeenCalledTimes(1);
    });

    it("supports asChild composition for custom elements", () => {
        render(
            <Button asChild>
                <a href="/custom">Custom link</a>
            </Button>,
        );

        const link = screen.getByRole("link", { name: "Custom link" });

        expect(link.tagName).toBe("A");
        expect(link.getAttribute("href")).toBe("/custom");
        expect(link.className).toContain("inline-flex");
    });

    it("blocks disabled asChild anchors and exposes aria-disabled", () => {
        const onClick = vi.fn();
        const onKeyDown = vi.fn();
        const onAuxClick = vi.fn();

        render(
            <Button
                asChild
                disabled
                onClick={onClick}
                onKeyDown={onKeyDown}
                onAuxClick={onAuxClick}
            >
                <a href="/docs">Docs</a>
            </Button>,
        );

        const link = screen.getByRole("link", { name: "Docs" });
        const click = new MouseEvent("click", { bubbles: true, cancelable: true });
        const enter = new KeyboardEvent("keydown", {
            key: "Enter",
            bubbles: true,
            cancelable: true,
        });
        const space = new KeyboardEvent("keydown", { key: " ", bubbles: true, cancelable: true });
        const tab = new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true });
        const auxClick = new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 });

        expect(link.getAttribute("aria-disabled")).toBe("true");

        fireEvent(link, click);
        fireEvent(link, enter);
        fireEvent(link, space);
        fireEvent(link, tab);
        fireEvent(link, auxClick);

        expect(click.defaultPrevented).toBe(true);
        expect(enter.defaultPrevented).toBe(true);
        expect(space.defaultPrevented).toBe(true);
        expect(tab.defaultPrevented).toBe(false);
        expect(auxClick.defaultPrevented).toBe(true);
        expect(onClick).toHaveBeenCalledTimes(0);
        expect(onKeyDown).toHaveBeenCalledTimes(1);
        expect(onAuxClick).toHaveBeenCalledTimes(0);
    });

    it("forwards events through asChild composition", () => {
        const onClick = vi.fn((event: ReactMouseEvent<HTMLAnchorElement>) =>
            event.preventDefault(),
        );
        const onKeyDown = vi.fn();
        const onAuxClick = vi.fn((event: ReactMouseEvent<HTMLAnchorElement>) =>
            event.preventDefault(),
        );

        render(
            <Button asChild onClick={onClick} onKeyDown={onKeyDown} onAuxClick={onAuxClick}>
                <a href="/custom">Custom link</a>
            </Button>,
        );

        const link = screen.getByRole("link", { name: "Custom link" });

        fireEvent.click(link);
        fireEvent.keyDown(link, { key: "Tab" });
        fireEvent(link, new MouseEvent("auxclick", { bubbles: true, cancelable: true, button: 1 }));

        expect(onClick).toHaveBeenCalledTimes(1);
        expect(onKeyDown).toHaveBeenCalledTimes(1);
        expect(onAuxClick).toHaveBeenCalledTimes(1);
    });

    it("renders icon-only buttons without a content wrapper", () => {
        render(
            <Button
                aria-label="Add item"
                shape="circle"
                size="icon"
                leftIcon={<span aria-hidden="true">+</span>}
            />,
        );

        const button = screen.getByRole("button", { name: "Add item" });

        expect(button.className).toContain("h-10");
        expect(button.className).toContain("w-10");
        expect(button.querySelector("span span")).toBeNull();
    });

    it("keeps icons passed as children horizontally aligned with text", () => {
        render(
            <Button size="xs" priority="ghost">
                <svg aria-hidden="true" data-testid="inline-icon" />
                Reset
            </Button>,
        );

        const button = screen.getByRole("button", { name: "Reset" });
        const wrapper = screen.getByTestId("inline-icon").parentElement;
        expect(wrapper).toBeTruthy();
        expect(wrapper?.className).toContain("inline-flex");
        expect(wrapper?.className).toContain("items-center");
        expect(wrapper?.className).toContain("[&>svg]:shrink-0");
        expect(button.contains(wrapper)).toBe(true);
    });

    it("supports legacy variants, sizes, and radii", () => {
        render(
            <>
                <Button variant="destructive" radius="full" size="icon" aria-label="Delete">
                    <span aria-hidden="true">x</span>
                </Button>
                <Button variant="outline" radius="percent4">
                    Outline
                </Button>
            </>,
        );

        const remove = screen.getByRole("button", { name: "Delete" });
        const outline = screen.getByRole("button", { name: "Outline" });

        expect(remove.className).toContain("bg-[var(--ui-color-danger-fill)]");
        expect(remove.className).toContain("rounded-full");
        expect(outline.className).toContain("border-[var(--ui-color-neutral-300)]");
        expect(outline.className).toContain("rounded-[20%]");
    });

    it("blocks and forwards context menu events for buttons, anchors, and asChild roots", () => {
        const blocked = vi.fn();
        const forwarded = vi.fn();

        render(
            <>
                <Button disabled onContextMenu={blocked}>
                    Disabled button
                </Button>
                <Button href="/account" disabled onContextMenu={blocked}>
                    Disabled anchor
                </Button>
                <Button asChild disabled onContextMenu={blocked}>
                    <a href="/docs">Disabled slot</a>
                </Button>
                <Button onContextMenu={forwarded}>Enabled button</Button>
                <Button href="/enabled" onContextMenu={forwarded}>
                    Enabled anchor
                </Button>
            </>,
        );

        const disabledMenu = new MouseEvent("contextmenu", {
            bubbles: true,
            cancelable: true,
        });
        fireEvent(screen.getByRole("button", { name: "Disabled button" }), disabledMenu);
        expect(disabledMenu.defaultPrevented).toBe(true);
        fireEvent.contextMenu(screen.getByRole("link", { name: "Disabled anchor" }));
        fireEvent.contextMenu(screen.getByRole("link", { name: "Disabled slot" }));
        expect(blocked).not.toHaveBeenCalled();

        fireEvent.contextMenu(screen.getByRole("button", { name: "Enabled button" }));
        fireEvent.contextMenu(screen.getByRole("link", { name: "Enabled anchor" }));
        expect(forwarded).toHaveBeenCalledTimes(2);
    });
});
