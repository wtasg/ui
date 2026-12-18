import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    BlogGridSection,
    CTASection,
    CardGridSection,
    FeatureSection,
    Footer,
    HeroSection,
    StickyHeader,
    TestimonialSection,
} from "@repo/ui";

describe("layout sections", () => {
    it("renders a hero with heading, subtitle, actions, and background", () => {
        render(
            <HeroSection
                heading="Build faster"
                subtitle="Composable React components."
                actions={<button type="button">Get started</button>}
                backgroundElement={<div data-testid="hero-background" />}
                height="lg"
                align="left"
            />,
        );

        expect(screen.getByRole("heading", { name: "Build faster" }).tagName).toBe("H1");
        expect(screen.getByText("Composable React components.")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Get started" })).toBeTruthy();
        expect(screen.getByTestId("hero-background")).toBeTruthy();
    });

    it("renders feature items in a responsive grid", () => {
        render(
            <FeatureSection
                heading="Features"
                subtitle="Everything you need."
                columns={2}
                features={[
                    { title: "Fast", description: "Ships quickly." },
                    { title: "Accessible", description: "Works with assistive tech." },
                ]}
            />,
        );

        expect(screen.getByRole("heading", { name: "Features" })).toBeTruthy();
        expect(screen.getByText("Fast")).toBeTruthy();
        expect(screen.getByText("Accessible")).toBeTruthy();
    });

    it("renders card grid and testimonial sections", () => {
        render(
            <>
                <CardGridSection heading="Highlights" columns={2}>
                    <div>Card one</div>
                </CardGridSection>
                <TestimonialSection
                    heading="Loved by teams"
                    testimonials={[{ quote: "Excellent.", author: "Ada", role: "Engineer" }]}
                />
            </>,
        );

        expect(screen.getByText("Card one")).toBeTruthy();
        expect(screen.getByText(/Excellent/)).toBeTruthy();
        expect(screen.getByText("Ada")).toBeTruthy();
        expect(screen.getByText("Engineer")).toBeTruthy();
    });

    it("renders blog posts and CTA content", () => {
        render(
            <>
                <BlogGridSection
                    heading="Updates"
                    posts={[{ title: "Launch week", excerpt: "What shipped.", meta: "December" }]}
                />
                <CTASection
                    variant="gradient"
                    heading="Ready to start?"
                    description="Install the package today."
                    actions={<button type="button">Install</button>}
                />
            </>,
        );

        expect(screen.getByText("Launch week")).toBeTruthy();
        expect(screen.getByText("What shipped.")).toBeTruthy();
        expect(screen.getByText("December")).toBeTruthy();
        expect(screen.getByRole("heading", { name: "Ready to start?" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Install" })).toBeTruthy();
    });

    it("renders footer columns and bottom content", () => {
        const onAction = vi.fn();

        render(
            <Footer
                logo={<span>Brand</span>}
                description="A component library."
                columns={[
                    {
                        title: "Product",
                        links: [
                            { label: "Docs", href: "/docs" },
                            { label: "Contact", onClick: onAction },
                        ],
                    },
                ]}
                bottomContent="Copyright"
            />,
        );

        expect(screen.getByText("Brand")).toBeTruthy();
        expect(screen.getByRole("link", { name: "Docs" }).getAttribute("href")).toBe("/docs");

        fireEvent.click(screen.getByRole("button", { name: "Contact" }));

        expect(onAction).toHaveBeenCalledTimes(1);
        expect(screen.getByText("Copyright")).toBeTruthy();
    });

    it("renders expanded and collapsed sticky headers", () => {
        const { rerender } = render(
            <StickyHeader
                brand={<span>Brand</span>}
                navigation={<span>Navigation</span>}
                breadcrumbs={<span>Breadcrumbs</span>}
                account={<span>Account</span>}
            />,
        );

        expect(screen.getByText("Breadcrumbs")).toBeTruthy();
        expect(screen.getByText("Account")).toBeTruthy();

        rerender(
            <StickyHeader
                collapsed
                brand={<span>Collapsed brand</span>}
                navigation={<span>Compact nav</span>}
            />,
        );

        expect(screen.getByText("Collapsed brand")).toBeTruthy();
        expect(screen.getByText("Compact nav")).toBeTruthy();
    });

    it("renders section headings and subtitles independently", () => {
        render(
            <>
                <BlogGridSection heading="Heading only" />
                <BlogGridSection subtitle="Subtitle only" />
                <CardGridSection heading="Card heading only" />
                <CardGridSection subtitle="Card subtitle only" />
                <FeatureSection heading="Feature heading only" />
                <FeatureSection subtitle="Feature subtitle only" />
                <TestimonialSection heading="Testimonial heading only" />
                <TestimonialSection subtitle="Testimonial subtitle only" />
            </>,
        );

        expect(screen.getByText("Heading only")).toBeTruthy();
        expect(screen.getByText("Subtitle only")).toBeTruthy();
        expect(screen.getByText("Card heading only")).toBeTruthy();
        expect(screen.getByText("Card subtitle only")).toBeTruthy();
        expect(screen.getByText("Feature heading only")).toBeTruthy();
        expect(screen.getByText("Feature subtitle only")).toBeTruthy();
        expect(screen.getByText("Testimonial heading only")).toBeTruthy();
        expect(screen.getByText("Testimonial subtitle only")).toBeTruthy();
    });

    it("renders blog images, custom post renderers, and empty collections", () => {
        const renderPost = vi.fn((post: { title: string }, index: number) => (
            <article key={index}>Custom: {post.title}</article>
        ));

        render(
            <>
                <BlogGridSection
                    posts={[{ title: "With image", image: <img src="/cover.png" alt="Cover" /> }]}
                />
                <BlogGridSection
                    posts={[
                        { title: "With image", image: <img src="/cover.png" alt="Cover" /> },
                        { title: "Custom post" },
                    ]}
                    renderPost={renderPost}
                />
                <BlogGridSection posts={[]} />
            </>,
        );

        expect(screen.getAllByRole("img", { name: "Cover" })).toHaveLength(1);
        expect(screen.getByText("Custom: With image")).toBeTruthy();
        expect(renderPost).toHaveBeenCalledTimes(2);
        expect(renderPost).toHaveBeenCalledWith(
            expect.objectContaining({ title: "Custom post" }),
            1,
        );
    });

    it("renders all grid and spacing variants", () => {
        render(
            <>
                <CardGridSection columns={2} spacing="sm">
                    <div>Two columns</div>
                </CardGridSection>
                <CardGridSection columns={4} spacing="lg">
                    <div>Four columns</div>
                </CardGridSection>
                <CardGridSection>
                    <div>Default columns</div>
                </CardGridSection>
            </>,
        );

        expect(screen.getByText("Two columns").parentElement?.className).toContain(
            "sm:grid-cols-2",
        );
        expect(screen.getByText("Four columns").parentElement?.className).toContain(
            "lg:grid-cols-4",
        );
        expect(screen.getByText("Default columns").parentElement?.className).toContain(
            "lg:grid-cols-3",
        );
    });

    it("renders feature icons and all feature grid variants", () => {
        render(
            <>
                <FeatureSection
                    columns={2}
                    spacing="sm"
                    features={[
                        {
                            icon: <span data-testid="feature-icon" />,
                            title: "Two",
                            description: "Two columns",
                        },
                    ]}
                />
                <FeatureSection
                    columns={4}
                    features={[{ title: "Four", description: "Four columns" }]}
                />
                <FeatureSection features={[{ title: "Three", description: "Default columns" }]} />
                <FeatureSection features={[]} />
            </>,
        );

        expect(screen.getByTestId("feature-icon")).toBeTruthy();
        expect(screen.getByText("Two columns").closest(".grid")?.className).toContain(
            "sm:grid-cols-2",
        );
        expect(screen.getByText("Four columns").closest(".grid")?.className).toContain(
            "lg:grid-cols-4",
        );
        expect(screen.getByText("Default columns").closest(".grid")?.className).toContain(
            "lg:grid-cols-3",
        );
    });

    it("renders footer social links and optional children", () => {
        render(
            <Footer socialLinks={<a href="/social">Social</a>}>
                <div>Footer child</div>
            </Footer>,
        );

        expect(screen.getByRole("link", { name: "Social" })).toBeTruthy();
        expect(screen.getByText("Footer child")).toBeTruthy();
    });

    it("supports every hero alignment", () => {
        const { rerender } = render(<HeroSection heading="Right" align="right" height="full" />);

        expect(screen.getByRole("heading", { name: "Right" }).parentElement?.className).toContain(
            "items-end",
        );
        expect(
            screen.getByRole("heading", { name: "Right" }).closest("section")?.className,
        ).toContain("min-h-screen");

        rerender(<HeroSection heading="Center" align="center" height="sm" />);

        expect(screen.getByRole("heading", { name: "Center" }).parentElement?.className).toContain(
            "items-center",
        );
        expect(
            screen.getByRole("heading", { name: "Center" }).closest("section")?.className,
        ).toContain("min-h-[40vh]");
    });

    it("renders testimonial avatars and empty collections", () => {
        render(
            <>
                <TestimonialSection
                    testimonials={[
                        {
                            quote: "Great work",
                            author: "Grace",
                            avatar: <img src="/grace.png" alt="Grace avatar" />,
                        },
                    ]}
                />
                <TestimonialSection testimonials={[]} />
            </>,
        );

        expect(screen.getByRole("img", { name: "Grace avatar" })).toBeTruthy();
        expect(screen.getByText(/Great work/)).toBeTruthy();
        expect(screen.queryByText("Undefined role")).toBeNull();
    });

    it("renders sticky header fallbacks and custom collapsed actions", () => {
        const { rerender } = render(<StickyHeader />);

        expect(screen.getByText("BRAND")).toBeTruthy();
        expect(screen.getByText("Primary Navigation")).toBeTruthy();
        expect(screen.getByText("/ Bread / Crumbs /")).toBeTruthy();
        expect(screen.getByText("Dropdown account and settings")).toBeTruthy();

        rerender(<StickyHeader collapsed sticky={false} />);

        expect(screen.getByText("Brand / Bread / Crumbs")).toBeTruthy();
        expect(screen.getByText("Navigation")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Open quick action" })).toBeTruthy();

        rerender(
            <StickyHeader
                collapsed
                collapsedAction={<button type="button">Custom action</button>}
                brand={<span>Collapsed brand</span>}
                navigation={<span>Collapsed navigation</span>}
            />,
        );

        expect(screen.getByRole("button", { name: "Custom action" })).toBeTruthy();
    });

    it("collapses the sticky header based on scroll position", () => {
        const onCollapsedChange = vi.fn();
        Object.defineProperty(window, "scrollY", { value: 0, writable: true, configurable: true });
        render(
            <StickyHeader
                collapseOnScroll
                scrollThreshold={20}
                onCollapsedChange={onCollapsedChange}
            />,
        );
        expect(screen.getByText("BRAND")).toBeTruthy();

        window.scrollY = 100;
        fireEvent.scroll(window);
        expect(screen.getByText("Brand / Bread / Crumbs")).toBeTruthy();
        expect(onCollapsedChange).toHaveBeenCalledWith(true);

        window.scrollY = 0;
        fireEvent.scroll(window);
        expect(screen.getByText("BRAND")).toBeTruthy();
        expect(onCollapsedChange).toHaveBeenCalledWith(false);
    });

    it("respects controlled collapsed state and ignores scroll updates", () => {
        Object.defineProperty(window, "scrollY", {
            value: 200,
            writable: true,
            configurable: true,
        });
        render(<StickyHeader collapsed={false} collapseOnScroll scrollThreshold={10} />);
        expect(screen.getByText("BRAND")).toBeTruthy();
        fireEvent.scroll(window);
        expect(screen.getByText("BRAND")).toBeTruthy();
    });
});
