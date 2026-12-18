import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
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
    ToggleGroup,
    ToggleGroupItem,
} from "@repo/ui";

describe("overlay and layout components", () => {
    it("renders popover content with trigger and close action", () => {
        const onOpenChange = vi.fn();
        render(
            <Popover open onOpenChange={onOpenChange}>
                <PopoverAnchor>
                    <PopoverTrigger asChild>
                        <button type="button">Open popover</button>
                    </PopoverTrigger>
                </PopoverAnchor>
                <PopoverContent align="start">
                    <p>Popover body</p>
                    <PopoverClose>Dismiss</PopoverClose>
                </PopoverContent>
            </Popover>,
        );

        expect(screen.getByRole("button", { name: "Open popover" })).toBeTruthy();
        expect(screen.getByText("Popover body")).toBeTruthy();
        fireEvent.click(screen.getByText("Dismiss"));
        expect(onOpenChange).toHaveBeenCalled();
    });

    it("renders hover card content when open", () => {
        render(
            <HoverCard open>
                <HoverCardTrigger asChild>
                    <a href="/profile">Profile</a>
                </HoverCardTrigger>
                <HoverCardContent align="end">
                    <p>Hover card body</p>
                </HoverCardContent>
            </HoverCard>,
        );

        expect(screen.getByText("Hover card body")).toBeTruthy();
    });

    it("renders sheet composition with header, footer, and close controls", () => {
        const onOpenChange = vi.fn();
        render(
            <Sheet open onOpenChange={onOpenChange}>
                <SheetTrigger asChild>
                    <button type="button">Open sheet</button>
                </SheetTrigger>
                <SheetPortal>
                    <SheetOverlay />
                    <SheetContent side="left">
                        <SheetHeader>
                            <SheetTitle>Sheet title</SheetTitle>
                            <SheetDescription>Sheet description</SheetDescription>
                        </SheetHeader>
                        <SheetFooter>
                            <SheetClose asChild>
                                <button type="button">Close footer</button>
                            </SheetClose>
                        </SheetFooter>
                    </SheetContent>
                </SheetPortal>
            </Sheet>,
        );

        expect(screen.getByText("Sheet title")).toBeTruthy();
        expect(screen.getByText("Sheet description")).toBeTruthy();
        expect(screen.getByText("Close footer")).toBeTruthy();
        fireEvent.click(screen.getByText("Close footer"));
        expect(onOpenChange).toHaveBeenCalled();
    });

    it("toggles single and multiple toggle groups with item overrides", () => {
        render(
            <>
                <ToggleGroup type="single" defaultValue="grid" variant="outline" size="sm">
                    <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
                    <ToggleGroupItem value="list" variant="default" size="lg">
                        List
                    </ToggleGroupItem>
                </ToggleGroup>
                <ToggleGroup type="multiple" defaultValue={["bold"]}>
                    <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
                    <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
                </ToggleGroup>
            </>,
        );

        const grid = screen.getByText("Grid").closest("button")!;
        expect(grid.getAttribute("aria-checked")).toBe("true");
        fireEvent.click(screen.getByText("List").closest("button")!);
        expect(screen.getByText("List").closest("button")!.getAttribute("aria-checked")).toBe(
            "true",
        );

        const bold = screen.getByText("Bold").closest("button")!;
        fireEvent.click(screen.getByText("Italic").closest("button")!);
        expect(bold.getAttribute("aria-pressed")).toBe("true");
    });

    it("renders scroll areas with each orientation", () => {
        const { rerender } = render(
            <ScrollArea orientation="vertical" data-testid="scroll">
                <div>Vertical content</div>
            </ScrollArea>,
        );

        expect(screen.getByTestId("scroll")).toBeTruthy();
        expect(screen.getByText("Vertical content")).toBeTruthy();

        rerender(
            <ScrollArea orientation="horizontal" data-testid="scroll">
                <div>Horizontal content</div>
                <ScrollBar orientation="horizontal" />
            </ScrollArea>,
        );
        expect(screen.getByText("Horizontal content")).toBeTruthy();

        rerender(
            <ScrollArea orientation="both" data-testid="scroll">
                <div>Both content</div>
            </ScrollArea>,
        );
        expect(screen.getByText("Both content")).toBeTruthy();
    });

    it("expands collapsible content", () => {
        render(
            <Collapsible defaultOpen={false}>
                <CollapsibleTrigger>Toggle details</CollapsibleTrigger>
                <CollapsibleContent>Collapsible body</CollapsibleContent>
            </Collapsible>,
        );

        fireEvent.click(screen.getByText("Toggle details"));
        expect(screen.getByText("Collapsible body")).toBeTruthy();
    });

    it("constrains aspect ratio content", () => {
        render(
            <AspectRatio ratio={4 / 3}>
                <div>Media</div>
            </AspectRatio>,
        );

        expect(screen.getByText("Media")).toBeTruthy();
        expect(screen.getByText("Media").parentElement).toBeTruthy();
    });
});
