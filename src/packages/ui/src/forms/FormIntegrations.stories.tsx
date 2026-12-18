import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    contactFormZodSchema,
    createZodResolver,
    useFormAdapter,
    validateContactFormWithZod,
    type ContactFormData,
} from "@repo/ui";

function FormIntegrationsDemo() {
    const form = useFormAdapter<ContactFormData>({
        schema: contactFormZodSchema,
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
            consent: false,
        },
    });
    const resolverForm = useFormAdapter<ContactFormData>({
        resolver: createZodResolver(contactFormZodSchema),
    });
    const [validationSummary, setValidationSummary] = useState<string>("");

    const runAsyncValidation = async () => {
        const errors = await validateContactFormWithZod({
            name: "",
            email: "not-an-email",
            subject: "",
            message: "short",
            consent: false,
        });
        setValidationSummary(Object.values(errors).filter(Boolean).join(" "));
    };

    return (
        <div className="grid w-96 gap-4">
            <div className="text-sm text-neutral-600 dark:text-neutral-300">
                Errors: {Object.keys(form.formState.errors).length}
            </div>
            <div className="text-sm text-neutral-600 dark:text-neutral-300">
                Resolver fields: {Object.keys(resolverForm.formState.errors).length}
            </div>
            <button
                type="button"
                onClick={runAsyncValidation}
                className="rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700"
            >
                Run async Zod validation
            </button>
            {validationSummary ? <p className="text-sm text-red-600">{validationSummary}</p> : null}
        </div>
    );
}

const meta = {
    title: "Forms/Integrations",
    component: FormIntegrationsDemo,
    parameters: {
        status: componentMeta.status["form.integrations"],
        layout: "centered",
    },
} satisfies Meta<typeof FormIntegrationsDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const AsyncValidation: Story = {
    render: () => (
        <div className="w-96 text-sm">
            <p>
                ContactForm accepts an async <code>validate</code> prop for server or schema
                validation in addition to its built-in validation rules.
            </p>
        </div>
    ),
};
