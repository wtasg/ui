import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    FormActions,
    FormCheckbox,
    FormDivider,
    FormError,
    FormField,
    FormHint,
    FormInput,
    FormLabel,
    FormSelect,
    FormSpinner,
    FormSuccessMessage,
    FormTextarea,
    SubmitButton,
} from "@repo/ui";

const meta = {
    title: "Forms/Form controls",
    component: FormField,
    subcomponents: {
        FormActions,
        FormCheckbox,
        FormDivider,
        FormError,
        FormHint,
        FormInput,
        FormLabel,
        FormSelect,
        FormSpinner,
        FormSuccessMessage,
        FormTextarea,
        SubmitButton,
    },
    parameters: {
        status: componentMeta.status.FormField,
        layout: "centered",
    },
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const CompleteField: Story = {
    render: () => (
        <div className="w-96">
            <FormField>
                <FormLabel htmlFor="story-email">Email address</FormLabel>
                <FormInput id="story-email" type="email" placeholder="you@example.com" />
                <FormHint>We only use this for account notifications.</FormHint>
            </FormField>
        </div>
    ),
};

export const ValidationStates: Story = {
    render: () => (
        <div className="w-96 space-y-5">
            <FormField>
                <FormLabel htmlFor="story-error">Work email</FormLabel>
                <FormInput
                    id="story-error"
                    hasError
                    defaultValue="not-an-email"
                    aria-invalid="true"
                />
                <FormError>Please enter a valid email address.</FormError>
            </FormField>
            <FormField>
                <FormLabel htmlFor="story-textarea">Message</FormLabel>
                <FormTextarea
                    id="story-textarea"
                    hasError
                    defaultValue="Too short"
                    aria-invalid="true"
                />
                <FormError>Message must be at least 10 characters.</FormError>
            </FormField>
            <FormField>
                <FormLabel htmlFor="story-select">Role</FormLabel>
                <FormSelect id="story-select" hasError defaultValue="member">
                    <option value="admin">Admin</option>
                    <option value="member">Member</option>
                </FormSelect>
                <FormError>Select an available role.</FormError>
            </FormField>
        </div>
    ),
};

export const Checkboxes: Story = {
    render: () => (
        <div className="w-96 space-y-4">
            <FormCheckbox id="story-newsletter" name="newsletter" label="Send me product updates" />
            <FormCheckbox id="story-terms" name="terms" hasError defaultChecked>
                I agree to the terms and privacy policy
            </FormCheckbox>
            <FormCheckbox id="story-unlabelled" name="unlabelled" />
        </div>
    ),
};

export const DividersAndMessages: Story = {
    render: () => (
        <div className="w-96 space-y-4">
            <FormDivider>or continue with email</FormDivider>
            <FormDivider />
            <FormSuccessMessage>Your changes were saved successfully.</FormSuccessMessage>
            <div className="flex items-center gap-3 text-sm text-neutral-600">
                <FormSpinner />
                Loading form state
            </div>
        </div>
    ),
};

export const Actions: Story = {
    render: () => (
        <div className="w-96 space-y-4">
            <FormActions>
                <SubmitButton>Save changes</SubmitButton>
                <SubmitButton priority="tertiary">Cancel</SubmitButton>
            </FormActions>
            <FormActions>
                <SubmitButton loading loadingLabel="Saving...">
                    Save changes
                </SubmitButton>
            </FormActions>
        </div>
    ),
};
