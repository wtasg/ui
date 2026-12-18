import type { ContactFormData, ContactFormErrors, ContactFormFieldName } from "./form.types";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): boolean {
    return EMAIL_PATTERN.test(email);
}

export function validateRequired(value: string): boolean {
    return value.trim().length > 0;
}

export function validateMinLength(value: string, min: number): boolean {
    return value.trim().length >= min;
}

function validateName(name: string): string | undefined {
    if (!name) {
        return "Name is required.";
    }

    if (name.length < 2) {
        return "Name must be at least 2 characters.";
    }

    return undefined;
}

function validateEmailField(email: string): string | undefined {
    if (!email) {
        return "Email is required.";
    }

    if (!EMAIL_PATTERN.test(email)) {
        return "Please enter a valid email address.";
    }

    return undefined;
}

function validateSubject(subject: string): string | undefined {
    if (subject.length > 120) {
        return "Subject must be 120 characters or fewer.";
    }

    return undefined;
}

function validateMessage(message: string): string | undefined {
    if (!message) {
        return "Message is required.";
    }

    if (message.length < 10) {
        return "Message must be at least 10 characters.";
    }

    if (message.length > 2000) {
        return "Message must be 2000 characters or fewer.";
    }

    return undefined;
}

function validateConsent(consent: boolean): string | undefined {
    if (!consent) {
        return "Consent is required before submitting.";
    }

    return undefined;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
    return {
        name: validateName(data.name.trim()),
        email: validateEmailField(data.email.trim()),
        subject: validateSubject(data.subject.trim()),
        message: validateMessage(data.message.trim()),
        consent: validateConsent(data.consent),
    };
}

export function validateContactFormField(
    data: ContactFormData,
    field: ContactFormFieldName,
): string | undefined {
    switch (field) {
        case "name":
            return validateName(data.name.trim());
        case "email":
            return validateEmailField(data.email.trim());
        case "subject":
            return validateSubject(data.subject.trim());
        case "message":
            return validateMessage(data.message.trim());
        case "consent":
            return validateConsent(data.consent);
        default:
            return undefined;
    }
}

export function hasContactFormErrors(errors: ContactFormErrors): boolean {
    return Object.values(errors).some(Boolean);
}
