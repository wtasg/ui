import { expect, test } from "./fixtures";

const VALID_FORM = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    subject: "Partnership inquiry",
    message: "I would like to learn more about integrating the component library.",
    consent: true,
};

test.describe("Contact form", () => {
    test("reports validation errors for required fields", async ({ contactForm }) => {
        await contactForm.submitForm();

        await contactForm.expectFieldError("Name", "Name is required.");
        await contactForm.expectFieldError("Email", "Email is required.");
        await contactForm.expectFieldError("Message", "Message is required.");
        await contactForm.expectConsentError("Consent is required before submitting.");
    });

    test("validates an email address when the field loses focus", async ({ contactForm }) => {
        await contactForm.fill({ email: "not-an-email" });
        await contactForm.email.blur();

        await contactForm.expectFieldError("Email", "Please enter a valid email address.");
    });

    test("submits valid data and resets the form", async ({ contactForm }) => {
        await contactForm.fill(VALID_FORM);
        await contactForm.submitForm();

        await contactForm.expectSuccess("Your message has been sent successfully.");
        await expect(contactForm.name).toHaveValue("");
        await expect(contactForm.email).toHaveValue("");
        await expect(contactForm.consent).not.toBeChecked();
    });
});

test.describe("Contact form / Prefilled", () => {
    test.use({ contactFormStory: "Prefilled" });

    test("renders provided default values", async ({ contactForm }) => {
        await contactForm.expectFieldValid("Name", "Ada Lovelace");
        await contactForm.expectFieldValid("Email", "ada@example.com");
        await contactForm.expectFieldValid("Message", VALID_FORM.message);
        await expect(contactForm.consent).toBeChecked();
    });
});

test.describe("Contact form / Submit failure", () => {
    test.use({ contactFormStory: "SubmitFailure" });

    test("shows the failure message and retry action", async ({ contactForm }) => {
        await contactForm.fill(VALID_FORM);
        await contactForm.submitForm();

        await contactForm.expectFailure("We could not send your message. Please try again.");
        await contactForm.expectAction("Retry");
    });
});

test.describe("Contact form / Disabled", () => {
    test.use({ contactFormStory: "Disabled" });

    test("disables form fields and submission", async ({ contactForm }) => {
        await contactForm.expectDisabled();
    });
});

test.describe("Contact form / Custom messages", () => {
    test.use({ contactFormStory: "CustomMessages" });

    test("uses custom submit and success labels", async ({ contactForm }) => {
        await expect(contactForm.submit).toHaveText("Request a demo");

        await contactForm.fill(VALID_FORM);
        await contactForm.submitForm();

        await contactForm.expectSuccess("Thanks! Our team will reach out shortly.");
    });
});
