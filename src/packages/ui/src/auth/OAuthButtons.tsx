"use client";

import * as React from "react";
import { KeyRound } from "lucide-react";
import { cn } from "../utils/cn";
import { Button } from "../primitives/Button";
import { Alert, AlertDescription } from "../primitives/Alert";

export interface OAuthProviderOption {
    id: string;
    label: string;
    icon?: React.ReactNode;
    disabled?: boolean;
}

export interface OAuthButtonsProps {
    /** Provider definitions to render. */
    providers: OAuthProviderOption[];
    /** Called when a user clicks a provider button. */
    onProviderSelect: (providerId: string) => void | Promise<void>;
    /** ID of a provider currently in a loading state. */
    loadingProviderId?: string | null;
    /** Optional error message shown above the buttons. */
    error?: string | null;
    /** Layout direction of provider buttons. */
    layout?: "stack" | "grid";
    /** Optional className on the container. */
    className?: string;
}

/**
 * Accessible OAuth/SSO provider button group with loading and error feedback.
 */
function OAuthButtons({
    providers,
    onProviderSelect,
    loadingProviderId = null,
    error,
    layout = "stack",
    className,
}: OAuthButtonsProps) {
    return (
        <div className={cn("space-y-3", className)}>
            {error && (
                <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div
                className={cn(layout === "grid" ? "grid grid-cols-2 gap-2" : "flex flex-col gap-2")}
            >
                {providers.map((provider) => {
                    const isLoading = loadingProviderId === provider.id;
                    return (
                        <Button
                            key={provider.id}
                            type="button"
                            priority="secondary"
                            fullWidth
                            loading={isLoading}
                            disabled={
                                provider.disabled || (loadingProviderId !== null && !isLoading)
                            }
                            onClick={() => onProviderSelect(provider.id)}
                        >
                            {provider.icon ? (
                                <span aria-hidden="true" className="me-2 shrink-0">
                                    {provider.icon}
                                </span>
                            ) : null}
                            <span>{provider.label}</span>
                        </Button>
                    );
                })}
            </div>
        </div>
    );
}

OAuthButtons.displayName = "OAuthButtons";

export interface PasskeyButtonProps {
    label?: string;
    loading?: boolean;
    disabled?: boolean;
    onClick: () => void | Promise<void>;
    className?: string;
}

/**
 * Passkey / WebAuthn-ready action button.
 */
function PasskeyButton({
    label = "Continue with passkey",
    loading = false,
    disabled = false,
    onClick,
    className,
}: PasskeyButtonProps) {
    return (
        <Button
            type="button"
            priority="secondary"
            fullWidth
            loading={loading}
            disabled={disabled}
            onClick={onClick}
            className={className}
        >
            <KeyRound aria-hidden="true" className="me-2 h-4 w-4 shrink-0" />
            <span>{label}</span>
        </Button>
    );
}

PasskeyButton.displayName = "PasskeyButton";

export { OAuthButtons, PasskeyButton };
