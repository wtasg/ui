import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    Toast,
    ToastAction,
    ToastClose,
    ToastDescription,
    ToastProvider,
    ToastTitle,
    ToastViewport,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@repo/ui";

describe("Radix component wrappers", () => {
    it("expands and collapses accordion items", async () => {
        render(
            <Accordion type="single" collapsible>
                <AccordionItem value="shipping">
                    <AccordionTrigger>Shipping</AccordionTrigger>
                    <AccordionContent>Ships in two days.</AccordionContent>
                </AccordionItem>
            </Accordion>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Shipping" }));

        expect(await screen.findByText("Ships in two days.")).toBeTruthy();
    });

    it("switches tab content", async () => {
        render(
            <Tabs defaultValue="preview">
                <TabsList>
                    <TabsTrigger value="preview">Preview</TabsTrigger>
                    <TabsTrigger value="code">Code</TabsTrigger>
                </TabsList>
                <TabsContent value="preview">Preview panel</TabsContent>
                <TabsContent value="code">Code panel</TabsContent>
            </Tabs>,
        );

        expect(screen.getByText("Preview panel")).toBeTruthy();

        fireEvent.mouseDown(screen.getByRole("tab", { name: "Code" }), { button: 0 });

        expect(await screen.findByText("Code panel")).toBeTruthy();
    });

    it("renders navigation menu links", async () => {
        render(
            <NavigationMenu>
                <NavigationMenuList>
                    <NavigationMenuItem>
                        <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                        <NavigationMenuContent>
                            <NavigationMenuLink href="/analytics">Analytics</NavigationMenuLink>
                        </NavigationMenuContent>
                    </NavigationMenuItem>
                </NavigationMenuList>
            </NavigationMenu>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Products" }));

        expect(await screen.findByRole("link", { name: "Analytics" })).toBeTruthy();
    });

    it("renders tooltip content when open", () => {
        render(
            <TooltipProvider>
                <Tooltip open>
                    <TooltipTrigger asChild>
                        <button type="button">Help</button>
                    </TooltipTrigger>
                    <TooltipContent>Tooltip text</TooltipContent>
                </Tooltip>
            </TooltipProvider>,
        );

        expect(screen.getByText("Tooltip text")).toBeTruthy();
    });

    it("renders toast content and actions", () => {
        render(
            <ToastProvider>
                <Toast open>
                    <div>
                        <ToastTitle>Saved</ToastTitle>
                        <ToastDescription>Your changes were saved.</ToastDescription>
                    </div>
                    <ToastClose />
                </Toast>
                <ToastViewport />
            </ToastProvider>,
        );

        expect(screen.getByText("Saved")).toBeTruthy();
        expect(screen.getByText("Your changes were saved.")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
    });

    it("renders toast actions", () => {
        render(
            <ToastProvider>
                <Toast open>
                    <ToastAction altText="Undo the change">Undo</ToastAction>
                </Toast>
                <ToastViewport />
            </ToastProvider>,
        );

        const action = screen.getByRole("button", { name: "Undo" });

        expect(action.getAttribute("data-radix-toast-announce-alt")).toBe("Undo the change");
    });

    it("renders dropdown submenus with inset styling", async () => {
        render(
            <DropdownMenu open>
                <DropdownMenuContent>
                    <DropdownMenuLabel inset>Workspace</DropdownMenuLabel>
                    <DropdownMenuSub open>
                        <DropdownMenuSubTrigger inset>More options</DropdownMenuSubTrigger>
                        <DropdownMenuSubContent>
                            <DropdownMenuItem inset>Nested item</DropdownMenuItem>
                        </DropdownMenuSubContent>
                    </DropdownMenuSub>
                </DropdownMenuContent>
            </DropdownMenu>,
        );

        expect(screen.getByText("Workspace").className).toContain("ps-8");
        expect(screen.getByText("More options").className).toContain("ps-8");
        expect(await screen.findByText("Nested item")).toBeTruthy();
        expect(screen.getByText("Nested item").className).toContain("ps-8");
    });
});
