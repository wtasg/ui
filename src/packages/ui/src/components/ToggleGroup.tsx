"use client";

import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";

const toggleGroupVariants = cva("flex flex-wrap items-center gap-1", {
    variants: {
        variant: {
            default: "",
            outline: "",
        },
        size: {
            sm: "",
            default: "",
            lg: "",
        },
    },
    defaultVariants: {
        variant: "default",
        size: "default",
    },
});

const toggleGroupItemVariants = cva(
    "inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=on]:bg-primary-600 data-[state=on]:text-white",
    {
        variants: {
            variant: {
                default:
                    "bg-transparent hover:bg-[var(--ui-color-neutral-100)] dark:hover:bg-[var(--ui-color-neutral-800)]",
                outline:
                    "border border-border bg-transparent hover:bg-[var(--ui-color-neutral-100)] dark:hover:bg-[var(--ui-color-neutral-800)]",
            },
            size: {
                sm: "h-8 px-2.5 text-xs",
                default: "h-10 px-3",
                lg: "h-11 px-5",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

type ToggleGroupContextValue = VariantProps<typeof toggleGroupVariants>;

const ToggleGroupContext = React.createContext<ToggleGroupContextValue>({
    variant: "default",
    size: "default",
});

export type ToggleGroupProps = React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Root> &
    VariantProps<typeof toggleGroupVariants>;

const ToggleGroup = React.forwardRef<
    React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
    ToggleGroupProps
>(({ className, variant = "default", size = "default", children, ...props }, ref) => (
    <ToggleGroupContext.Provider value={{ variant, size }}>
        <ToggleGroupPrimitive.Root
            ref={ref}
            className={cn(toggleGroupVariants({ variant, size }), className)}
            {...props}
        >
            {children}
        </ToggleGroupPrimitive.Root>
    </ToggleGroupContext.Provider>
));
ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

export type ToggleGroupItemProps = React.ComponentPropsWithoutRef<
    typeof ToggleGroupPrimitive.Item
> &
    VariantProps<typeof toggleGroupItemVariants>;

const ToggleGroupItem = React.forwardRef<
    React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
    ToggleGroupItemProps
>(({ className, variant, size, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);
    return (
        <ToggleGroupPrimitive.Item
            ref={ref}
            className={cn(
                toggleGroupItemVariants({
                    variant: variant ?? context.variant,
                    size: size ?? context.size,
                }),
                className,
            )}
            {...props}
        />
    );
});
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem, toggleGroupVariants, toggleGroupItemVariants };
