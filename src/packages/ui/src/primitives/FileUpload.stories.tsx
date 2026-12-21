import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Dropzone, FileUpload } from "@repo/ui";

const meta = {
    title: "Primitives/FileUpload",
    component: FileUpload,
    subcomponents: { Dropzone },
    parameters: {
        status: componentMeta.status.FileUpload,
        layout: "centered",
    },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: "Upload documents",
        description: "Drag and drop files here, or click to browse.",
        hint: "PDF or PNG up to 5 MB",
        accept: ".pdf,.png",
        multiple: true,
        maxFiles: 3,
        maxSize: 5 * 1024 * 1024,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const input = canvas.getByLabelText(/Upload documents/);
        const file = new File(["hello"], "contract.pdf", { type: "application/pdf" });
        await userEvent.upload(input, file);
        await expect(canvas.getByText("contract.pdf")).toBeVisible();
        await expect(canvas.getByText("5 B")).toBeVisible();
    },
};

export const SingleDisabled: Story = {
    args: {
        label: "Company logo",
        disabled: true,
        defaultFiles: [new File(["logo"], "logo.png", { type: "image/png" })],
    },
};
