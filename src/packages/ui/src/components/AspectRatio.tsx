"use client";

import * as React from "react";
import * as AspectRatioPrimitive from "@radix-ui/react-aspect-ratio";

export interface AspectRatioProps extends React.ComponentPropsWithoutRef<
    typeof AspectRatioPrimitive.Root
> {}

/**
 * Constrains children to a fixed width-to-height ratio.
 */
const AspectRatio = React.forwardRef<
    React.ComponentRef<typeof AspectRatioPrimitive.Root>,
    AspectRatioProps
>(({ ratio = 16 / 9, ...props }, ref) => (
    <AspectRatioPrimitive.Root ref={ref} ratio={ratio} {...props} />
));
AspectRatio.displayName = AspectRatioPrimitive.Root.displayName;

export { AspectRatio };
