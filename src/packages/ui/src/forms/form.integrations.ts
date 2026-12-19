"use client";

import * as React from "react";
import {
    useForm,
    type FieldErrors,
    type FieldValues,
    type Resolver,
    type UseFormProps,
    type UseFormReturn,
} from "react-hook-form";
import type { ContactFormData, ContactFormErrors } from "./form.types";

export interface SchemaIssueLike {
    path: ReadonlyArray<PropertyKey>;
    message: string;
}

/**
 * Minimal structural contract shared by Zod schemas and compatible validators.
 * Keeping this structural avoids pulling Zod's runtime or types into consumers
 * that do not use the form integration helpers.
 */
export interface SchemaLike<T> {
    safeParse(
        data: unknown,
    ):
        | { success: true; data: T }
        | { success: false; error: { issues: ReadonlyArray<SchemaIssueLike> } };
}

/**
 * Lazily creates the shared contact form Zod schema. Zod is loaded on demand
 * so importing the package root never initializes a schema or pulls Zod into
 * consumer bundles that only use components.
 */
export async function createContactFormZodSchema(): Promise<SchemaLike<ContactFormData>> {
    const { z } = await import("zod");
    return z.object({
        name: z
            .string()
            .trim()
            .min(1, "Name is required.")
            .min(2, "Name must be at least 2 characters."),
        email: z
            .string()
            .trim()
            .min(1, "Email is required.")
            .email("Please enter a valid email address."),
        subject: z.string().trim().max(120, "Subject must be 120 characters or fewer."),
        message: z
            .string()
            .trim()
            .min(1, "Message is required.")
            .min(10, "Message must be at least 10 characters.")
            .max(2000, "Message must be 2000 characters or fewer."),
        consent: z
            .boolean()
            .refine((value) => value, { message: "Consent is required before submitting." }),
    });
}

let contactFormZodSchemaPromise: Promise<SchemaLike<ContactFormData>> | undefined;

function loadContactFormZodSchema(): Promise<SchemaLike<ContactFormData>> {
    contactFormZodSchemaPromise ??= createContactFormZodSchema();
    return contactFormZodSchemaPromise;
}

function issuesToFieldErrors(issues: ReadonlyArray<SchemaIssueLike>): Record<string, string> {
    const errors: Record<string, string> = {};
    for (const issue of issues) {
        const field = issue.path.map(String).join(".") || "root";
        if (!(field in errors)) {
            errors[field] = issue.message;
        }
    }
    return errors;
}

/**
 * Validate contact form data asynchronously with the shared Zod schema.
 */
export async function validateContactFormWithZod(
    data: ContactFormData,
): Promise<ContactFormErrors> {
    const schema = await loadContactFormZodSchema();
    const result = schema.safeParse(data);
    if (result.success) {
        return {};
    }
    return issuesToFieldErrors(result.error.issues) as ContactFormErrors;
}

/**
 * Creates a React Hook Form resolver backed by any Zod-compatible schema.
 */
export function createZodResolver<TFieldValues extends FieldValues>(
    schema: SchemaLike<TFieldValues>,
): Resolver<TFieldValues> {
    return async (values) => {
        const result = schema.safeParse(values);
        if (result.success) {
            return { values: result.data, errors: {} };
        }
        const fieldErrors = issuesToFieldErrors(result.error.issues);
        const errors: Record<string, { type: string; message: string }> = {};
        for (const [name, message] of Object.entries(fieldErrors)) {
            errors[name] = { type: "validation", message };
        }
        return {
            values: {},
            errors: errors as FieldErrors<TFieldValues>,
        };
    };
}

export type UseFormAdapterOptions<TFieldValues extends FieldValues> = Omit<
    UseFormProps<TFieldValues>,
    "resolver"
> & {
    /** Optional Zod-compatible schema used to build the form resolver. */
    schema?: SchemaLike<TFieldValues>;
    /** Optional custom resolver that takes precedence over `schema`. */
    resolver?: Resolver<TFieldValues>;
};

/**
 * React Hook Form adapter that wires an optional Zod-compatible schema into
 * `useForm`.
 */
export function useFormAdapter<TFieldValues extends FieldValues>(
    options: UseFormAdapterOptions<TFieldValues> = {},
): UseFormReturn<TFieldValues> {
    const { schema, resolver: providedResolver, ...formProps } = options;
    const resolver = React.useMemo(() => {
        if (providedResolver) {
            return providedResolver;
        }
        if (schema) {
            return createZodResolver(schema);
        }
        return undefined;
    }, [providedResolver, schema]);

    return useForm<TFieldValues>({ ...formProps, resolver });
}
