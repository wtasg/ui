import type { SchemaLike } from "../forms/form.integrations";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface SignInSchemaInput {
    email: string;
    password: string;
}

export interface SignUpSchemaInput {
    name: string;
    email: string;
    password: string;
}

/**
 * Lightweight email validator with zero runtime Zod dependency.
 */
export function isValidAuthEmail(email: string): boolean {
    return EMAIL_PATTERN.test(email.trim());
}

/**
 * Lazily construct a Zod schema for sign-in forms.
 * Uses dynamic `import("zod")` so importing the package root or `@wtasnorg/ui/auth`
 * never pulls Zod into consumer bundles unless explicitly invoked.
 */
export async function createSignInZodSchema(): Promise<SchemaLike<SignInSchemaInput>> {
    const { z } = await import("zod");
    return z.object({
        email: z.string().trim().email("Please enter a valid email address."),
        password: z.string().min(1, "Please enter your password."),
    });
}

/**
 * Lazily construct a Zod schema for sign-up forms.
 * Uses dynamic `import("zod")` so `zod` stays a strictly optional peer dependency.
 */
export async function createSignUpZodSchema(
    minPasswordLength = 8,
): Promise<SchemaLike<SignUpSchemaInput>> {
    const { z } = await import("zod");
    return z.object({
        name: z.string().trim().min(1, "Please enter your full name."),
        email: z.string().trim().email("Please enter a valid email address."),
        password: z
            .string()
            .min(minPasswordLength, `Password must be at least ${minPasswordLength} characters.`),
    });
}
