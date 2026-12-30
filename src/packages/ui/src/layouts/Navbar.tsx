"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { sanitizeLinkHref } from "../utils/url";
import { Container } from "../primitives/Container";

export interface NavItem {
    label: React.ReactNode;
    href?: string;
    onClick?: () => void;
    children?: NavItem[];
}

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
    /** Logo or brand element */
    logo?: React.ReactNode;
    /** Navigation items */
    items?: NavItem[];
    /** Right-side actions (buttons, avatar, etc.) */
    actions?: React.ReactNode;
    /** Whether the navbar is sticky */
    sticky?: boolean;
    /** Custom navigation renderer */
    renderNav?: (items: NavItem[]) => React.ReactNode;
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
    ({ className, logo, items, actions, sticky = true, renderNav, children, ...props }, ref) => {
        const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
        const generatedId = React.useId();
        const menuId = `navbar-menu-${generatedId}`;
        const headerRef = React.useRef<HTMLElement | null>(null);
        const menuRef = React.useRef<HTMLDivElement | null>(null);
        const toggleRef = React.useRef<HTMLButtonElement | null>(null);
        const hasItems = Boolean(items && items.length > 0);

        const setHeaderRef = React.useCallback(
            (node: HTMLElement | null) => {
                headerRef.current = node;
                if (typeof ref === "function") {
                    ref(node);
                } else if (ref) {
                    ref.current = node;
                }
            },
            [ref],
        );

        const closeMenu = React.useCallback((restoreFocus = false) => {
            setMobileMenuOpen(false);
            if (restoreFocus) {
                toggleRef.current?.focus();
            }
        }, []);

        React.useEffect(() => {
            if (!mobileMenuOpen || !hasItems) {
                return;
            }

            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";

            const handleKeyDown = (event: KeyboardEvent) => {
                if (event.key === "Escape") {
                    event.preventDefault();
                    closeMenu(true);
                }
            };

            const handleOutsideClick = (event: MouseEvent) => {
                const target = event.target as Node | null;
                if (headerRef.current && target && !headerRef.current.contains(target)) {
                    closeMenu();
                }
            };

            document.addEventListener("keydown", handleKeyDown);
            document.addEventListener("mousedown", handleOutsideClick);

            const firstFocusable = menuRef.current?.querySelector<HTMLElement>("a, button");
            firstFocusable?.focus();

            return () => {
                document.removeEventListener("keydown", handleKeyDown);
                document.removeEventListener("mousedown", handleOutsideClick);
                document.body.style.overflow = previousOverflow;
            };
        }, [closeMenu, hasItems, mobileMenuOpen]);

        return (
            <header
                ref={setHeaderRef}
                className={cn(
                    "w-full border-b border-border bg-surface/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-surface/75",
                    sticky && "sticky top-0 z-50",
                    className,
                )}
                {...props}
            >
                <Container>
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo */}
                        {logo && <div className="flex shrink-0 items-center">{logo}</div>}

                        {/* Desktop Navigation */}
                        {hasItems && (
                            <nav className="hidden md:flex md:items-center md:gap-6">
                                {renderNav
                                    ? renderNav(items ?? [])
                                    : (items ?? []).map((item, index) => (
                                          <a
                                              key={index}
                                              href={sanitizeLinkHref(item.href)}
                                              onClick={item.onClick}
                                              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                          >
                                              {item.label}
                                          </a>
                                      ))}
                            </nav>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-4">
                            {actions && (
                                <div className="hidden md:flex md:items-center md:gap-4">
                                    {actions}
                                </div>
                            )}

                            {/* Mobile menu button */}
                            <button
                                ref={toggleRef}
                                type="button"
                                className="inline-flex items-center justify-center rounded-md p-2 text-muted-foreground hover:bg-[var(--ui-color-neutral-100)] dark:hover:bg-[var(--ui-color-neutral-800)] hover:text-foreground md:hidden dark:hover:bg-[var(--ui-color-neutral-800)]"
                                onClick={() => setMobileMenuOpen((open) => !open)}
                                aria-expanded={mobileMenuOpen}
                                aria-controls={hasItems ? menuId : undefined}
                                aria-label="Toggle navigation menu"
                            >
                                {mobileMenuOpen ? (
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path d="M18 6 6 18" />
                                        <path d="m6 6 12 12" />
                                    </svg>
                                ) : (
                                    <svg
                                        aria-hidden="true"
                                        xmlns="http://www.w3.org/2000/svg"
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <line x1="4" x2="20" y1="12" y2="12" />
                                        <line x1="4" x2="20" y1="6" y2="6" />
                                        <line x1="4" x2="20" y1="18" y2="18" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && hasItems && (
                        <div
                            ref={menuRef}
                            id={menuId}
                            className="border-t border-border py-4 md:hidden"
                        >
                            <nav className="flex flex-col gap-2">
                                {(items ?? []).map((item, index) => (
                                    <a
                                        key={index}
                                        href={sanitizeLinkHref(item.href)}
                                        onClick={(event) => {
                                            if (item.onClick) {
                                                event.preventDefault();
                                                item.onClick();
                                            }
                                            setMobileMenuOpen(false);
                                        }}
                                        className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-[var(--ui-color-neutral-100)] dark:hover:bg-[var(--ui-color-neutral-800)] hover:text-foreground dark:hover:bg-[var(--ui-color-neutral-800)]"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </nav>
                            {actions && (
                                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                                    {actions}
                                </div>
                            )}
                        </div>
                    )}
                </Container>
                {children}
            </header>
        );
    },
);
Navbar.displayName = "Navbar";

export { Navbar };
