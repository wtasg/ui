"use client";

import * as React from "react";
// Button centralizes target/rel hardening through getSafeLinkRel, so the dynamic
// target expression cannot be validated statically by this rule.
/* eslint-disable react/jsx-no-target-blank */
import { Slot } from "@radix-ui/react-slot";
import { mergeButtonClasses } from "./button.classes";
import { getSafeLinkRel, sanitizeLinkHref } from "../utils/url";
import { getButtonClasses, resolveButtonPriority, resolveButtonShape } from "./button.styles";
import type {
    ButtonGroupProps,
    ButtonLinkProps,
    ButtonProps,
    IconButtonProps,
} from "./button.types";

function Spinner() {
    return (
        <svg
            className="h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
            data-testid="button-spinner"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
        </svg>
    );
}

/**
 * Button component for triggering actions or navigating to links.
 * Supports different shapes, priorities, sizes, icons, and loading states.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            shape,
            priority,
            variant,
            size,
            radius,
            asChild = false,
            loading = false,
            fullWidth = false,
            children,
            disabled,
            href,
            target,
            rel,
            leftIcon,
            rightIcon,
            ariaLabel,
            onClick,
            onKeyDown,
            onAuxClick,
            onContextMenu,
            ...props
        },
        ref,
    ) => {
        const safeHref = sanitizeLinkHref(href);
        const hasUnsafeHref = Boolean(href) && !safeHref;
        const resolvedPriority = resolveButtonPriority(priority, variant);
        const resolvedShape = resolveButtonShape(shape, radius);
        const isDisabled = Boolean(disabled || loading || hasUnsafeHref);
        const safeRel = safeHref ? getSafeLinkRel(target, rel) : undefined;
        const buttonClasses = getButtonClasses({
            shape: resolvedShape,
            priority: resolvedPriority,
            size,
            fullWidth,
            className,
        });
        const content = (
            <>
                {loading && <Spinner />}
                {leftIcon}
                {children ? (
                    <span
                        className={mergeButtonClasses(
                            "inline-flex items-center justify-center gap-1.5 whitespace-nowrap [&>svg]:shrink-0",
                            loading && "opacity-70",
                        )}
                    >
                        {children}
                    </span>
                ) : null}
                {rightIcon}
            </>
        );

        if (href) {
            return (
                <a
                    className={buttonClasses}
                    href={safeHref}
                    target={safeHref ? target : undefined}
                    rel={safeRel}
                    aria-disabled={isDisabled || undefined}
                    aria-busy={loading || undefined}
                    aria-label={ariaLabel}
                    onClick={(event) => {
                        if (isDisabled) {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                        }

                        onClick?.(event);
                    }}
                    onKeyDown={(event) => {
                        if (isDisabled && (event.key === "Enter" || event.key === " ")) {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                        }

                        onKeyDown?.(event);
                    }}
                    onAuxClick={(event) => {
                        if (isDisabled) {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                        }

                        onAuxClick?.(event);
                    }}
                    onContextMenu={(event) => {
                        if (isDisabled) {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                        }

                        onContextMenu?.(event);
                    }}
                    {...props}
                >
                    {content}
                </a>
            );
        }

        const Comp = asChild ? Slot : "button";

        return (
            <Comp
                className={buttonClasses}
                ref={ref}
                disabled={isDisabled}
                aria-disabled={isDisabled || undefined}
                aria-busy={loading || undefined}
                aria-label={ariaLabel}
                onClick={(event) => {
                    if (isDisabled) {
                        event.preventDefault();
                        event.stopPropagation();
                        return;
                    }

                    onClick?.(event as React.MouseEvent<HTMLButtonElement>);
                }}
                onKeyDown={(event) => {
                    if (isDisabled && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        event.stopPropagation();
                        return;
                    }

                    onKeyDown?.(event as React.KeyboardEvent<HTMLButtonElement>);
                }}
                onAuxClick={(event) => {
                    if (isDisabled) {
                        event.preventDefault();
                        event.stopPropagation();
                        return;
                    }

                    onAuxClick?.(event as React.MouseEvent<HTMLButtonElement>);
                }}
                onContextMenu={(event) => {
                    if (isDisabled) {
                        event.preventDefault();
                        event.stopPropagation();
                        return;
                    }

                    onContextMenu?.(event as React.MouseEvent<HTMLButtonElement>);
                }}
                {...props}
            >
                {asChild ? children : content}
            </Comp>
        );
    },
);
Button.displayName = "Button";

/**
 * ButtonLink component that acts as a wrapper around Button specifically optimized for links.
 */
function ButtonLink({ href, ...props }: ButtonLinkProps) {
    return <Button href={href} {...props} />;
}

/**
 * IconButton renders a button enclosing a single icon with a defaults circular shape.
 */
const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
    ({ icon, children, shape = "circle", ariaLabel, ...props }, ref) => {
        return (
            <Button ref={ref} shape={shape} ariaLabel={ariaLabel} aria-label={ariaLabel} {...props}>
                {icon ?? children}
            </Button>
        );
    },
);
IconButton.displayName = "IconButton";

/**
 * ButtonGroup groups multiple buttons together in a contiguous flex container.
 */
const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={mergeButtonClasses(
                    "inline-flex items-stretch *:rounded-none [&>*:first-child]:rounded-s-md [&>*:last-child]:rounded-e-md [&>*:not(:first-child)]:-ms-px",
                    className,
                )}
                role="group"
                {...props}
            >
                {children}
            </div>
        );
    },
);
ButtonGroup.displayName = "ButtonGroup";

const buttonVariants = getButtonClasses;

export { Button, ButtonGroup, ButtonLink, IconButton, buttonVariants };
export type {
    ButtonGroupProps,
    ButtonLinkProps,
    ButtonPriority,
    ButtonProps,
    ButtonShape,
    ButtonSize,
    IconButtonProps,
} from "./button.types";
