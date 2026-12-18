/* eslint-disable no-script-url -- test fixtures intentionally contain unsafe URL schemes */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    Avatar,
    Button,
    ButtonLink,
    Footer,
    Navbar,
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    ProductSideScrollFeature,
} from "@repo/ui";

describe("security hardening", () => {
    it("does not render unsafe anchor hrefs from Button or ButtonLink", () => {
        const onClick = vi.fn();

        render(
            <>
                <Button href="javascript:alert(1)" onClick={onClick}>
                    Unsafe button link
                </Button>
                <ButtonLink href="data:text/html,<script>alert(1)</script>">
                    Unsafe ButtonLink
                </ButtonLink>
            </>
        );

        const unsafeButton = screen.getByText("Unsafe button link").closest("a");
        const unsafeLink = screen.getByText("Unsafe ButtonLink").closest("a");

        expect(unsafeButton?.getAttribute("href")).toBeNull();
        expect(unsafeButton?.getAttribute("aria-disabled")).toBe("true");
        expect(unsafeLink?.getAttribute("href")).toBeNull();
        expect(unsafeLink?.getAttribute("aria-disabled")).toBe("true");

        if (unsafeButton) {
            fireEvent.click(unsafeButton);
        }
        expect(onClick).not.toHaveBeenCalled();
    });

    it("hardens target=_blank links with noopener noreferrer", () => {
        render(
            <Button href="https://example.com" target="_blank" rel="opener custom">
                External
            </Button>
        );

        const anchor = screen.getByRole("link", { name: "External" });
        expect(anchor.getAttribute("href")).toBe("https://example.com");
        expect(anchor.getAttribute("rel")).toBe("custom noopener noreferrer");
    });

    it("blocks context-menu activation on disabled anchors", () => {
        const onContextMenu = vi.fn();

        render(
            <Button href="/account" disabled onContextMenu={onContextMenu}>
                Disabled account
            </Button>
        );

        const anchor = screen.getByRole("link", { name: "Disabled account" });
        const event = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });

        fireEvent(anchor, event);

        expect(event.defaultPrevented).toBe(true);
        expect(onContextMenu).not.toHaveBeenCalled();
    });

    it("sanitizes Navbar and Footer links", () => {
        render(
            <>
                <Navbar
                    items={[
                        { label: "Unsafe nav", href: "javascript:alert(1)" },
                        { label: "Safe nav", href: "/safe" },
                    ]}
                />
                <Footer
                    columns={[
                        {
                            title: "Links",
                            links: [
                                { label: "Unsafe footer", href: "javascript:alert(1)" },
                                { label: "Safe footer", href: "/footer" },
                            ],
                        },
                    ]}
                />
            </>
        );

        expect(screen.getByText("Unsafe nav").closest("a")?.getAttribute("href")).toBeNull();
        expect(screen.getByText("Safe nav").closest("a")?.getAttribute("href")).toBe("/safe");
        expect(screen.getByText("Unsafe footer").closest("a")).toBeNull();
        expect(screen.getByText("Unsafe footer").closest("span")).toBeTruthy();
        expect(screen.getByRole("link", { name: "Safe footer" }).getAttribute("href")).toBe(
            "/footer",
        );
    });

    it("hardens NavigationMenuLink hrefs and target attributes", () => {
        render(
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuLink href="javascript:alert(1)">
                            Unsafe menu link
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                    <NavigationMenuItem>
                        <NavigationMenuLink href="https://example.com" target="_blank">
                            External menu link
                        </NavigationMenuLink>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>
        );

        expect(
            screen.getByText("Unsafe menu link").closest("a")?.getAttribute("href"),
        ).toBeNull();
        const external = screen.getByText("External menu link").closest("a");
        expect(external?.getAttribute("href")).toBe("https://example.com");
        expect(external?.getAttribute("rel")).toBe("noopener noreferrer");
    });

    it("sanitizes Avatar and product image sources", () => {
        render(
            <>
                <Avatar src="javascript:alert(1)" alt="Unsafe avatar" fallback="UA" />
                <Avatar src="data:image/svg+xml,<svg onload=alert(1)>" alt="SVG avatar" />
                <Avatar src="data:image/png;base64,iVBORw0KGgo=" alt="Safe avatar" />
                <ProductSideScrollFeature
                    items={[
                        {
                            id: "unsafe",
                            name: "Unsafe product",
                            price: "$1",
                            imageSrc: "javascript:alert(1)",
                        },
                        {
                            id: "safe",
                            name: "Safe product",
                            price: "$2",
                            imageSrc: "/product.png",
                        },
                    ]}
                />
            </>
        );

        expect(screen.getByText("UA")).toBeTruthy();
        expect(screen.queryByRole("img", { name: "Unsafe avatar" })).toBeNull();
        expect(screen.queryByRole("img", { name: "SVG avatar" })).toBeNull();
        expect(screen.getByRole("img", { name: "Safe avatar" }).getAttribute("src")).toBe(
            "data:image/png;base64,iVBORw0KGgo=",
        );
        expect(screen.queryByRole("img", { name: "Unsafe product" })).toBeNull();
        expect(screen.getByRole("img", { name: "Safe product" }).getAttribute("src")).toBe(
            "/product.png",
        );
    });
});
