"use client";

import * as React from "react";
import { Check, Copy, Eye, EyeOff, X } from "lucide-react";
import { cn } from "../utils/cn";
import { useCopyFeedback } from "../utils/copy";
import { Button } from "./Button";

export interface CopyFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onCopy"> {
    /** Value shown in the read-only field and copied to the clipboard. */
    value: string;
    /** Visible field label. When omitted, an accessible label is still applied. */
    label?: React.ReactNode;
    /** Supporting description below the field. */
    description?: React.ReactNode;
    /** Text for the copy button before copying. */
    copyLabel?: string;
    /** Text for the copy button immediately after a successful copy. */
    copiedLabel?: string;
    /** Text for the copy button after a copy failure. */
    copyFailedLabel?: string;
    /** Called after the value is successfully copied. */
    onCopy?: (value: string) => void;
    /** Disables copying and value reveal controls. */
    disabled?: boolean;
    /** Masks the displayed value while still copying the full value. */
    maskValue?: boolean;
    /** Shows a control to reveal a masked value. */
    revealable?: boolean;
    /** Input element id. */
    id?: string;
    /** Optional form field name. */
    name?: string;
}

/**
 * Read-only copyable field with clipboard feedback, optional masking, and
 * reveal controls, suitable for API keys, webhook URLs, and connection strings.
 */
const CopyField = React.forwardRef<HTMLDivElement, CopyFieldProps>(
    (
        {
            value,
            label,
            description,
            copyLabel = "Copy",
            copiedLabel = "Copied",
            copyFailedLabel = "Copy failed",
            onCopy,
            disabled = false,
            maskValue = false,
            revealable = false,
            id,
            name,
            className,
            ...props
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;
        const descriptionId = description ? `${inputId}-description` : undefined;
        const { status, copy } = useCopyFeedback(2000, value);
        const [revealed, setRevealed] = React.useState(!maskValue);

        React.useEffect(() => {
            setRevealed(!maskValue);
        }, [maskValue, value]);

        const maskedValue = value.length > 0 ? "•".repeat(Math.min(value.length, 32)) : "";
        const displayValue = maskValue && !revealed ? maskedValue : value;
        const currentCopyLabel =
            status === "copied" ? copiedLabel : status === "error" ? copyFailedLabel : copyLabel;
        const copyButtonLabel =
            typeof label === "string" && label.length > 0
                ? `${currentCopyLabel} ${label}`
                : currentCopyLabel;
        const statusLabel =
            status === "copied" ? copiedLabel : status === "error" ? copyFailedLabel : "";

        const handleCopy = async () => {
            if (disabled) {
                return;
            }
            const succeeded = await copy(value);
            if (succeeded) {
                onCopy?.(value);
            }
        };

        return (
            <div ref={ref} className={cn("space-y-2", className)} {...props}>
                {label ? (
                    <label htmlFor={inputId} className="block text-sm font-medium text-foreground">
                        {label}
                    </label>
                ) : null}
                <div className="flex items-center gap-2">
                    {maskValue && name ? (
                        <input type="hidden" name={name} value={value} disabled={disabled} />
                    ) : null}
                    <input
                        id={inputId}
                        name={maskValue ? undefined : name}
                        readOnly
                        value={displayValue}
                        disabled={disabled}
                        aria-label={label ? undefined : "Value to copy"}
                        aria-describedby={descriptionId}
                        className={cn(
                            "flex h-10 min-w-0 flex-1 rounded-md border border-border bg-surface-muted px-3 py-2 font-mono text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
                        )}
                    />
                    {maskValue && revealable ? (
                        <Button
                            type="button"
                            priority="tertiary"
                            size="sm"
                            disabled={disabled}
                            onClick={() => setRevealed((previous) => !previous)}
                            aria-label={revealed ? "Hide value" : "Show value"}
                            aria-pressed={revealed}
                            leftIcon={
                                revealed ? (
                                    <EyeOff aria-hidden="true" className="h-4 w-4" />
                                ) : (
                                    <Eye aria-hidden="true" className="h-4 w-4" />
                                )
                            }
                        >
                            {revealed ? "Hide" : "Show"}
                        </Button>
                    ) : null}
                    <Button
                        type="button"
                        priority="secondary"
                        size="sm"
                        disabled={disabled}
                        onClick={() => void handleCopy()}
                        aria-label={copyButtonLabel}
                        leftIcon={
                            status === "copied" ? (
                                <Check aria-hidden="true" className="h-4 w-4" />
                            ) : status === "error" ? (
                                <X aria-hidden="true" className="h-4 w-4" />
                            ) : (
                                <Copy aria-hidden="true" className="h-4 w-4" />
                            )
                        }
                    >
                        {currentCopyLabel}
                    </Button>
                </div>
                <span role="status" aria-live="polite" className="sr-only">
                    {statusLabel}
                </span>
                {description ? (
                    <p id={descriptionId} className="text-xs text-muted-foreground">
                        {description}
                    </p>
                ) : null}
            </div>
        );
    },
);
CopyField.displayName = "CopyField";

export { CopyField };
