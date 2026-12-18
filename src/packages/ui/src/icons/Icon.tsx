"use client";

import * as React from "react";
import type { LucideIcon, LucideProps } from "lucide-react";
import { cn } from "../utils/cn";

export interface IconProps extends LucideProps {
    icon: LucideIcon;
    label?: string;
}

/**
 * Accessible wrapper around a Lucide icon. Icons are decorative by default and
 * become labelled images when a `label` is provided.
 */
const Icon = React.forwardRef<SVGSVGElement, IconProps>(
    ({ icon: IconComponent, label, className, ...props }, ref) => (
        <IconComponent
            ref={ref}
            className={cn("h-4 w-4 shrink-0", className)}
            aria-hidden={label ? undefined : true}
            aria-label={label}
            role={label ? "img" : undefined}
            {...props}
        />
    ),
);
Icon.displayName = "Icon";

export { Icon };
export type { LucideIcon, LucideProps };
