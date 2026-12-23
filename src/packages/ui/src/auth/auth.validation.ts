import { z } from "zod";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Lightweight email validator with zero runtime Zod dependency.
 */
export function isValidAuthEmail(email: string): boolean {
    return EMAIL_PATTERN.test(email.trim());
}

/**
 * Lazily construct a Zod schema for sign-in forms.
 * Keeps `zod` out of module evaluation until explicitly called.
 */
export function createSignInZodSchema() {
    return z.object({
        email: z.string().trim().email("Please enter a valid email address."),
        password: z.string().min(1, "Please enter your password."),
    });
}

/**
 * Lazily construct a Zod schema for sign-up forms.
 */
export function createSignUpZodSchema(minPasswordLength = 8) {
    return z.object({
        name: z.string().trim().min(1, "Please enter your full name."),
        email: z.string().trim().email("Please enter a valid email address."),
        password: z
            .string()
            .min(minPasswordLength, `Password must be at least ${minPasswordLength} characters.`),
    });
}
