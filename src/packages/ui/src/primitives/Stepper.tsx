"use client";

import * as React from "react";
import { AlertCircle, Check } from "lucide-react";
import { cn } from "../utils/cn";

/** Visual and semantic state of an individual step. */
export type StepperStepStatus = "upcoming" | "current" | "complete" | "error";

/** A single step in a {@link Stepper}. */
export interface StepperStep {
    /** Stable step identifier. */
    id: string;
    /** Visible step label. */
    label: React.ReactNode;
    /** Optional supporting description. */
    description?: React.ReactNode;
    /** Overrides the automatically derived step status. */
    status?: StepperStepStatus;
    /** Prevents activating the step when step navigation is enabled. */
    disabled?: boolean;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange"> {
    /** Ordered steps to display. */
    steps: StepperStep[];
    /** Zero-based index of the current step. */
    currentStep: number;
    /** Called when a step is activated. Omit to render a read-only stepper. */
    onStepChange?: (stepIndex: number) => void;
    /** Layout direction. Defaults to `"horizontal"`. */
    orientation?: "horizontal" | "vertical";
    /** Accessible label for the ordered list. */
    ariaLabel?: string;
}

const markerClasses: Record<StepperStepStatus, string> = {
    upcoming: "border-border bg-surface text-muted-foreground",
    current: "border-primary-600 bg-primary-600 text-white",
    complete:
        "border-primary-600 bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-300",
    error: "border-[var(--ui-color-danger)] bg-[var(--ui-color-danger-soft)] text-[var(--ui-color-danger-text)]",
};

const statusLabels: Record<StepperStepStatus, string> = {
    upcoming: "Upcoming step",
    current: "Current step",
    complete: "Completed step",
    error: "Step has an error",
};

/**
 * Multi-step progress indicator with automatic complete/current/upcoming
 * states, error states, and optional interactive step navigation.
 */
const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
    (
        {
            steps,
            currentStep,
            onStepChange,
            orientation = "horizontal",
            ariaLabel = "Progress steps",
            className,
            ...props
        },
        ref,
    ) => {
        const isHorizontal = orientation === "horizontal";

        return (
            <ol
                ref={ref}
                aria-label={ariaLabel}
                className={cn(
                    "flex",
                    isHorizontal ? "flex-col gap-4 sm:flex-row sm:items-start" : "flex-col gap-0",
                    className,
                )}
                {...props}
            >
                {steps.map((step, index) => {
                    const status =
                        step.status ??
                        (index < currentStep
                            ? "complete"
                            : index === currentStep
                              ? "current"
                              : "upcoming");
                    const isInteractive = Boolean(onStepChange) && !step.disabled;
                    const content = (
                        <>
                            <span
                                aria-hidden="true"
                                className={cn(
                                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                                    markerClasses[status],
                                )}
                            >
                                {status === "complete" ? (
                                    <Check className="h-4 w-4" />
                                ) : status === "error" ? (
                                    <AlertCircle className="h-4 w-4" />
                                ) : (
                                    index + 1
                                )}
                            </span>
                            <span className="min-w-0 text-start">
                                <span className="block text-sm font-medium text-foreground">
                                    <span className="sr-only">{`${statusLabels[status]}: `}</span>
                                    {step.label}
                                </span>
                                {step.description ? (
                                    <span className="mt-0.5 block text-xs text-muted-foreground">
                                        {step.description}
                                    </span>
                                ) : null}
                            </span>
                        </>
                    );

                    return (
                        <li
                            key={step.id}
                            aria-current={
                                !isInteractive && status === "current" ? "step" : undefined
                            }
                            className={cn(
                                "relative flex min-w-0 gap-3",
                                isHorizontal ? "flex-1" : "pb-8 last:pb-0",
                            )}
                        >
                            {index < steps.length - 1 ? (
                                <span
                                    aria-hidden="true"
                                    className={cn(
                                        "absolute bg-border",
                                        isHorizontal
                                            ? "start-8 top-4 hidden h-px w-[calc(100%-2rem)] sm:block"
                                            : "start-4 top-8 h-[calc(100%-2rem)] w-px",
                                    )}
                                />
                            ) : null}
                            {isInteractive ? (
                                <button
                                    type="button"
                                    onClick={() => onStepChange?.(index)}
                                    aria-current={status === "current" ? "step" : undefined}
                                    className="flex min-w-0 flex-1 cursor-pointer items-start gap-3 rounded-md text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
                                >
                                    {content}
                                </button>
                            ) : (
                                <div className="flex min-w-0 flex-1 items-start gap-3">
                                    {content}
                                </div>
                            )}
                        </li>
                    );
                })}
            </ol>
        );
    },
);
Stepper.displayName = "Stepper";

export { Stepper };
