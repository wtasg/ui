"use client";

import * as React from "react";
import { Info } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../utils/cn";
import { Button } from "../primitives/Button";
import { Card, type CardProps } from "../primitives/Card";
import { Heading, type HeadingProps } from "../primitives/Heading";
import { Icon } from "../icons/Icon";

const offeringComparisonHeightVariants = cva("", {
    variants: {
        height: {
            short: "[--offering-card-min-height:500px]",
            normal: "[--offering-card-min-height:700px]",
            long: "[--offering-card-min-height:900px]",
        },
    },
    defaultVariants: {
        height: "normal",
    },
});

/** Supported minimum card heights for an offering comparison. */
export type OfferingComparisonHeight = NonNullable<
    VariantProps<typeof offeringComparisonHeightVariants>["height"]
>;

/** Heading element used for the comparison's shared title. */
export type OfferingComparisonHeading = NonNullable<HeadingProps["as"]>;

/** Action emphasis mapped to the corresponding Button styling. */
export type OfferingCardActionEmphasis = "primary" | "secondary";

interface OfferingActionBase {
    /** Stable key used when rendering the action list. */
    id: string;
    /** Visible action text and accessible name. */
    label: string;
    /** Visual emphasis; defaults to "secondary". */
    emphasis?: OfferingCardActionEmphasis;
    /** Disables the action without removing it from the action row. */
    disabled?: boolean;
    /** Shows the button loading state while the consumer handles the operation. */
    loading?: boolean;
}

/**
 * An action attached to an offering card. Links navigate in the same tab,
 * popup actions signal dialog semantics and show an info icon, and plain
 * actions cover state changes and application-owned navigation.
 */
export type OfferingCardAction =
    | (OfferingActionBase & {
          kind: "link";
          href: string;
      })
    | (OfferingActionBase & {
          kind: "popup";
          onSelect: () => void;
      })
    | (OfferingActionBase & {
          kind: "action";
          onSelect: () => void;
      });

export interface OfferingComparisonProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
    /** Shared display title shown above every card in the comparison. */
    title?: React.ReactNode;
    /** Heading level for the shared title. Defaults to "h2". */
    headingAs?: OfferingComparisonHeading;
    /** Minimum height applied to every card. Defaults to "normal". */
    height?: OfferingComparisonHeight;
    /** Accessible name for the scrollable card region when no title is rendered. */
    scrollLabel?: string;
}

/**
 * Horizontally scrollable comparison group for 2-5 or more offerings. The group
 * owns the shared display title and minimum card height, stretches every card
 * to the tallest card in the row, and gives the card list an accessible,
 * keyboard-focusable scroll region.
 */
const OfferingComparison = React.forwardRef<HTMLElement, OfferingComparisonProps>(
    (
        {
            title,
            headingAs = "h2",
            height = "normal",
            scrollLabel = "Offering comparison",
            className,
            children,
            ...props
        },
        ref,
    ) => {
        const titleId = React.useId();

        return (
            <section
                ref={ref}
                data-height={height}
                className={cn(
                    "flex min-w-0 flex-col gap-6",
                    offeringComparisonHeightVariants({ height }),
                    className,
                )}
                {...props}
            >
                {title ? (
                    <Heading
                        id={titleId}
                        as={headingAs}
                        className="break-words text-balance text-5xl leading-[0.95] font-black tracking-tighter sm:text-7xl lg:text-8xl"
                    >
                        {title}
                    </Heading>
                ) : null}
                <div
                    role="region"
                    tabIndex={0}
                    aria-labelledby={title ? titleId : undefined}
                    aria-label={title ? undefined : scrollLabel}
                    className="grid snap-x snap-mandatory auto-cols-[minmax(min(15rem,80vw),1fr)] grid-flow-col items-stretch justify-center-safe gap-5 overflow-x-auto overflow-y-hidden overscroll-x-contain p-2 [scrollbar-width:thin] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 [&>*]:min-h-[var(--offering-card-min-height,700px)] [&>*]:snap-start"
                >
                    {children}
                </div>
            </section>
        );
    },
);
OfferingComparison.displayName = "OfferingComparison";

/**
 * Composable offering card. Compose the optional media, body, footer, and tags
 * inside it; the card grows with its content and never scrolls internally.
 */
