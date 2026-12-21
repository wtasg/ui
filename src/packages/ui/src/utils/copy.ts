"use client";

import * as React from "react";

/** @internal Clipboard status shared by copy-capable components. */
export type CopyStatus = "idle" | "copied" | "error";

/**
 * Copy text to the system clipboard with a DOM fallback for environments where
 * the async Clipboard API is unavailable.
 */
export async function copyTextToClipboard(text: string): Promise<void> {
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    let succeeded = false;
    try {
        succeeded = typeof document.execCommand === "function" && document.execCommand("copy");
    } finally {
        textarea.remove();
    }

    if (!succeeded) {
        throw new Error("Unable to copy to the clipboard.");
    }
}

/**
 * @internal Manages temporary "copied"/"error" status feedback for copy
 * buttons and resets it after a short delay.
 */
export function useCopyFeedback(resetDelay = 2000, sourceText?: string) {
    const [status, setStatus] = React.useState<CopyStatus>("idle");
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
    const invocationIdRef = React.useRef(0);
    const mountedRef = React.useRef(true);

    const clearResetTimer = React.useCallback(() => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    }, []);

    React.useEffect(() => {
        mountedRef.current = true;
        return () => {
            mountedRef.current = false;
            invocationIdRef.current += 1;
            clearResetTimer();
        };
    }, [clearResetTimer]);

    React.useEffect(() => {
        invocationIdRef.current += 1;
        clearResetTimer();
        setStatus("idle");
    }, [sourceText, clearResetTimer]);

    const copy = React.useCallback(
        async (text: string): Promise<boolean> => {
            const invocationId = ++invocationIdRef.current;
            clearResetTimer();

            try {
                await copyTextToClipboard(text);
                if (!mountedRef.current || invocationIdRef.current !== invocationId) {
                    return false;
                }
                setStatus("copied");
                timeoutRef.current = setTimeout(() => {
                    if (mountedRef.current && invocationIdRef.current === invocationId) {
                        setStatus("idle");
                    }
                }, resetDelay);
                return true;
            } catch {
                if (!mountedRef.current || invocationIdRef.current !== invocationId) {
                    return false;
                }
                setStatus("error");
                timeoutRef.current = setTimeout(() => {
                    if (mountedRef.current && invocationIdRef.current === invocationId) {
                        setStatus("idle");
                    }
                }, resetDelay);
                return false;
            }
        },
        [resetDelay, clearResetTimer],
    );

    return { status, copy };
}
