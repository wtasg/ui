import type { Meta, StoryObj } from "@storybook/react-vite";
import { ContactForm } from "@repo/ui";

const meta = {
    title: "Forms/Contact form",
    component: ContactForm,
    parameters: {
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
        const button = canvasElement.querySelector('button[type="submit"]');
        button?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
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
