import { expect } from "@playwright/test";
import { StoryPage } from "./StoryPage";

export type ContactFormStory =
    "Default" | "Prefilled" | "Submitting" | "SubmitFailure" | "Disabled" | "CustomMessages";

export interface ContactFormValues {
    name?: string;
    email?: string;
    subject?: string;
    message?: string;
    consent?: boolean;
}

export class ContactFormPage extends StoryPage<ContactFormStory> {
    readonly stories: Record<ContactFormStory, string> = {
        Default: "forms-contact-form--default",
        Prefilled: "forms-contact-form--prefilled",
        Submitting: "forms-contact-form--submitting",
        SubmitFailure: "forms-contact-form--submit-failure",
        Disabled: "forms-contact-form--disabled",
        CustomMessages: "forms-contact-form--custom-messages",
    };

    readonly defaultStory: ContactFormStory = "Default";

    field(label: string) {
        return this.page.getByLabel(label, { exact: true });
    }

    get name() {
        return this.field("Name");
    }

    get email() {
        return this.field("Email");
    }

    get subject() {
        return this.field("Subject");
    }

    get message() {
        return this.field("Message");
    }

    get consent() {
        return this.page.getByRole("checkbox", {
            name: "I agree to be contacted regarding my inquiry.",
        });
    }

    get submit() {
        // The failure alert also renders a type="submit" Retry control before the
        // form actions, so target the last submit button in the form.
        return this.page.locator('form button[type="submit"]').last();
    }

    async fill(values: ContactFormValues): Promise<void> {
        if (values.name !== undefined) await this.name.fill(values.name);
        if (values.email !== undefined) await this.email.fill(values.email);
        if (values.subject !== undefined) await this.subject.fill(values.subject);
        if (values.message !== undefined) await this.message.fill(values.message);
        if (values.consent !== undefined) await this.consent.setChecked(values.consent);
    }

    async submitForm(): Promise<void> {
        await this.submit.click();
    }

    async expectFieldError(fieldLabel: string, message: string): Promise<void> {
        await expect(this.field(fieldLabel)).toHaveAttribute("aria-invalid", "true");
        await expect(this.page.getByText(message, { exact: true })).toBeVisible();
    }

    async expectConsentError(message: string): Promise<void> {
        await expect(this.consent).toHaveAttribute("aria-invalid", "true");
        await expect(this.page.getByText(message, { exact: true })).toBeVisible();
    }

    async expectAction(name: string): Promise<void> {
        await expect(this.page.getByRole("button", { name, exact: true })).toBeVisible();
    }

    async expectFieldValid(fieldLabel: string, value: string): Promise<void> {
        const field = this.field(fieldLabel);
        await expect(field).toHaveValue(value);
        await expect(field).not.toHaveAttribute("aria-invalid", "true");
    }

    async expectSuccess(message: string): Promise<void> {
        await expect(this.page.getByText(message, { exact: true })).toBeVisible();
    }

    async expectFailure(message: string): Promise<void> {
        await expect(this.page.getByRole("alert")).toContainText(message);
    }

    async expectDisabled(): Promise<void> {
        await expect(this.name).toBeDisabled();
        await expect(this.email).toBeDisabled();
        await expect(this.consent).toBeDisabled();
        await expect(this.submit).toBeDisabled();
    }
}
