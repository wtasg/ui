"use client";

import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { cn } from "../utils/cn";
import { wrapWithPanelFrame } from "./panelFrame.wrap";
import type { PanelFrameConfig } from "./PanelFrame";

export interface ScrollAreaProps extends React.ComponentPropsWithoutRef<
    typeof ScrollAreaPrimitive.Root
> {
    /** Controls which scrollbars are rendered. */
    orientation?: "vertical" | "horizontal" | "both";
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

const ScrollBar = React.forwardRef<
    React.ComponentRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>,
    React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>
>(({ className, orientation = "vertical", ...props }, ref) => (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
        ref={ref}
        orientation={orientation}
        className={cn(
            "flex touch-none select-none transition-colors",
            orientation === "vertical" && "h-full w-2.5 border-s border-s-transparent p-[1px]",
            orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
            className,
        )}
        {...props}
    >
        <ScrollAreaPrimitive.ScrollAreaThumb className="relative flex-1 rounded-full bg-border" />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;

/**
 * Custom scroll container with styled Radix scrollbars.
 */
const ScrollArea = React.forwardRef<
    React.ComponentRef<typeof ScrollAreaPrimitive.Root>,
    ScrollAreaProps
>(({ className, children, orientation = "vertical", panel, ...props }, ref) =>
    wrapWithPanelFrame(
        panel,
        <ScrollAreaPrimitive.Root
            ref={ref}
            className={cn("relative overflow-hidden", className)}
            {...props}
        >
            <ScrollAreaPrimitive.Viewport className="h-full w-full rounded-[inherit]">
                {children}
            </ScrollAreaPrimitive.Viewport>
            {orientation !== "horizontal" ? <ScrollBar orientation="vertical" /> : null}
            {orientation !== "vertical" ? <ScrollBar orientation="horizontal" /> : null}
            <ScrollAreaPrimitive.Corner />
        </ScrollAreaPrimitive.Root>,
    ),
);
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;

export { ScrollArea, ScrollBar };
