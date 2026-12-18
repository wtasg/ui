import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    Alert,
    AlertDescription,
    alertVariants,
    AlertTitle,
    Checkbox,
    Label,
    Progress,
    RadioGroup,
    RadioGroupItem,
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    Skeleton,
    skeletonVariants,
    Slider,
    Spinner,
    spinnerVariants,
    Switch,
} from "@repo/ui";

const meta = {
    title: "Primitives/Inputs and feedback",
    component: Checkbox,
    parameters: {
        status: componentMeta.status.Checkbox,
        layout: "centered",
    },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FormControls: Story = {
    render: () => (
        <div
            data-variants={[
                alertVariants().length,
                skeletonVariants().length,
                spinnerVariants().length,
            ].join(":")}
        >
            <div className="grid w-96 gap-5">
                <div className="grid gap-2">
                    <Label htmlFor="story-name" required>
                        Full name
                    </Label>
                    <input
                        id="story-name"
                        className="h-10 rounded-md border border-neutral-300 bg-white px-3 text-sm dark:border-neutral-700 dark:bg-neutral-900"
                        placeholder="Ada Lovelace"
                    />
                </div>
                <Checkbox
                    label="Email notifications"
                    description="Receive updates about your account."
                    defaultChecked
                />
                <Switch label="Public profile" description="Visible to other workspace members." />
                <RadioGroup defaultValue="design">
                    <RadioGroupItem
                        value="design"
                        label="Design"
                        description="Visual interfaces."
                    />
                    <RadioGroupItem value="engineering" label="Engineering" />
                </RadioGroup>
            </div>
        </div>
    ),
};

export const SelectAndSlider: Story = {
    render: () => (
        <div className="grid w-96 gap-5">
            <Select defaultValue="design">
                <SelectTrigger aria-label="Team">
                    <SelectValue placeholder="Select a team" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Teams</SelectLabel>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                    <SelectItem value="support">Support</SelectItem>
                </SelectContent>
            </Select>
            <Slider defaultValue={[40]} showValue formatValue={(value) => `${value}%`} />
            <Slider defaultValue={[20, 80]} showValue />
        </div>
    ),
};

export const Feedback: Story = {
    render: () => (
        <div className="grid w-96 gap-4">
            <Progress value={62} aria-label="Upload progress" />
            <div className="flex items-center gap-3">
                <Spinner label="Loading results" />
                <span className="text-sm text-neutral-600 dark:text-neutral-300">
                    Loading results...
                </span>
            </div>
            <div className="grid gap-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton shape="circle" className="h-10 w-10" />
            </div>
            <Alert variant="info">
                <AlertTitle>Heads up</AlertTitle>
                <AlertDescription>
                    A new version of the component library is available.
                </AlertDescription>
            </Alert>
            <Alert variant="success">
                <AlertTitle>Saved</AlertTitle>
                <AlertDescription>Your changes have been published.</AlertDescription>
            </Alert>
        </div>
    ),
};
