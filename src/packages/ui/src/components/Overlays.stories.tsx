import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    AspectRatio,
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
    HoverCard,
    HoverCardContent,
    HoverCardTrigger,
    Popover,
    PopoverAnchor,
    PopoverClose,
    PopoverContent,
    PopoverTrigger,
    ScrollArea,
    ScrollBar,
    Sheet,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetOverlay,
    SheetPortal,
    SheetTitle,
    SheetTrigger,
    sheetVariants,
    ToggleGroup,
    ToggleGroupItem,
    toggleGroupItemVariants,
    toggleGroupVariants,
} from "@repo/ui";

const meta = {
    title: "Components/Overlays and disclosure",
    component: Sheet,
    parameters: {
        status: componentMeta.status.Sheet,
        layout: "centered",
    },
} satisfies Meta<typeof Sheet>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PopoverAndHoverCard: Story = {
    render: () => (
        <div className="flex items-center gap-8">
            <Popover>
                <PopoverAnchor>
                    <PopoverTrigger asChild>
                        <button
                            type="button"
                            className="rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700"
                        >
                            Open popover
                        </button>
                    </PopoverTrigger>
                </PopoverAnchor>
                <PopoverContent>
                    <p className="text-sm">Anchored popover content.</p>
                    <PopoverClose className="mt-3 text-sm font-medium underline">
                        Dismiss
                    </PopoverClose>
                </PopoverContent>
            </Popover>
            <HoverCard open>
                <HoverCardTrigger asChild>
                    <button type="button" className="text-sm font-medium underline">
                        Hover for details
                    </button>
                </HoverCardTrigger>
                <HoverCardContent>
                    <p className="text-sm">Hover card content with profile details.</p>
                </HoverCardContent>
            </HoverCard>
        </div>
    ),
};

export const SheetDefault: Story = {
    render: () => (
        <div
            data-variants={[
                sheetVariants().length,
                toggleGroupVariants().length,
                toggleGroupItemVariants().length,
            ].join(":")}
        >
            <Sheet>
                <SheetTrigger asChild>
                    <button
                        type="button"
                        className="rounded-md bg-primary-600 px-4 py-2 text-sm font-medium text-white"
                    >
                        Open sheet
                    </button>
                </SheetTrigger>
                <SheetPortal>
                    <SheetOverlay />
                    <SheetContent>
                        <SheetHeader>
                            <SheetTitle>Sheet title</SheetTitle>
                            <SheetDescription>
                                Drawer content slides from the chosen side.
                            </SheetDescription>
                        </SheetHeader>
                        <div className="py-4 text-sm">Sheet body content.</div>
                        <SheetFooter>
                            <SheetClose asChild>
                                <button
                                    type="button"
                                    className="rounded-md border border-neutral-300 px-3 py-2 text-sm dark:border-neutral-700"
                                >
                                    Close sheet
                                </button>
                            </SheetClose>
                        </SheetFooter>
                    </SheetContent>
                </SheetPortal>
            </Sheet>
        </div>
    ),
};

export const TogglesAndCollapsible: Story = {
    render: () => (
        <div className="grid w-80 gap-6">
            <ToggleGroup type="single" defaultValue="grid" variant="outline">
                <ToggleGroupItem value="grid" aria-label="Grid view">
                    Grid
                </ToggleGroupItem>
                <ToggleGroupItem value="list" aria-label="List view">
                    List
                </ToggleGroupItem>
            </ToggleGroup>
            <Collapsible defaultOpen>
                <CollapsibleTrigger className="text-sm font-medium underline">
                    Toggle details
                </CollapsibleTrigger>
                <CollapsibleContent className="pt-2 text-sm text-neutral-600 dark:text-neutral-300">
                    Collapsible content is expanded by default in this story.
                </CollapsibleContent>
            </Collapsible>
        </div>
    ),
};

export const ScrollableAndAspectRatio: Story = {
    render: () => (
        <div className="grid w-80 gap-6">
            <ScrollArea
                orientation="both"
                className="h-32 rounded-md border border-neutral-200 dark:border-neutral-800"
            >
                <div className="grid w-[36rem] grid-cols-6 gap-3 p-3">
                    {Array.from({ length: 12 }, (_, index) => (
                        <div
                            key={index}
                            className="flex h-14 items-center justify-center rounded-md bg-neutral-100 text-sm dark:bg-neutral-800"
                        >
                            {index + 1}
                        </div>
                    ))}
                </div>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>
            <AspectRatio ratio={16 / 9}>
                <div className="flex h-full w-full items-center justify-center rounded-md bg-primary-100 text-sm font-medium text-primary-700">
                    16:9 media
                </div>
            </AspectRatio>
        </div>
    ),
};
