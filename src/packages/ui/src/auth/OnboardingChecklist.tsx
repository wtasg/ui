"use client";

import { CheckCircle2, Circle, X } from "lucide-react";
import { cn } from "../utils/cn";
import { Button, IconButton } from "../primitives/Button";
import { Progress } from "../primitives/Progress";

export interface OnboardingTask {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    actionLabel?: string;
    onAction?: () => void;
}

export interface OnboardingChecklistProps {
    /** Heading shown at the top of the checklist. */
    title?: string;
    /** Optional short subtitle. */
    description?: string;
    /** Onboarding tasks. */
    tasks: OnboardingTask[];
    /** Called when a user toggles a task's completed state. */
    onToggleTask?: (taskId: string, completed: boolean) => void;
    /** Optional dismiss/skip callback. */
    onDismiss?: () => void;
    /** Message displayed when all tasks are complete. */
    completedMessage?: string;
    className?: string;
}

/**
 * Interactive onboarding checklist built on `Progress` with completable tasks,
 * optional task actions, dismiss button, and completion feedback.
 */
function OnboardingChecklist({
    title = "Get started",
    description = "Complete these steps to finish setting up your workspace.",
    tasks,
    onToggleTask,
    onDismiss,
    completedMessage = "All set! Your workspace is ready to go.",
    className,
}: OnboardingChecklistProps) {
    const completedCount = tasks.filter((t) => t.completed).length;
    const totalCount = tasks.length;
    const percent = totalCount === 0 ? 100 : Math.round((completedCount / totalCount) * 100);
    const allDone = totalCount > 0 && completedCount === totalCount;

    return (
        <section
            aria-label={title}
            className={cn(
                "space-y-4 rounded-xl border border-border bg-surface p-5 shadow-subtle",
                className,
            )}
        >
            <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                    <h2 className="text-lg font-bold text-foreground">{title}</h2>
                    {description && <p className="text-sm text-muted-foreground">{description}</p>}
                </div>
                {onDismiss && (
                    <IconButton
                        ariaLabel="Dismiss onboarding checklist"
                        size="xs"
                        priority="ghost"
                        icon={<X className="h-4 w-4" />}
                        onClick={onDismiss}
                    />
                )}
            </div>

            <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                        {completedCount} of {totalCount} completed
                    </span>
                    <span className="font-semibold text-foreground">{percent}%</span>
                </div>
                <Progress value={percent} aria-label={`${title} progress`} />
            </div>

            {allDone ? (
                <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg bg-[var(--ui-color-success-soft)] px-3 py-2.5 text-sm font-medium text-[var(--ui-color-success-text)]"
                >
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
                    <span>{completedMessage}</span>
                </div>
            ) : (
                <ul className="divide-y divide-border rounded-lg border border-border">
                    {tasks.map((task) => (
                        <li
                            key={task.id}
                            className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5"
                        >
                            <button
                                type="button"
                                aria-pressed={task.completed}
                                onClick={() => onToggleTask?.(task.id, !task.completed)}
                                className="flex min-w-0 flex-1 items-start gap-2.5 text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                            >
                                {task.completed ? (
                                    <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ui-color-success)]"
                                    />
                                ) : (
                                    <Circle
                                        aria-hidden="true"
                                        className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground"
                                    />
                                )}
                                <span className="min-w-0">
                                    <span
                                        className={cn(
                                            "block text-sm font-medium",
                                            task.completed
                                                ? "text-muted-foreground line-through"
                                                : "text-foreground",
                                        )}
                                    >
                                        {task.title}
                                    </span>
                                    {task.description && (
                                        <span className="block text-xs text-muted-foreground">
                                            {task.description}
                                        </span>
                                    )}
                                </span>
                            </button>
                            {!task.completed && task.onAction && (
                                <Button
                                    size="xs"
                                    priority="secondary"
                                    aria-label={`${task.title}: ${task.actionLabel ?? "Start"}`}
                                    onClick={task.onAction}
                                >
                                    {task.actionLabel ?? "Start"}
                                </Button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}

OnboardingChecklist.displayName = "OnboardingChecklist";

export { OnboardingChecklist };
