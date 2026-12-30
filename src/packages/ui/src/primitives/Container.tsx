"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";

const containerVariants = cva("mx-auto w-full px-4 sm:px-6 lg:px-8", {
    variants: {
        size: {
            sm: "max-w-screen-sm",
            md: "max-w-screen-md",
            lg: "max-w-screen-lg",
            xl: "max-w-screen-xl",
            "2xl": "max-w-screen-2xl",
            full: "max-w-full",
        },
    },
    defaultVariants: {
        size: "xl",
    },
});

export interface ContainerProps
    extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof containerVariants> {
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
    ({ className, size, panel, ...props }, ref) =>
        wrapWithPanelFrame(
            panel,
            <div ref={ref} className={cn(containerVariants({ size, className }))} {...props} />,
        ),
);
Container.displayName = "Container";

export { Container, containerVariants };
