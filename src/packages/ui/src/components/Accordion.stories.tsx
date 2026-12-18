import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@repo/ui";

const meta = {
    title: "Components/Accordion",
    component: Accordion,
    subcomponents: { AccordionItem, AccordionTrigger, AccordionContent },
    parameters: {
        status: componentMeta.status.Accordion,
        layout: "centered",
    },
    args: {
        type: "single",
    },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="shipping">
                <AccordionTrigger>How long does shipping take?</AccordionTrigger>
                <AccordionContent>
                    Standard orders arrive within two to four business days.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="returns">
                <AccordionTrigger>What is your return policy?</AccordionTrigger>
                <AccordionContent>
                    Returns are accepted within 30 days of delivery in original condition.
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="support">
                <AccordionTrigger>How do I contact support?</AccordionTrigger>
                <AccordionContent>
                    Reach the support team through the contact form or by email.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};

export const Interactive: Story = {
    render: () => (
        <Accordion type="single" collapsible className="w-96">
            <AccordionItem value="shipping">
                <AccordionTrigger>How long does shipping take?</AccordionTrigger>
                <AccordionContent>
                    Standard orders arrive within two to four business days.
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const trigger = canvas.getByRole("button", { name: "How long does shipping take?" });

        await userEvent.click(trigger);
        await expect(
            canvas.getByText("Standard orders arrive within two to four business days."),
        ).toBeVisible();

        await userEvent.click(trigger);
        await expect(trigger).toHaveAttribute("aria-expanded", "false");
    },
};

export const Multiple: Story = {
    args: {
        type: "multiple",
    },
    render: () => (
        <Accordion type="multiple" defaultValue={["first", "third"]} className="w-96">
            <AccordionItem value="first">
                <AccordionTrigger>First section</AccordionTrigger>
                <AccordionContent>This section starts expanded.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="second">
                <AccordionTrigger>Second section</AccordionTrigger>
                <AccordionContent>This section starts collapsed.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="third">
                <AccordionTrigger>Third section</AccordionTrigger>
                <AccordionContent>This section also starts expanded.</AccordionContent>
            </AccordionItem>
        </Accordion>
    ),
};
