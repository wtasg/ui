import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    avatarVariants,
    badgeVariants,
    beverageHeroFeatureVariants,
    buttonVariants,
    cardGridSectionVariants,
    cardVariants,
    containerVariants,
    ctaSectionVariants,
    dividerVariants,
    featureChipVariants,
    featureSectionHeaderVariants,
    featureSectionVariants,
    gridVariants,
    headingVariants,
    heroVariants,
    horizontalScrollerTrackVariants,
    inputVariants,
    navigationMenuTriggerStyle,
    sectionVariants,
    stackVariants,
    textVariants,
    textareaVariants,
    toastVariants,
} from "@repo/ui";

const helpers = [
    { name: "avatarVariants", classes: avatarVariants() },
    { name: "badgeVariants", classes: badgeVariants() },
    { name: "beverageHeroFeatureVariants", classes: beverageHeroFeatureVariants() },
    {
        name: "buttonVariants",
        classes: buttonVariants({ shape: "rectangle", priority: "primary" }),
    },
    { name: "cardGridSectionVariants", classes: cardGridSectionVariants() },
    { name: "cardVariants", classes: cardVariants() },
    { name: "containerVariants", classes: containerVariants() },
    { name: "ctaSectionVariants", classes: ctaSectionVariants() },
    { name: "dividerVariants", classes: dividerVariants() },
    { name: "featureChipVariants", classes: featureChipVariants() },
    { name: "featureSectionHeaderVariants", classes: featureSectionHeaderVariants() },
    { name: "featureSectionVariants", classes: featureSectionVariants() },
    { name: "gridVariants", classes: gridVariants() },
    { name: "headingVariants", classes: headingVariants() },
    { name: "heroVariants", classes: heroVariants() },
    { name: "horizontalScrollerTrackVariants", classes: horizontalScrollerTrackVariants() },
    { name: "inputVariants", classes: inputVariants() },
    { name: "navigationMenuTriggerStyle", classes: navigationMenuTriggerStyle() },
    { name: "sectionVariants", classes: sectionVariants() },
    { name: "stackVariants", classes: stackVariants() },
    { name: "textVariants", classes: textVariants() },
    { name: "textareaVariants", classes: textareaVariants() },
    { name: "toastVariants", classes: toastVariants() },
];

function StylingHelpersDemo() {
    return (
        <div className="max-h-[28rem] w-[34rem] space-y-3 overflow-auto rounded-lg border border-neutral-200 p-4 text-sm">
            <p className="text-neutral-600">
                Styling helpers return Tailwind class strings so custom markup can share component
                styling without reimplementing variants.
            </p>
            <dl className="space-y-2">
                {helpers.map((helper) => (
                    <div key={helper.name} className="space-y-1">
                        <dt className="font-mono text-xs font-semibold text-neutral-800">
                            {helper.name}
                        </dt>
                        <dd className="break-words font-mono text-xs text-neutral-500">
                            {helper.classes || "(no base classes)"}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

const meta = {
    title: "Utilities/Styling helpers",
    component: StylingHelpersDemo,
    parameters: {
        status: componentMeta.status.StylingHelpers,
        layout: "centered",
    },
} satisfies Meta<typeof StylingHelpersDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
