import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import { Avatar, Button, Footer, Navbar, ResponsiveWrapper, StickyHeader } from "@repo/ui";

const meta = {
    title: "Layouts/Page chrome",
    component: Navbar,
    subcomponents: { Footer, StickyHeader, ResponsiveWrapper },
    parameters: {
        status: componentMeta.status.Navbar,
        layout: "fullscreen",
    },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

const navItems = [
    { label: "Products", href: "#products" },
    { label: "Resources", href: "#resources" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
];

const footerColumns = [
    {
        title: "Product",
        links: [
            { label: "Components", href: "#components" },
            { label: "Templates", href: "#templates" },
            { label: "Changelog", href: "#changelog" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Documentation", href: "#docs" },
            { label: "Guides", href: "#guides" },
            { label: "Storybook", href: "#storybook" },
        ],
    },
    {
        title: "Company",
        links: [
            { label: "About", href: "#about" },
            { label: "Careers", href: "#careers" },
            { label: "Contact", href: "#contact" },
        ],
    },
];

export const NavbarDefault: Story = {
    render: () => (
        <Navbar
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            items={navItems}
            actions={
                <>
                    <Button priority="ghost" size="sm">
                        Sign in
                    </Button>
                    <Button size="sm">Get started</Button>
                </>
            }
        />
    ),
};

export const NavbarWithCustomNav: Story = {
    render: () => (
        <Navbar
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            items={navItems}
            renderNav={(items) => (
                <div className="flex items-center gap-4 text-sm font-medium text-neutral-600">
                    {items.map((item) => (
                        <a
                            key={String(item.label)}
                            href={item.href}
                            className="hover:text-neutral-900"
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
            actions={<Avatar size="sm" fallback="AL" />}
        />
    ),
};

export const StickyHeaderExpanded: Story = {
    render: () => (
        <StickyHeader
            brand={<span className="font-semibold">Acme UI</span>}
            navigation={
                <div className="text-center text-sm text-neutral-500">
                    Primary navigation with breadcrumbs and account controls
                </div>
            }
            breadcrumbs={<span>/ Components / Layouts</span>}
            account="Ada Lovelace"
        />
    ),
};

export const StickyHeaderCollapsed: Story = {
    render: () => (
        <StickyHeader
            collapsed
            brand={<span className="font-semibold">Acme UI</span>}
            navigation={<span>Components</span>}
            collapsedAction={<Button size="sm">New</Button>}
        />
    ),
};

export const ResponsivePreview: Story = {
    render: () => (
        <ResponsiveWrapper preview defaultLayoutMode="desktop" className="p-6">
            <div className="rounded-lg border border-dashed border-neutral-300 bg-neutral-50 p-6">
                <h2 className="text-xl font-semibold">Responsive container</h2>
                <p className="mt-2 text-neutral-600">
                    Toggle the preview width to inspect mobile, tablet, and desktop layouts.
                </p>
            </div>
        </ResponsiveWrapper>
    ),
};

export const FooterDefault: Story = {
    render: () => (
        <Footer
            logo={<span className="text-lg font-bold tracking-tight">Acme UI</span>}
            description="A component library for building accessible product interfaces."
            columns={footerColumns}
            socialLinks={
                <div className="flex gap-3 text-sm text-neutral-500">
                    <a href="#github" className="hover:text-neutral-900">
                        GitHub
                    </a>
                    <a href="#x" className="hover:text-neutral-900">
                        X
                    </a>
                    <a href="#linkedin" className="hover:text-neutral-900">
                        LinkedIn
                    </a>
                </div>
            }
            bottomContent="© 2026 Acme UI. All rights reserved."
        />
    ),
};
