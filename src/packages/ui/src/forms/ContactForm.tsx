"use client";

import * as React from "react";
import { cn } from "../utils/cn";
import { Button } from "../primitives/Button";
import { wrapWithPanelFrame } from "../components/panelFrame.wrap";
import type { PanelFrameConfig } from "../components/PanelFrame";
import { FormActions } from "./FormActions";
import { FormCheckbox } from "./FormCheckbox";
import { FormError } from "./FormError";
import { FormField } from "./FormField";
import { FormHint } from "./FormHint";
import { FormInput } from "./FormInput";
import { FormLabel } from "./FormLabel";
import { FormSuccessMessage } from "./FormSuccessMessage";
import { FormTextarea } from "./FormTextarea";
import { SubmitButton } from "./SubmitButton";
import type { ContactFormData, ContactFormErrors, ContactFormFieldName } from "./form.types";
import {
    hasContactFormErrors,
    validateContactForm,
    validateContactFormField,
} from "./form.validation";

const DEFAULT_FORM_DATA: ContactFormData = {
    name: "",
    email: "",
    subject: "",
    message: "",
    consent: false,
};

export interface ContactFormProps extends Omit<
    React.FormHTMLAttributes<HTMLFormElement>,
    "onSubmit"
> {
    onSubmit?: (data: ContactFormData) => Promise<void> | void;
    onSubmitEvent?: (event: React.FormEvent<HTMLFormElement>) => void;
    defaultValues?: Partial<ContactFormData>;
    disabled?: boolean;
    resetOnSuccess?: boolean;
    submitLabel?: string;
    submittingLabel?: string;
    successMessage?: React.ReactNode;
    failureMessage?: React.ReactNode;
    /** Optional prefix for generated field IDs. Defaults to a unique per-form prefix. */
    idPrefix?: string;
    /** Optional sync or async validation invoked after built-in validation passes. */
    validate?: (
        data: ContactFormData,
    ) => Promise<ContactFormErrors | void> | ContactFormErrors | void;
    /** Opt-in panel chrome flags (floatable, left/right fixed, maximizable, minimizable, closeable). */
    panel?: PanelFrameConfig | boolean;
}

function getDescribedByIds(hintId?: string, errorId?: string) {
    return [hintId, errorId].filter(Boolean).join(" ") || undefined;
}

