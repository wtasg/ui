"use client";

import * as React from "react";
import { Check, Copy, X } from "lucide-react";
import { cn } from "../utils/cn";
import { useCopyFeedback } from "../utils/copy";

export interface CodeBlockProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "children" | "onCopy"
> {
    /** Source code to display and optionally copy. */
    code: string;
    /** Optional language label shown in the header. */
    language?: string;
    /** Optional title or filename shown in the header. */
    label?: React.ReactNode;
    /** Displays line numbers beside each line. */
    showLineNumbers?: boolean;
    /** Shows the copy button. Defaults to true. */
    copyable?: boolean;
    /** Copy button label before copying. */
    copyLabel?: string;
    /** Copy button label after a successful copy. */
    copiedLabel?: string;
    /** Copy button label after a copy failure. */
    copyFailedLabel?: string;
    /** Called after the code is successfully copied. */
    onCopy?: (code: string) => void;
    /** 1-based line numbers to highlight. */
    highlightLines?: readonly number[];
    /** Wraps long lines instead of horizontal scrolling. */
    wrap?: boolean;
}

/**
 * Monospaced code block with optional header label, line numbers, highlighted
 * lines, and accessible copy-to-clipboard feedback.
 */
const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
    (
        {
            code,
            language,
            label,
            showLineNumbers = false,
            copyable = true,
            copyLabel = "Copy",
            copiedLabel = "Copied",
            copyFailedLabel = "Copy failed",
            onCopy,
            highlightLines,
            wrap = false,
            className,
            ...props
        },
        ref,
    ) => {
        const { status, copy } = useCopyFeedback(2000, code);
        const lines = code.split("\n");
        const highlighted = new Set(highlightLines ?? []);
        const useLineLayout = showLineNumbers || highlighted.size > 0;
        const statusLabel =
            status === "copied" ? copiedLabel : status === "error" ? copyFailedLabel : "";
        // Keep the accessible name in sync with the visible text so the
        // button satisfies WCAG 2.5.3 (Label in Name) in every state.
        const buttonLabel =
            status === "copied" ? copiedLabel : status === "error" ? copyFailedLabel : copyLabel;

        const handleCopy = async () => {
            const succeeded = await copy(code);
            if (succeeded) {
                onCopy?.(code);
            }
        };

        return (
            <div
                ref={ref}
                className={cn(
                    "overflow-hidden rounded-lg border border-[var(--ui-color-neutral-800)] bg-[var(--ui-color-neutral-950)] text-[var(--ui-color-neutral-100)] shadow-subtle",
                    className,
                )}
                {...props}
            >
                {label || language || copyable ? (
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--ui-color-neutral-800)] px-4 py-2">
                        <div className="flex min-w-0 items-center gap-2 text-xs text-[var(--ui-color-neutral-400)]">
                            {label ? (
                                <span className="truncate font-medium text-[var(--ui-color-neutral-200)]">
                                    {label}
                                </span>
                            ) : null}
                            {language ? (
                                <span className="rounded bg-[var(--ui-color-neutral-800)] px-1.5 py-0.5 font-mono uppercase tracking-wide">
                                    {language}
                                </span>
                            ) : null}
                        </div>
                        {copyable ? (
                            <button
                                type="button"
                                onClick={() => void handleCopy()}
                                aria-label={buttonLabel}
                                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--ui-color-neutral-700)] bg-[var(--ui-color-neutral-800)] px-2.5 py-1 text-xs font-medium text-[var(--ui-color-neutral-100)] transition-colors hover:bg-[var(--ui-color-neutral-700)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ui-color-neutral-950)]"
                            >
                                {status === "copied" ? (
                                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                                ) : status === "error" ? (
                                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                                ) : (
                                    <Copy aria-hidden="true" className="h-3.5 w-3.5" />
                                )}
                                {status === "copied"
                                    ? copiedLabel
                                    : status === "error"
                                      ? copyFailedLabel
                                      : copyLabel}
                            </button>
                        ) : null}
                    </div>
                ) : null}
                <span role="status" aria-live="polite" className="sr-only">
                    {statusLabel}
                </span>
                <pre
                    className={cn(
                        "overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[var(--ui-color-neutral-100)]",
                        wrap && "whitespace-pre-wrap break-words",
                    )}
                >
                    <code>
                        {useLineLayout
                            ? lines.map((line, index) => {
                                  const lineNumber = index + 1;
                                  const isHighlighted = highlighted.has(lineNumber);
                                  return (
                                      <span
                                          key={lineNumber}
                                          data-highlighted={isHighlighted ? "true" : undefined}
                                          className={cn(
                                              showLineNumbers
                                                  ? "grid grid-cols-[auto_1fr] gap-4 rounded-sm"
                                                  : "block rounded-sm",
                                              isHighlighted && "-mx-2 bg-primary-500/20 px-2",
                                          )}
                                      >
                                          {showLineNumbers ? (
                                              <span
                                                  aria-hidden="true"
                                                  className="select-none text-end text-[var(--ui-color-neutral-500)]"
                                              >
                                                  {lineNumber}
                                              </span>
                                          ) : null}
                                          <span className="min-w-0">{line || " "}</span>
                                      </span>
                                  );
                              })
                            : code}
                    </code>
                </pre>
            </div>
        );
    },
);
CodeBlock.displayName = "CodeBlock";

export { CodeBlock };
