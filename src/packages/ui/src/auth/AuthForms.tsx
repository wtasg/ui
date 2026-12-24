"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Alert, AlertDescription } from "../primitives/Alert";
import { Input } from "../primitives/Input";
import { Label } from "../primitives/Label";
import { SubmitButton } from "../forms/SubmitButton";

function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export interface SignInFormValues {
    email: string;
    password: string;
}

export interface SignInFormProps {
    /** Async or sync handler invoked with validated email and password values. */
    onSubmit: (values: SignInFormValues) => void | Promise<void>;
    /** Optional slot for OAuthButtons / PasskeyButton above or below the form. */
    providersSlot?: React.ReactNode;
    /** Optional footer slot (e.g., "Forgot password?" or "Create account" links). */
    footer?: React.ReactNode;
    /** Label text displayed on the submit button. */
    submitLabel?: string;
    /** Additional CSS classes applied to the form element. */
    className?: string;
}

/**
 * Accessible sign-in form with `autocomplete="email"` and `"current-password"`,
 * built-in client validation, loading state, and `role="alert"` error feedback.
 */
function SignInForm({
    onSubmit,
    providersSlot,
    footer,
    submitLabel = "Sign in",
    className,
}: SignInFormProps) {
    const id = React.useId();
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [submitting, setSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!isValidEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        if (!password) {
            setError("Please enter your password.");
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await onSubmit({ email: email.trim(), password });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to sign in.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={cn("space-y-4", className)}>
            {providersSlot}
            {error && (
                <Alert variant="destructive" role="alert">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-email`} required>
                    Email
                </Label>
                <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    required
                />
            </div>
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-password`} required>
                    Password
                </Label>
                <Input
                    id={`${id}-password`}
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="••••••••"
                    required
                />
            </div>
            <SubmitButton loading={submitting} fullWidth>
                {submitLabel}
            </SubmitButton>
            {footer}
        </form>
    );
}
SignInForm.displayName = "SignInForm";

export interface SignUpFormValues {
    name: string;
    email: string;
    password: string;
}

export interface SignUpFormProps {
    /** Async or sync handler invoked with validated name, email, and password values. */
    onSubmit: (values: SignUpFormValues) => void | Promise<void>;
    /** Minimum required password length enforced during client-side validation. */
    minPasswordLength?: number;
    /** Optional slot for OAuthButtons / PasskeyButton above or below the form. */
    providersSlot?: React.ReactNode;
    /** Optional footer slot (e.g., "Already have an account?" link). */
    footer?: React.ReactNode;
    /** Label text displayed on the submit button. */
    submitLabel?: string;
    /** Additional CSS classes applied to the form element. */
    className?: string;
}

/**
 * Accessible sign-up form with `autocomplete="name"`, `"email"`, and `"new-password"`.
 */
function SignUpForm({
    onSubmit,
    minPasswordLength = 8,
    providersSlot,
    footer,
    submitLabel = "Create account",
    className,
}: SignUpFormProps) {
    const id = React.useId();
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [submitting, setSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }
        if (!isValidEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        if (password.length < minPasswordLength) {
            setError(`Password must be at least ${minPasswordLength} characters.`);
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await onSubmit({ name: name.trim(), email: email.trim(), password });
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to create account.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={cn("space-y-4", className)}>
            {providersSlot}
            {error && (
                <Alert variant="destructive" role="alert">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-name`} required>
                    Full name
                </Label>
                <Input
                    id={`${id}-name`}
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Ada Lovelace"
                    required
                />
            </div>
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-email`} required>
                    Email
                </Label>
                <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@company.com"
                    required
                />
            </div>
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-password`} required>
                    Password
                </Label>
                <Input
                    id={`${id}-password`}
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={`At least ${minPasswordLength} characters`}
                    required
                />
            </div>
            <SubmitButton loading={submitting} fullWidth>
                {submitLabel}
            </SubmitButton>
            {footer}
        </form>
    );
}
SignUpForm.displayName = "SignUpForm";

export interface ForgotPasswordFormProps {
    /** Async or sync handler invoked with the validated email address. */
    onSubmit: (email: string) => void | Promise<void>;
    /** Label text displayed on the submit button. */
    submitLabel?: string;
    /** Confirmation message shown after the reset request succeeds. */
    successMessage?: string;
    /** Fallback error text when the rejected error has no message. */
    fallbackErrorMessage?: string;
    /** Additional CSS classes applied to the form element. */
    className?: string;
}

/**
 * Accessible password-reset request form.
 */
function ForgotPasswordForm({
    onSubmit,
    submitLabel = "Send reset link",
    successMessage = "If an account matches that email, a reset link has been sent.",
    fallbackErrorMessage = "Unable to send reset link.",
    className,
}: ForgotPasswordFormProps) {
    const id = React.useId();
    const [email, setEmail] = React.useState("");
    const [submitting, setSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);
    const [sent, setSent] = React.useState(false);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setSent(false);
        if (!isValidEmail(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await onSubmit(email.trim());
            setSent(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : fallbackErrorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={cn("space-y-4", className)}>
            {error && (
                <Alert variant="destructive" role="alert">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {sent && (
                <Alert variant="success" role="status">
                    <AlertDescription>{successMessage}</AlertDescription>
                </Alert>
            )}
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-email`} required>
                    Email
                </Label>
                <Input
                    id={`${id}-email`}
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                        setEmail(event.target.value);
                        if (sent) setSent(false);
                    }}
                    placeholder="you@company.com"
                    required
                />
            </div>
            <SubmitButton loading={submitting} fullWidth>
                {submitLabel}
            </SubmitButton>
        </form>
    );
}
ForgotPasswordForm.displayName = "ForgotPasswordForm";

export interface ResetPasswordFormProps {
    /** Async or sync handler invoked with the confirmed new password. */
    onSubmit: (password: string) => void | Promise<void>;
    /** Minimum required password length enforced during client-side validation. */
    minPasswordLength?: number;
    /** Label text displayed on the submit button. */
    submitLabel?: string;
    /** Additional CSS classes applied to the form element. */
    className?: string;
}

/**
 * Accessible password reset form with confirmation matching.
 */
function ResetPasswordForm({
    onSubmit,
    minPasswordLength = 8,
    submitLabel = "Reset password",
    className,
}: ResetPasswordFormProps) {
    const id = React.useId();
    const [password, setPassword] = React.useState("");
    const [confirm, setConfirm] = React.useState("");
    const [submitting, setSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (password.length < minPasswordLength) {
            setError(`Password must be at least ${minPasswordLength} characters.`);
            return;
        }
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await onSubmit(password);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Unable to reset password.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className={cn("space-y-4", className)}>
            {error && (
                <Alert variant="destructive" role="alert">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-password`} required>
                    New password
                </Label>
                <Input
                    id={`${id}-password`}
                    type="password"
                    autoComplete="new-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />
            </div>
            <div className="space-y-1.5">
                <Label htmlFor={`${id}-confirm`} required>
                    Confirm password
                </Label>
                <Input
                    id={`${id}-confirm`}
                    type="password"
                    autoComplete="new-password"
                    value={confirm}
                    onChange={(event) => setConfirm(event.target.value)}
                    required
                />
            </div>
            <SubmitButton loading={submitting} fullWidth>
                {submitLabel}
            </SubmitButton>
        </form>
    );
}
ResetPasswordForm.displayName = "ResetPasswordForm";

export interface MagicLinkFormProps {
    /** Async or sync handler invoked with the validated email address. */
    onSubmit: (email: string) => void | Promise<void>;
    /** Label text displayed on the submit button. */
    submitLabel?: string;
    /** Confirmation message shown after the magic link request succeeds. */
    successMessage?: string;
    /** Additional CSS classes applied to the form element. */
    className?: string;
}

/**
 * Accessible passwordless magic-link sign-in form.
 */
function MagicLinkForm({
    onSubmit,
    submitLabel = "Send magic link",
    successMessage = "Check your inbox for a one-time sign-in link.",
    className,
}: MagicLinkFormProps) {
    return (
        <ForgotPasswordForm
            onSubmit={onSubmit}
            submitLabel={submitLabel}
            successMessage={successMessage}
            fallbackErrorMessage="Unable to send magic link."
            className={className}
        />
    );
}
MagicLinkForm.displayName = "MagicLinkForm";

export { SignInForm, SignUpForm, ForgotPasswordForm, ResetPasswordForm, MagicLinkForm };
