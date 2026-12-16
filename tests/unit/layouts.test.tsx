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
            />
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
            />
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
                    testimonials={[
                        { quote: "Excellent.", author: "Ada", role: "Engineer" },
                    ]}
                />
            </>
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
                    posts={[
                        { title: "Launch week", excerpt: "What shipped.", meta: "December" },
                    ]}
                />
                <CTASection
                    variant="gradient"
                    heading="Ready to start?"
                    description="Install the package today."
                    actions={<button type="button">Install</button>}
                />
            </>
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
            />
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
            />
        );

        expect(screen.getByText("Breadcrumbs")).toBeTruthy();
        expect(screen.getByText("Account")).toBeTruthy();

        rerender(<StickyHeader collapsed brand={<span>Collapsed brand</span>} navigation={<span>Compact nav</span>} />);

        expect(screen.getByText("Collapsed brand")).toBeTruthy();
        expect(screen.getByText("Compact nav")).toBeTruthy();
    });
});
