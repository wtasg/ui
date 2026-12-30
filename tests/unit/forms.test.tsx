import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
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

describe("form primitives", () => {
    it("renders a complete form field composition", () => {
        render(
            <FormField>
                <FormLabel htmlFor="email">Email</FormLabel>
                <FormInput id="email" hasError placeholder="you@example.com" />
                <FormHint>We never share your email.</FormHint>
                <FormError>Email is required.</FormError>
            </FormField>,
        );

        expect(screen.getByText("Email")).toBeTruthy();
        expect(screen.getByPlaceholderText("you@example.com").className).toContain(
            "border-[var(--ui-color-danger)]",
        );
        expect(screen.getByText("We never share your email.")).toBeTruthy();
        expect(screen.getByText("Email is required.")).toBeTruthy();
    });

    it("renders select, checkbox, and textarea controls", () => {
        render(
            <>
                <FormSelect id="role" label="Role" defaultValue="admin">
                    <option value="admin">Admin</option>
                    <option value="member">Member</option>
                </FormSelect>
                <FormCheckbox id="consent" name="consent" label="I agree" />
                <FormTextarea hasError placeholder="Message" />
                <FormSelect aria-label="Unlabelled select" defaultValue="one">
                    <option value="one">One</option>
                </FormSelect>
            </>,
        );

        expect(screen.getByRole("combobox", { name: "Role" })).toBeTruthy();
        expect(screen.getByRole("checkbox", { name: "I agree" })).toBeTruthy();
        expect(screen.getByPlaceholderText("Message").className).toContain(
            "border-[var(--ui-color-danger)]",
        );
        expect(screen.getByRole("combobox", { name: "Unlabelled select" })).toBeTruthy();
    });

    it("renders form actions, dividers, spinners, and status messages", () => {
        render(
            <>
                <FormDivider>or</FormDivider>
                <FormActions>
                    <SubmitButton>Save</SubmitButton>
                </FormActions>
                <FormSpinner />
                <FormSuccessMessage>Saved successfully.</FormSuccessMessage>
            </>,
        );

        expect(screen.getByText("or")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Save" })).toBeTruthy();
        expect(screen.getByTestId("form-spinner")).toBeTruthy();
        expect(screen.getByRole("status").textContent).toBe("Saved successfully.");
    });

    it("disables the submit button while loading", () => {
        render(
            <SubmitButton loading loadingLabel="Saving...">
                Save
            </SubmitButton>,
        );

        const button = screen.getByRole("button", { name: "Saving..." });

        expect(button.getAttribute("disabled")).not.toBeNull();
        expect(button.getAttribute("aria-busy")).toBe("true");
    });

    it("renders a plain divider when no label is supplied", () => {
        render(<FormDivider data-testid="plain-divider" />);

        expect(screen.getByTestId("plain-divider").tagName).toBe("HR");
    });

    it("labels checkboxes from children, labels, or accessible defaults", () => {
        render(
            <>
                <FormCheckbox id="child-checkbox" name="child">
                    Child label
                </FormCheckbox>
                <FormCheckbox id="default-checkbox" name="default" hasError />
                <FormCheckbox id="custom-checkbox" name="custom" aria-label="Custom checkbox" />
            </>,
        );

        expect(screen.getByRole("checkbox", { name: "Child label" })).toBeTruthy();
        expect(screen.getByRole("checkbox", { name: "Checkbox" }).className).toContain(
            "border-[var(--ui-color-danger)]",
        );
        expect(screen.getByRole("checkbox", { name: "Custom checkbox" })).toBeTruthy();
    });

    it("supports select error states and accessible name fallbacks", () => {
        render(
            <>
                <FormSelect aria-label="Custom select" hasError defaultValue="one">
                    <option value="one">One</option>
                </FormSelect>
                <FormSelect defaultValue="one">
                    <option value="one">One</option>
                </FormSelect>
            </>,
        );

        const custom = screen.getByRole("combobox", { name: "Custom select" });
        const fallback = screen.getByRole("combobox", { name: "Select option" });

        expect(custom.className).toContain("border-[var(--ui-color-danger)]");
        expect(fallback.className).toContain("border-[var(--ui-color-neutral-300)]");
    });
});
