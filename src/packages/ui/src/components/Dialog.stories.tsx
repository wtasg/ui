import type { Meta, StoryObj } from "@storybook/react-vite";
import {
    Button,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@repo/ui";

const meta = {
    title: "Components/Dialog",
    component: Dialog,
    parameters: {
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
