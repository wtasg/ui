import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    Button,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
} from "@repo/ui";

const meta = {
    title: "Components/Dialog",
    component: Dialog,
    subcomponents: {
        DialogPortal,
        DialogOverlay,
        DialogClose,
        DialogTrigger,
        DialogContent,
        DialogHeader,
        DialogFooter,
        DialogTitle,
        DialogDescription,
    },
    parameters: {
        status: componentMeta.status.Dialog,
        layout: "centered",
    },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Invite teammates</DialogTitle>
                    <DialogDescription>
                        Share this workspace with people who need access to the project.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-3 text-sm text-neutral-600">
                    <p>Invited teammates can view builds, docs, and component previews.</p>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button>Send invite</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};

export const Interactive: Story = {
    render: () => (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Invite teammates</DialogTitle>
                    <DialogDescription>
                        Share this workspace with people who need access to the project.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button>Send invite</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.click(canvas.getByRole("button", { name: "Open dialog" }));
        await waitFor(() => expect(screen.getByRole("dialog")).toBeVisible());
        await waitFor(() =>
            expect(screen.getByRole("heading", { name: "Invite teammates" })).toBeVisible(),
        );

        await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    },
};

export const Open: Story = {
    render: () => (
        <Dialog open>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Delete project</DialogTitle>
                    <DialogDescription>
                        This action cannot be undone. All project data will be permanently removed.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button priority="tertiary">Cancel</Button>
                    </DialogClose>
                    <Button priority="danger">Delete project</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    ),
};
