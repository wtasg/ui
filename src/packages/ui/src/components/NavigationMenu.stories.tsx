import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen, userEvent, waitFor } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@repo/ui";

const meta = {
    title: "Components/Navigation menu",
    component: NavigationMenu,
    subcomponents: {
        NavigationMenuList,
        NavigationMenuItem,
        NavigationMenuContent,
        NavigationMenuTrigger,
        NavigationMenuLink,
        NavigationMenuIndicator,
        NavigationMenuViewport,
    },
    parameters: {
        status: componentMeta.status.NavigationMenu,
        layout: "centered",
    },
} satisfies Meta<typeof NavigationMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const linkClass =
    "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-neutral-100";

export const Default: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-72 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/analytics">
                                    <div className="text-sm font-medium">Analytics</div>
                                    <p className="text-sm text-neutral-500">
                                        Understand product usage.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink className={linkClass} href="/automation">
                                    <div className="text-sm font-medium">Automation</div>
                                    <p className="text-sm text-neutral-500">
                                        Remove repetitive work.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-64 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/docs">
                                    Documentation
                                </NavigationMenuLink>
                            </li>
                            <li>
                                <NavigationMenuLink className={linkClass} href="/guides">
                                    Guides
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuLink className="px-4 py-2 text-sm font-medium" href="/pricing">
                        Pricing
                    </NavigationMenuLink>
                </NavigationMenuItem>
                <NavigationMenuIndicator />
            </NavigationMenuList>
        </NavigationMenu>
    ),
};

export const Interactive: Story = {
    render: () => (
        <NavigationMenu>
            <NavigationMenuList>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-72 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/analytics">
                                    <div className="text-sm font-medium">Analytics</div>
                                    <p className="text-sm text-neutral-500">
                                        Understand product usage.
                                    </p>
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                    <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                    <NavigationMenuContent>
                        <ul className="grid w-64 gap-1 p-2">
                            <li>
                                <NavigationMenuLink className={linkClass} href="/docs">
                                    Documentation
                                </NavigationMenuLink>
                            </li>
                        </ul>
                    </NavigationMenuContent>
                </NavigationMenuItem>
            </NavigationMenuList>
        </NavigationMenu>
    ),
    play: async () => {
        await userEvent.click(screen.getByRole("button", { name: "Products" }));
        await waitFor(() => expect(screen.getByRole("link", { name: /Analytics/ })).toBeVisible());

        await userEvent.hover(screen.getByRole("button", { name: "Resources" }));
        await waitFor(() =>
            expect(screen.getByRole("link", { name: /Documentation/ })).toBeVisible(),
        );
    },
};
