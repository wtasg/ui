"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Container } from "../primitives/Container";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

export interface BlogPost {
    title: React.ReactNode;
    excerpt?: React.ReactNode;
    image?: React.ReactNode;
    meta?: React.ReactNode;
    href?: string;
}

export interface BlogGridSectionProps extends React.HTMLAttributes<HTMLElement> {
    /** Section heading */
    heading?: React.ReactNode;
    /** Section subtitle */
    subtitle?: React.ReactNode;
    /** Array of blog posts */
    posts?: BlogPost[];
    /** Render function for custom card rendering */
    renderPost?: (post: BlogPost, index: number) => React.ReactNode;
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const BlogGridSection = React.forwardRef<HTMLElement, BlogGridSectionProps>(
    ({ className, heading, subtitle, posts, renderPost, panel, children, ...props }, ref) =>
        wrapWithPanelFrame(
            panel,
            <section ref={ref} className={cn("w-full py-12 md:py-16", className)} {...props}>
                <Container>
                    {(heading || subtitle) && (
                        <div className="mb-12 text-center">
                            {heading && (
                                <h2 className="text-3xl font-bold tracking-tight text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)] sm:text-4xl">
                                    {heading}
                                </h2>
                            )}
                            {subtitle && (
                                <p className="mt-4 text-lg text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    )}
                    {posts && posts.length > 0 && (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post, index) =>
                                renderPost ? (
                                    renderPost(post, index)
                                ) : (
                                    <article
                                        key={index}
                                        className="group flex flex-col overflow-hidden rounded-lg border border-[var(--ui-color-neutral-200)] dark:border-[var(--ui-color-neutral-800)] bg-white dark:bg-[var(--ui-color-neutral-900)] shadow-soft transition-shadow hover:shadow-medium"
                                    >
                                        {post.image && (
                                            <div className="aspect-video overflow-hidden">
                                                {post.image}
                                            </div>
                                        )}
                                        <div className="flex flex-1 flex-col p-6">
                                            {post.meta && (
                                                <div className="mb-2 text-sm text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]">
                                                    {post.meta}
                                                </div>
                                            )}
                                            <h3 className="mb-2 text-lg font-semibold text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)] group-hover:text-primary-600 dark:group-hover:text-primary-400">
                                                {post.title}
                                            </h3>
                                            {post.excerpt && (
                                                <p className="flex-1 text-[var(--ui-color-neutral-600)] dark:text-[var(--ui-color-neutral-300)]">
                                                    {post.excerpt}
                                                </p>
                                            )}
                                        </div>
                                    </article>
                                ),
                            )}
                        </div>
                    )}
                    {children}
                </Container>
            </section>,
        ),
);
BlogGridSection.displayName = "BlogGridSection";

export { BlogGridSection };
