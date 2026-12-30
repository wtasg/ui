"use client";

import * as React from "react";
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";
import { wrapWithPanelFrame } from "./panelFrame.wrap";
import type { PanelFrameConfig } from "./PanelFrame";

export interface AspectRatioProps extends React.ComponentPropsWithoutRef<
    typeof AspectRatioPrimitive.Root
> {
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

/**
 * Constrains children to a fixed width-to-height ratio.
 */
const AspectRatio = React.forwardRef<
    React.ComponentRef<typeof AspectRatioPrimitive.Root>,
    AspectRatioProps
>(({ ratio = 16 / 9, panel, ...props }, ref) =>
    wrapWithPanelFrame(panel, <AspectRatioPrimitive.Root ref={ref} ratio={ratio} {...props} />),
);
AspectRatio.displayName = AspectRatioPrimitive.Root.displayName;

export { AspectRatio };
