"use client";

import * as React from "react";
import { cn } from "../utils/cn";

export interface OtpInputProps {
    /** Number of verification code digits/characters. Defaults to 6. */
    length?: number;
    /** Controlled value string. */
    value?: string;
    /** Initial value when uncontrolled. */
    defaultValue?: string;
    /** Called whenever the OTP value changes. */
    onChange?: (value: string) => void;
    /** Called when all `length` slots are filled. */
    onComplete?: (value: string) => void;
    /** Input mode: `"numeric"` restricts to 0-9; `"alphanumeric"` allows A-Z/0-9. */
    type?: "numeric" | "alphanumeric";
    /** Disables all inputs. */
    disabled?: boolean;
    /** Marks the group invalid for styling and aria-invalid. */
    invalid?: boolean;
    /** Accessible label for the OTP input group. */
    ariaLabel?: string;
    /** Optional className on the outer group wrapper. */
    className?: string;
}

/**
 * Accessible, paste-friendly, keyboard-navigable one-time passcode (OTP) input
 * with `autoComplete="one-time-code"` and Arrow/Backspace navigation.
 */
function OtpInput({
    length = 6,
    value: controlledValue,
    defaultValue = "",
    onChange,
    onComplete,
    type = "numeric",
    disabled = false,
    invalid = false,
    ariaLabel = "Verification code",
    className,
}: OtpInputProps) {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);
    const value = (controlledValue ?? uncontrolledValue).slice(0, length);
    const chars = Array.from({ length }, (_, idx) => value[idx] ?? "");

    const sanitizeChar = (raw: string): string => {
        if (type === "numeric") return raw.replace(/\D/g, "");
        return raw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
    };

    const commit = (next: string) => {
        const clamped = next.slice(0, length);
        if (controlledValue === undefined) {
            setUncontrolledValue(clamped);
        }
        onChange?.(clamped);
        if (clamped.length === length) {
            onComplete?.(clamped);
        }
    };

    const handleChange = (index: number, raw: string) => {
        const clean = sanitizeChar(raw);
        if (!clean) return;
        const nextChars = [...chars];
        const prev = chars[index] ?? "";

        // When typing into an already-filled slot (e.g. "1" -> "19"), keep only the newly typed char.
        if (prev && clean.length === 2) {
            const replacement = clean.startsWith(prev)
                ? clean[1]
                : clean.endsWith(prev)
                  ? clean[0]
                  : clean[clean.length - 1];
            nextChars[index] = replacement ?? "";
            commit(nextChars.join(""));
            if (index < length - 1) {
                inputRefs.current[index + 1]?.focus();
            }
            return;
        }

        if (clean.length > 1) {
            clean
                .slice(0, length - index)
                .split("")
                .forEach((ch, offset) => {
                    nextChars[index + offset] = ch;
                });
            commit(nextChars.join(""));
            const target = Math.min(index + clean.length, length - 1);
            inputRefs.current[target]?.focus();
            return;
        }
        nextChars[index] = clean[0] ?? "";
        commit(nextChars.join(""));
        if (index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace") {
            event.preventDefault();
            const nextChars = [...chars];
            if (nextChars[index]) {
                nextChars[index] = "";
                commit(nextChars.join(""));
            } else if (index > 0) {
                nextChars[index - 1] = "";
                commit(nextChars.join(""));
                inputRefs.current[index - 1]?.focus();
            }
        } else if (event.key === "ArrowLeft" && index > 0) {
            event.preventDefault();
            inputRefs.current[index - 1]?.focus();
        } else if (event.key === "ArrowRight" && index < length - 1) {
            event.preventDefault();
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (index: number, event: React.ClipboardEvent<HTMLInputElement>) => {
        event.preventDefault();
        const pasted = sanitizeChar(event.clipboardData.getData("text"));
        if (!pasted) return;
        const nextChars = [...chars];
        pasted
            .slice(0, length - index)
            .split("")
            .forEach((ch, offset) => {
                nextChars[index + offset] = ch;
            });
        commit(nextChars.join(""));
        const target = Math.min(index + pasted.length, length - 1);
        inputRefs.current[target]?.focus();
    };

    return (
        <div
            role="group"
            aria-label={ariaLabel}
            className={cn("flex items-center gap-2", className)}
        >
            {chars.map((char, index) => (
                <input
                    key={index}
                    ref={(el) => {
                        inputRefs.current[index] = el;
                    }}
                    type="text"
                    inputMode={type === "numeric" ? "numeric" : "text"}
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    maxLength={length}
                    value={char}
                    disabled={disabled}
                    aria-label={`${ariaLabel} digit ${index + 1} of ${length}`}
                    aria-invalid={invalid || undefined}
                    onFocus={(event) => event.currentTarget.select()}
                    onChange={(event) => handleChange(index, event.target.value)}
                    onKeyDown={(event) => handleKeyDown(index, event)}
                    onPaste={(event) => handlePaste(index, event)}
                    className={cn(
                        "h-11 w-10 rounded-md border bg-surface text-center font-mono text-base font-semibold text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50",
                        invalid ? "border-[var(--ui-color-danger)]" : "border-border",
                    )}
                />
            ))}
        </div>
    );
}

OtpInput.displayName = "OtpInput";

export { OtpInput };