const ContactForm = React.forwardRef<HTMLFormElement, ContactFormProps>(
    (
        {
            onSubmit,
            onSubmitEvent,
            defaultValues,
            resetOnSuccess = true,
            submitLabel = "Send Message",
            submittingLabel = "Sending...",
            successMessage = "Your message has been sent successfully.",
            failureMessage = "Failed to send message. Please try again.",
            idPrefix,
            validate,
            panel,
            className,
            disabled,
            ...props
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const fieldPrefix = idPrefix ?? `contact-${generatedId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
        const nameId = `${fieldPrefix}-name`;
        const emailId = `${fieldPrefix}-email`;
        const subjectId = `${fieldPrefix}-subject`;
        const subjectHintId = `${subjectId}-hint`;
        const messageId = `${fieldPrefix}-message`;
        const messageHintId = `${messageId}-hint`;
        const consentId = `${fieldPrefix}-consent`;
        const [formData, setFormData] = React.useState<ContactFormData>({
            ...DEFAULT_FORM_DATA,
            ...defaultValues,
        });
        const [errors, setErrors] = React.useState<ContactFormErrors>({});
        const [isSubmitting, setIsSubmitting] = React.useState(false);
        const [isSubmitted, setIsSubmitted] = React.useState(false);
        const [submitError, setSubmitError] = React.useState<string | null>(null);

        const isDisabled = Boolean(disabled || isSubmitting);

        const setFieldValue = React.useCallback(
            <K extends ContactFormFieldName>(field: K, value: ContactFormData[K]) => {
                setFormData((previous) => ({ ...previous, [field]: value }));
            },
            [],
        );

        const validateField = React.useCallback(
            (field: ContactFormFieldName, nextData: ContactFormData) => {
                const fieldError = validateContactFormField(nextData, field);
                setErrors((previous) => ({ ...previous, [field]: fieldError }));
                return fieldError;
            },
            [],
        );

        const handleChange = React.useCallback(
            (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const { name, type } = event.target;
                const field = name as ContactFormFieldName;
                const value =
                    type === "checkbox"
                        ? (event.target as HTMLInputElement).checked
                        : event.target.value;
                const nextData = { ...formData, [field]: value } as ContactFormData;

                setFieldValue(field, value as never);

                if (errors[field]) {
                    validateField(field, nextData);
                }
            },
            [errors, formData, setFieldValue, validateField],
        );

        const handleBlur = React.useCallback(
            (event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                const field = event.target.name as ContactFormFieldName;
                validateField(field, formData);
            },
            [formData, validateField],
        );

        const handleSubmit = React.useCallback(
            async (event: React.FormEvent<HTMLFormElement>) => {
                event.preventDefault();
                onSubmitEvent?.(event);

                const validationErrors = validateContactForm(formData);
                setErrors(validationErrors);

                if (hasContactFormErrors(validationErrors)) {
                    setIsSubmitted(false);
                    return;
                }

                setSubmitError(null);
                setIsSubmitting(true);

                try {
                    if (validate) {
                        const asyncErrors = await validate(formData);
                        if (asyncErrors && hasContactFormErrors(asyncErrors)) {
                            setErrors(asyncErrors);
                            setIsSubmitted(false);
                            return;
                        }
                    }
                    await Promise.resolve(onSubmit?.(formData));
                    setIsSubmitted(true);

                    if (resetOnSuccess) {
                        setFormData({ ...DEFAULT_FORM_DATA, ...defaultValues });
                        setErrors({});
                    }
                } catch {
                    setIsSubmitted(false);
                    setSubmitError(
                        typeof failureMessage === "string"
                            ? failureMessage
                            : "Failed to send message. Please try again.",
                    );
                } finally {
                    setIsSubmitting(false);
                }
            },
            [
                defaultValues,
                failureMessage,
                formData,
                onSubmit,
                onSubmitEvent,
                resetOnSuccess,
                validate,
            ],
        );

        return wrapWithPanelFrame(
            panel,
            <form
                ref={ref}
                className={cn("mx-auto flex w-full max-w-md flex-col gap-4", className)}
                onSubmit={handleSubmit}
                aria-busy={isSubmitting || undefined}
                noValidate
                {...props}
            >
                <FormField>
                    <FormLabel htmlFor={nameId}>Name</FormLabel>
                    <FormInput
                        id={nameId}
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        required
                        disabled={isDisabled}
                        value={formData.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        hasError={Boolean(errors.name)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={getDescribedByIds(
                            undefined,
                            errors.name ? `${nameId}-error` : undefined,
                        )}
                    />
                    {errors.name ? (
                        <FormError id={`${nameId}-error`}>{errors.name}</FormError>
                    ) : null}
                </FormField>

                <FormField>
                    <FormLabel htmlFor={emailId}>Email</FormLabel>
                    <FormInput
                        id={emailId}
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        required
                        disabled={isDisabled}
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        hasError={Boolean(errors.email)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={getDescribedByIds(
                            undefined,
                            errors.email ? `${emailId}-error` : undefined,
                        )}
                    />
                    {errors.email ? (
                        <FormError id={`${emailId}-error`}>{errors.email}</FormError>
                    ) : null}
                </FormField>

                <FormField>
                    <FormLabel htmlFor={subjectId}>Subject</FormLabel>
                    <FormInput
                        id={subjectId}
                        name="subject"
                        type="text"
                        placeholder="How can we help?"
                        disabled={isDisabled}
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        hasError={Boolean(errors.subject)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={getDescribedByIds(
                            subjectHintId,
                            errors.subject ? `${subjectId}-error` : undefined,
                        )}
                    />
                    <FormHint id={subjectHintId}>Optional, up to 120 characters.</FormHint>
                    {errors.subject ? (
                        <FormError id={`${subjectId}-error`}>{errors.subject}</FormError>
                    ) : null}
                </FormField>

                <FormField>
                    <FormLabel htmlFor={messageId}>Message</FormLabel>
                    <FormTextarea
                        id={messageId}
                        name="message"
                        placeholder="Tell us more about your request"
                        required
                        disabled={isDisabled}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        hasError={Boolean(errors.message)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={getDescribedByIds(
                            messageHintId,
                            errors.message ? `${messageId}-error` : undefined,
                        )}
                    />
                    <FormHint id={messageHintId}>Between 10 and 2000 characters.</FormHint>
                    {errors.message ? (
                        <FormError id={`${messageId}-error`}>{errors.message}</FormError>
                    ) : null}
                </FormField>

                <FormField>
                    <FormCheckbox
                        id={consentId}
                        name="consent"
                        required
                        disabled={isDisabled}
                        checked={formData.consent}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={getDescribedByIds(
                            undefined,
                            errors.consent ? `${consentId}-error` : undefined,
                        )}
                        label="I agree to be contacted regarding my inquiry."
                    />
                    {errors.consent ? (
                        <FormError id={`${consentId}-error`}>{errors.consent}</FormError>
                    ) : null}
                </FormField>

                {submitError ? (
                    <div
                        className="rounded-md border border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] p-3 text-sm text-[var(--ui-color-danger-text)]"
                        role="alert"
                    >
                        <p>{submitError}</p>
                        <Button type="submit" priority="tertiary" size="sm" className="mt-2">
                            Retry
                        </Button>
                    </div>
                ) : null}

                {isSubmitted ? <FormSuccessMessage>{successMessage}</FormSuccessMessage> : null}

                <FormActions>
                    <SubmitButton
                        loading={isSubmitting}
                        loadingLabel={submittingLabel}
                        disabled={Boolean(disabled)}
                    >
                        {submitLabel}
                    </SubmitButton>
                </FormActions>
            </form>,
        );
    },
);

ContactForm.displayName = "ContactForm";

export { ContactForm };
