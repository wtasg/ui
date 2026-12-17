import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    hasContactFormErrors,
    validateContactForm,
    validateContactFormField,
    type ContactFormData,
    type ContactFormErrors,
    type ContactFormFieldName,
} from "@repo/ui";

const invalidData: ContactFormData = {
    name: "A",
    email: "not-an-email",
    subject: "",
    message: "Too short",
    consent: false,
};

const field: ContactFormFieldName = "email";

function ValidationDemo() {
    const errors: ContactFormErrors = validateContactForm(invalidData);
    const fieldError = validateContactFormField(invalidData, field);

    return (
        <div className="w-[32rem] space-y-3 rounded-lg border border-neutral-200 p-4 text-sm">
            <p className="text-neutral-600">
                Validation helpers are framework-agnostic functions shared by ContactForm and available
                for custom forms.
            </p>
            <div>
                <p className="font-medium">validateContactForm(invalidData)</p>
                <pre className="mt-1 overflow-auto rounded-md bg-neutral-100 p-3 text-xs text-neutral-700">
                    {JSON.stringify(errors, null, 2)}
                </pre>
            </div>
            <div>
                <p className="font-medium">validateContactFormField(invalidData, "email")</p>
                <pre className="mt-1 rounded-md bg-neutral-100 p-3 text-xs text-neutral-700">
                    {fieldError}
                </pre>
            </div>
            <div>
                <p className="font-medium">hasContactFormErrors(errors)</p>
                <pre className="mt-1 rounded-md bg-neutral-100 p-3 text-xs text-neutral-700">
                    {String(hasContactFormErrors(errors))}
                </pre>
            </div>
        </div>
    );
}

const meta = {
    title: "Utilities/Form validation",
    component: ValidationDemo,
    parameters: {
        status: componentMeta.status["form.validation"],
        layout: "centered",
    },
} satisfies Meta<typeof ValidationDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