export interface OfferingCardProps extends Omit<CardProps, "padding" | "panel"> {
    /** Applies the recommended outline and announces the card as recommended. */
    recommended?: boolean;
    /**
     * Screen-reader text paired with `recommended`. Pass `null` when the card
     * already contains an equivalent visible label.
     */
    recommendedLabel?: string | null;
}

/** Composable offering card that grows with its content without internal scrolling. */
const OfferingCard = React.forwardRef<HTMLDivElement, OfferingCardProps>(
    (
        {
            className,
            variant,
            recommended = false,
            recommendedLabel = "Recommended",
            children,
            ...props
        },
        ref,
    ) => (
        <Card
            ref={ref}
            variant={variant}
            padding="none"
            data-recommended={recommended ? "true" : undefined}
            className={cn(
                "relative flex min-w-0 flex-col overflow-hidden",
                recommended && "outline-2 -outline-offset-2 outline-primary-600",
                className,
            )}
            {...props}
        >
            {recommended && recommendedLabel ? (
                <span className="sr-only">{recommendedLabel}</span>
            ) : null}
            {children}
        </Card>
    ),
);
OfferingCard.displayName = "OfferingCard";

/** Optional media slot pinned to the top of an offering card. */
export interface OfferingCardMediaProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Optional media slot pinned to the top of an offering card. */
const OfferingCardMedia = React.forwardRef<HTMLDivElement, OfferingCardMediaProps>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("w-full shrink-0 overflow-hidden", className)} {...props} />
    ),
);
OfferingCardMedia.displayName = "OfferingCardMedia";

/** Flexible content region that grows to fill the space above the footer. */
export interface OfferingCardBodyProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Flexible content region that grows to fill the space above the footer. */
const OfferingCardBody = React.forwardRef<HTMLDivElement, OfferingCardBodyProps>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn("flex min-w-0 flex-1 flex-col gap-4 p-6", className)}
            {...props}
        />
    ),
);
OfferingCardBody.displayName = "OfferingCardBody";

/**
 * Bottom action area pinned with flex `mt-auto` so it stays at the bottom of
 * equal-height cards while remaining in normal layout flow as content grows.
 */
export interface OfferingCardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

/** Bottom action area pinned with flex layout while remaining in normal document flow. */
const OfferingCardFooter = React.forwardRef<HTMLDivElement, OfferingCardFooterProps>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn("mt-auto flex flex-wrap items-center gap-3 p-6 pt-0", className)}
            {...props}
        />
    ),
);
OfferingCardFooter.displayName = "OfferingCardFooter";

export interface OfferingCardActionsProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "children"
> {
    /**
     * Typed action data rendered as buttons or same-tab links. `link` actions
     * navigate in the same tab, `popup` actions expose `aria-haspopup="dialog"`
     * with an info cue while the consumer owns the dialog, and `action` actions
     * are native buttons for state changes. Emphasis defaults to `"secondary"`.
     */
    actions: readonly OfferingCardAction[];
}

/** Renders typed card actions with consistent semantics, emphasis, loading, and disabled states. */
const OfferingCardActions = React.forwardRef<HTMLDivElement, OfferingCardActionsProps>(
    ({ actions, className, ...props }, ref) => {
        if (actions.length === 0) {
            return null;
        }

        return (
            <div
                ref={ref}
                className={cn("flex flex-wrap items-center gap-3", className)}
                {...props}
            >
                {actions.map((action) => {
                    const emphasis = action.emphasis ?? "secondary";
                    const sharedProps = {
                        priority: emphasis,
                        disabled: action.disabled,
                        loading: action.loading,
                    } as const;

                    if (action.kind === "link") {
                        return (
                            <Button key={action.id} {...sharedProps} href={action.href}>
                                {action.label}
                            </Button>
                        );
                    }

                    if (action.kind === "popup") {
                        return (
                            <Button
                                key={action.id}
                                {...sharedProps}
                                type="button"
                                aria-haspopup="dialog"
                                rightIcon={<Icon icon={Info} />}
                                onClick={action.onSelect}
                            >
                                {action.label}
                            </Button>
                        );
                    }

                    return (
                        <Button
                            key={action.id}
                            {...sharedProps}
                            type="button"
                            onClick={action.onSelect}
                        >
                            {action.label}
                        </Button>
                    );
                })}
            </div>
        );
    },
);
OfferingCardActions.displayName = "OfferingCardActions";

export {
    OfferingComparison,
    OfferingCard,
    OfferingCardMedia,
    OfferingCardBody,
    OfferingCardFooter,
    OfferingCardActions,
};
