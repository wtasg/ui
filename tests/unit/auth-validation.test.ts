// @vitest-environment node
import { describe, expect, it } from "vitest";
import {
    createSignInZodSchema,
    createSignUpZodSchema,
    isValidAuthEmail,
} from "../../src/packages/ui/src/auth/auth.validation";

describe("auth.validation", () => {
    it("validates email addresses without invoking Zod", () => {
        expect(isValidAuthEmail("ada@example.com")).toBe(true);
        expect(isValidAuthEmail("not-an-email")).toBe(false);
    });

    it("lazily loads Zod schemas for sign-in and sign-up", async () => {
        const signIn = await createSignInZodSchema();
        expect(signIn.safeParse({ email: "ada@example.com", password: "secret" }).success).toBe(
            true,
        );
        expect(signIn.safeParse({ email: "bad", password: "" }).success).toBe(false);

        const signUp = await createSignUpZodSchema(6);
        expect(
            signUp.safeParse({ name: "Ada", email: "ada@example.com", password: "secret" }).success,
        ).toBe(true);
        expect(
            signUp.safeParse({ name: "", email: "ada@example.com", password: "123" }).success,
        ).toBe(false);
    });
});
