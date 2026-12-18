import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    BeverageHeroFeature,
    ContactUsFeature,
    FeatureChip,
    FeatureSectionHeader,
    HorizontalScroller,
    HorizontalScrollerItem,
    HorizontalScrollerTrack,
    ProductSideScrollFeature,
} from "@repo/ui";

describe("feature compositions", () => {
    it("renders section headers with actions", () => {
        render(
            <FeatureSectionHeader
                heading="Popular products"
                subtitle="Browse the catalog."
                actions={<button type="button">View all</button>}
                align="center"
            />,
        );

        expect(screen.getByRole("heading", { name: "Popular products" })).toBeTruthy();
        expect(screen.getByText("Browse the catalog.")).toBeTruthy();
        expect(screen.getByRole("button", { name: "View all" })).toBeTruthy();
    });

    it("applies chip variants and forwards clicks", () => {
        const onClick = vi.fn();

        render(
            <FeatureChip variant="active" onClick={onClick}>
                Coffee
            </FeatureChip>,
        );

        const chip = screen.getByRole("button", { name: "Coffee" });
        expect(chip.className).toContain("bg-primary-600");

        fireEvent.click(chip);

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("renders horizontal scroller track and items", () => {
        render(
            <HorizontalScroller data-testid="scroller">
                <HorizontalScrollerTrack snap="mandatory" data-testid="track">
                    <HorizontalScrollerItem data-testid="item">Item</HorizontalScrollerItem>
                </HorizontalScrollerTrack>
            </HorizontalScroller>,
        );

        expect(screen.getByTestId("scroller").className).toContain("overflow-x-auto");
        expect(screen.getByTestId("track").className).toContain("snap-mandatory");
        expect(screen.getByTestId("item").className).toContain("snap-start");
    });

    it("renders the beverage hero feature and triggers actions", () => {
        const onPrimary = vi.fn();
        const onSecondary = vi.fn();

        render(
            <BeverageHeroFeature
                eyebrow="Fresh"
                heading="Try our drinks"
                description="Made daily."
                onPrimaryAction={onPrimary}
                onSecondaryAction={onSecondary}
            />,
        );

        expect(screen.getByRole("heading", { name: "Try our drinks" })).toBeTruthy();
        expect(screen.getByText("Made daily.")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Explore Products" }));
        fireEvent.click(screen.getByRole("button", { name: "Contact Us" }));

        expect(onPrimary).toHaveBeenCalledTimes(1);
        expect(onSecondary).toHaveBeenCalledTimes(1);
    });

    it("renders product cards, filters categories, and opens details", () => {
        const onCategoryChange = vi.fn();
        const onViewDetails = vi.fn();

        render(
            <ProductSideScrollFeature
                categories={["Coffee", "Tea"]}
                activeCategory="Coffee"
                onCategoryChange={onCategoryChange}
                items={[{ id: "1", name: "Espresso", price: "$3" }]}
                onViewDetails={onViewDetails}
            />,
        );

        expect(screen.getByText("Espresso")).toBeTruthy();
        expect(screen.getByText("$3")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Tea" }));
        expect(onCategoryChange).toHaveBeenCalledWith("Tea");

        fireEvent.click(screen.getByRole("button", { name: "View Details" }));
        expect(onViewDetails).toHaveBeenCalledWith({ id: "1", name: "Espresso", price: "$3" });
    });

    it("renders the contact us feature with its form", () => {
        render(<ContactUsFeature heading="Talk to us" />);

        expect(screen.getByRole("heading", { name: "Talk to us" })).toBeTruthy();
        expect(screen.getByText("Get in touch")).toBeTruthy();
        expect(screen.getByRole("button", { name: "Send Message" })).toBeTruthy();
    });

    it("renders product images with explicit and fallback alt text", () => {
        render(
            <ProductSideScrollFeature
                categories={[]}
                items={[
                    {
                        id: "1",
                        name: "Espresso",
                        price: "$3",
                        imageSrc: "/espresso.png",
                        imageAlt: "A shot of espresso",
                    },
                    { id: "2", name: "Latte", price: "$4", imageSrc: "/latte.png" },
                ]}
            />,
        );

        expect(screen.getByRole("img", { name: "A shot of espresso" }).getAttribute("src")).toBe(
            "/espresso.png",
        );
        expect(screen.getByRole("img", { name: "Latte" }).getAttribute("src")).toBe("/latte.png");
        expect(screen.queryByRole("button", { name: "Coffee" })).toBeNull();
    });

    it("renders beverage hero backgrounds without optional description", () => {
        render(<BeverageHeroFeature heading="Seasonal drinks" background="primary" />);

        const hero = screen.getByRole("heading", { name: "Seasonal drinks" }).closest("section");

        expect(hero?.className).toContain("bg-primary-50");
        expect(screen.getByText("Refresh Your World")).toBeTruthy();
    });
});
