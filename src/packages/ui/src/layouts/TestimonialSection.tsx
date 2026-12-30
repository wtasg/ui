"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Container } from "../primitives/Container";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

export interface Testimonial {
    quote: React.ReactNode;
    author: React.ReactNode;
    role?: React.ReactNode;
    avatar?: React.ReactNode;
}

export interface TestimonialSectionProps extends React.HTMLAttributes<HTMLElement> {
    /** Section heading */
    heading?: React.ReactNode;
    /** Section subtitle */
    subtitle?: React.ReactNode;
    /** Array of testimonials */
    testimonials?: Testimonial[];
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const TestimonialSection = React.forwardRef<HTMLElement, TestimonialSectionProps>(
    ({ className, heading, subtitle, testimonials, panel, children, ...props }, ref) =>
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
                    {testimonials && testimonials.length > 0 && (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {testimonials.map((testimonial, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col rounded-lg border border-[var(--ui-color-neutral-200)] dark:border-[var(--ui-color-neutral-800)] bg-white dark:bg-[var(--ui-color-neutral-900)] p-6 shadow-soft"
                                >
                                    <blockquote className="flex-1 text-[var(--ui-color-neutral-700)] dark:text-[var(--ui-color-neutral-300)]">
                                        &ldquo;{testimonial.quote}&rdquo;
                                    </blockquote>
                                    <div className="mt-4 flex items-center gap-3">
                                        {testimonial.avatar}
                                        <div>
                                            <div className="font-semibold text-[var(--ui-color-neutral-900)] dark:text-[var(--ui-color-neutral-100)]">
                                                {testimonial.author}
                                            </div>
                                            {testimonial.role && (
                                                <div className="text-sm text-[var(--ui-color-neutral-500)] dark:text-[var(--ui-color-neutral-400)]">
                                                    {testimonial.role}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {children}
                </Container>
            </section>,
        ),
);
TestimonialSection.displayName = "TestimonialSection";

export { TestimonialSection };
