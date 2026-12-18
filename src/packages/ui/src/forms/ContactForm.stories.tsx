import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { ContactForm } from "@repo/ui";

const meta = {
    title: "Forms/Contact form",
    component: ContactForm,
    parameters: {
        status: componentMeta.status.ContactForm,
        layout: "centered",
    },
    args: {
        onSubmit: async () => {
            await new Promise((resolve) => setTimeout(resolve, 400));
        },
    },
} satisfies Meta<typeof ContactForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Prefilled: Story = {
    args: {
        defaultValues: {
            name: "Ada Lovelace",
            email: "ada@example.com",
            subject: "Partnership inquiry",
            message: "I would like to learn more about integrating the component library.",
            consent: true,
        },
    },
};

export const Submitting: Story = {
    args: {
        onSubmit: () => new Promise(() => undefined),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace");
        await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
        await userEvent.type(
            canvas.getByLabelText("Message"),
            "I would like to learn more about the library.",
        );
        await userEvent.click(
            canvas.getByRole("checkbox", { name: "I agree to be contacted regarding my inquiry." }),
        );
        await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));

        await expect(canvas.getByRole("button", { name: "Sending..." })).toBeDisabled();
    },
};

export const Interactive: Story = {
    args: {
        onSubmit: async () => undefined,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace");
        await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
        await userEvent.type(canvas.getByLabelText("Subject"), "Partnership inquiry");
        await userEvent.type(
            canvas.getByLabelText("Message"),
            "I would like to learn more about the library.",
        );
        await userEvent.click(
            canvas.getByRole("checkbox", { name: "I agree to be contacted regarding my inquiry." }),
        );
        await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));

        await expect(
            await screen.findByText("Your message has been sent successfully."),
        ).toBeVisible();
        await expect(canvas.getByLabelText("Name")).toHaveValue("");
    },
};

export const SubmitFailure: Story = {
    args: {
        onSubmit: async () => {
            throw new Error("Network unavailable");
        },
        failureMessage: "We could not send your message. Please try again.",
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
        defaultValues: {
            name: "Ada Lovelace",
            email: "ada@example.com",
        },
    },
};

export const CustomMessages: Story = {
    args: {
        submitLabel: "Request a demo",
        submittingLabel: "Requesting...",
        successMessage: "Thanks! Our team will reach out shortly.",
    },
};
