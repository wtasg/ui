import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
    ContactForm,
    createContactFormZodSchema,
    createZodResolver,
    useFormAdapter,
    validateContactFormWithZod,
    type ContactFormData,
    type SchemaLike,
} from "@repo/ui";

const validData: ContactFormData = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    subject: "Hello",
    message: "This message is long enough to pass validation.",
    consent: true,
};

let contactFormZodSchema: SchemaLike<ContactFormData>;

beforeAll(async () => {
    contactFormZodSchema = await createContactFormZodSchema();
});

describe("form integrations", () => {
    it("validates contact data with the shared Zod schema", async () => {
        expect(await validateContactFormWithZod(validData)).toEqual({});
        const errors = await validateContactFormWithZod({
            name: "",
            email: "bad",
            subject: "s".repeat(121),
            message: "short",
            consent: false,
        });
        expect(errors).toMatchObject({
            name: "Name is required.",
            email: "Please enter a valid email address.",
            subject: "Subject must be 120 characters or fewer.",
            message: "Message must be at least 10 characters.",
            consent: "Consent is required before submitting.",
        });
        expect(contactFormZodSchema.safeParse(validData).success).toBe(true);
    });

    it("creates a Zod resolver that returns values or field errors", async () => {
        const resolver = createZodResolver(contactFormZodSchema);
        const success = await resolver(validData, undefined, {} as never);
        expect(success.errors).toEqual({});
        expect(success.values).toMatchObject({ email: "ada@example.com" });

        const failure = await resolver(
            { ...validData, name: "", email: "bad" },
            undefined,
            {} as never,
        );
        expect(failure.errors).toMatchObject({
            name: { message: "Name is required." },
            email: { message: "Please enter a valid email address." },
        });
    });

    it("provides a hook adapter for React Hook Form with schema or custom resolver", async () => {
        function Harness() {
            const schemaForm = useFormAdapter<ContactFormData>({
                schema: contactFormZodSchema,
                defaultValues: validData,
            });
            const resolverForm = useFormAdapter<ContactFormData>({
                resolver: createZodResolver(contactFormZodSchema),
                defaultValues: validData,
            });
            const plainForm = useFormAdapter<ContactFormData>({ defaultValues: validData });

            return (
                <>
                    <span data-testid="schema-errors">
                        {Object.keys(schemaForm.formState.errors).length}
                    </span>
                    <span data-testid="resolver-errors">
                        {Object.keys(resolverForm.formState.errors).length}
                    </span>
                    <span data-testid="plain-errors">
                        {Object.keys(plainForm.formState.errors).length}
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            void schemaForm.trigger();
                            void resolverForm.trigger();
                        }}
                    >
                        validate
                    </button>
                </>
            );
        }

        render(<Harness />);
        expect(screen.getByTestId("schema-errors").textContent).toBe("0");
        expect(screen.getByTestId("plain-errors").textContent).toBe("0");
        fireEvent.click(screen.getByText("validate"));
        await waitFor(() => expect(screen.getByTestId("resolver-errors")).toBeTruthy());
    });

    it("supports custom idPrefix and async validation in ContactForm", async () => {
        const onSubmit = vi.fn().mockResolvedValue(undefined);
        const validate = vi
            .fn()
            .mockResolvedValueOnce({ email: "That email is already in use." })
            .mockResolvedValueOnce(undefined);

        render(<ContactForm idPrefix="inquiry" onSubmit={onSubmit} validate={validate} />);

        expect(screen.getByLabelText("Name").getAttribute("id")).toBe("inquiry-name");
        expect(screen.getByLabelText("Subject").getAttribute("aria-describedby")).toBe(
            "inquiry-subject-hint",
        );

        fireEvent.change(screen.getByLabelText("Name"), { target: { value: validData.name } });
        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: validData.email },
        });
        fireEvent.change(screen.getByLabelText("Message"), {
            target: { value: validData.message },
        });
        fireEvent.click(screen.getByLabelText("I agree to be contacted regarding my inquiry."));
        fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

        expect(await screen.findByText("That email is already in use.")).toBeTruthy();
        expect(onSubmit).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
        expect(await screen.findByText("Your message has been sent successfully.")).toBeTruthy();
    });

    it("treats a rejected async validator as a submission failure", async () => {
        const validate = vi.fn().mockRejectedValue(new Error("validator failed"));
        const onSubmit = vi.fn();
        render(<ContactForm onSubmit={onSubmit} validate={validate} />);

        fireEvent.change(screen.getByLabelText("Name"), { target: { value: validData.name } });
        fireEvent.change(screen.getByLabelText("Email"), {
            target: { value: validData.email },
        });
        fireEvent.change(screen.getByLabelText("Message"), {
            target: { value: validData.message },
        });
        fireEvent.click(screen.getByLabelText("I agree to be contacted regarding my inquiry."));
        fireEvent.click(screen.getByRole("button", { name: "Send Message" }));

        expect(await screen.findByText("Failed to send message. Please try again.")).toBeTruthy();
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("resolves validators that return no errors", async () => {
        const validate = vi.fn().mockResolvedValue(undefined);
        const onSubmit = vi.fn().mockResolvedValue(undefined);
        render(<ContactForm onSubmit={onSubmit} validate={validate} />);

        await act(async () => {
            fireEvent.change(screen.getByLabelText("Name"), { target: { value: validData.name } });
            fireEvent.change(screen.getByLabelText("Email"), {
                target: { value: validData.email },
            });
            fireEvent.change(screen.getByLabelText("Message"), {
                target: { value: validData.message },
            });
            fireEvent.click(screen.getByLabelText("I agree to be contacted regarding my inquiry."));
            fireEvent.click(screen.getByRole("button", { name: "Send Message" }));
        });

        await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    });
});
