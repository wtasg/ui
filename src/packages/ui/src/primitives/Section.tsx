"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

const sectionVariants = cva("w-full", {
    variants: {
        spacing: {
            none: "",
            sm: "py-8 md:py-12",
            default: "py-12 md:py-16",
            lg: "py-16 md:py-24",
            xl: "py-24 md:py-32",
        },
        background: {
            default: "bg-white dark:bg-[var(--ui-color-neutral-950)]",
            muted: "bg-[var(--ui-color-neutral-50)] dark:bg-[var(--ui-color-neutral-900)]",
            primary: "bg-primary-50 dark:bg-primary-950",
            accent: "bg-accent-50 dark:bg-accent-950",
            dark: "bg-[var(--ui-color-neutral-900)] text-white",
        },
    },
    defaultVariants: {
        spacing: "default",
        background: "default",
    },
});

export interface SectionProps
    extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof sectionVariants> {
    as?: "section" | "div" | "article" | "aside";
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, spacing, background, as: Tag = "section", panel, ...props }, ref) =>
        wrapWithPanelFrame(
            panel,
            <Tag
                ref={ref as React.Ref<never>}
                className={cn(sectionVariants({ spacing, background, className }))}
                {...props}
            />,
        ),
);
Section.displayName = "Section";

export { Section, sectionVariants };
