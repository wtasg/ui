"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { sanitizeLinkHref } from "../utils/url";
import { Container } from "../primitives/Container";

export interface FooterColumn {
    title: React.ReactNode;
    links: {
        label: React.ReactNode;
        href?: string;
        onClick?: () => void;
    }[];
}

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
    /** Logo or brand element */
    logo?: React.ReactNode;
    /** Footer description/tagline */
    description?: React.ReactNode;
    /** Navigation columns */
    columns?: FooterColumn[];
    /** Social links or icons */
    socialLinks?: React.ReactNode;
    /** Bottom bar content (copyright, etc.) */
    bottomContent?: React.ReactNode;
}

const Footer = React.forwardRef<HTMLElement, FooterProps>(
    (
        { className, logo, description, columns, socialLinks, bottomContent, children, ...props },
        ref,
    ) => (
        <footer
            ref={ref}
            className={cn(
                "w-full border-t border-[var(--ui-color-neutral-200)] dark:border-[var(--ui-color-neutral-800)] bg-white dark:bg-[var(--ui-color-neutral-900)]",
                className,
            )}
            {...props}
        >
            <Container>
                <div className="py-12 md:py-16">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        {/* Brand column */}
                        <div className="lg:col-span-4">
                            {logo && <div className="mb-4">{logo}</div>}
                            {description && (
                                <p className="text-sm text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
                                    {description}
                                </p>
                            )}
                            {socialLinks && <div className="mt-4">{socialLinks}</div>}
                        </div>

                        {/* Link columns */}
                        {columns && columns.length > 0 && (
                            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
                                {columns.map((column, index) => (
                                    <div key={index}>
                                        <h3 className="mb-3 text-sm font-semibold text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]">
                                            {column.title}
                                        </h3>
                                        <ul className="space-y-2">
                                            {column.links.map((link, linkIndex) => {
                                                const safeHref = sanitizeLinkHref(link.href);
                                                return (
                                                    <li key={linkIndex}>
                                                        {safeHref ? (
                                                            <a
                                                                href={safeHref}
                                                                className="text-sm text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)] transition-colors hover:text-[var(--ui-color-neutral-900)] dark:hover:text-[var(--ui-color-neutral-100)]"
                                                            >
                                                                {link.label}
                                                            </a>
                                                        ) : link.onClick ? (
                                                            <button
                                                                type="button"
                                                                onClick={link.onClick}
                                                                className="text-sm text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)] transition-colors hover:text-[var(--ui-color-neutral-900)] dark:hover:text-[var(--ui-color-neutral-100)]"
                                                            >
                                                                {link.label}
                                                            </button>
                                                        ) : (
                                                            <span className="text-sm text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
                                                                {link.label}
                                                            </span>
                                                        )}
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Bottom bar */}
                {bottomContent && (
                    <div className="border-t border-[var(--ui-color-neutral-200)] dark:border-[var(--ui-color-neutral-800)] py-6">
                        <div className="text-center text-sm text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]">
                            {bottomContent}
                        </div>
                    </div>
                )}

                {children}
            </Container>
        </footer>
    ),
);
Footer.displayName = "Footer";

export { Footer };
