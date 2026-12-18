import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    BeverageHeroFeature,
    Button,
    ContactUsFeature,
    FeatureChip,
    FeatureSectionHeader,
    HorizontalScroller,
    HorizontalScrollerItem,
    HorizontalScrollerTrack,
    ProductSideScrollFeature,
} from "@repo/ui";

const meta = {
    title: "Features/Compositions",
    component: FeatureSectionHeader,
    subcomponents: {
        FeatureChip,
        HorizontalScroller,
        HorizontalScrollerTrack,
        HorizontalScrollerItem,
        BeverageHeroFeature,
        ProductSideScrollFeature,
        ContactUsFeature,
    },
    parameters: {
        status: componentMeta.status.FeatureSectionHeader,
        layout: "fullscreen",
    },
    args: {
        heading: "Section heading",
    },
} satisfies Meta<typeof FeatureSectionHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

const products = [
    {
        id: "spark",
        name: "Sparkling Citrus",
        price: "$4.50",
        imageSrc: "/sample.png",
        imageAlt: "Sparkling citrus can",
    },
    {
        id: "berry",
        name: "Wild Berry",
        price: "$4.50",
        imageSrc: "/sample.png",
        imageAlt: "Wild berry can",
    },
    {
        id: "mint",
        name: "Cool Mint",
        price: "$4.50",
        imageSrc: "/sample.png",
        imageAlt: "Cool mint can",
    },
    { id: "mango", name: "Mango Sunset", price: "$4.50" },
];

export const SectionHeader: Story = {
    render: () => (
        <div className="p-6">
            <FeatureSectionHeader
                heading="Section heading"
                subtitle="A shared header with optional supporting copy and trailing actions."
                actions={<Button size="sm">View all</Button>}
            />
        </div>
    ),
};

export const Chips: Story = {
    render: () => (
        <div className="flex flex-wrap gap-2 p-6">
            <FeatureChip>All</FeatureChip>
            <FeatureChip variant="active">Sparkling</FeatureChip>
            <FeatureChip>Juice</FeatureChip>
            <FeatureChip>Tea</FeatureChip>
        </div>
    ),
};

export const HorizontalScrolling: Story = {
    render: () => (
        <div className="p-6">
            <HorizontalScroller>
                <HorizontalScrollerTrack snap="mandatory">
                    {Array.from({ length: 6 }).map((_, index) => (
                        <HorizontalScrollerItem key={index}>
                            <div className="flex h-40 items-center justify-center rounded-lg border border-neutral-200 bg-white text-sm text-neutral-500">
                                Card {index + 1}
                            </div>
                        </HorizontalScrollerItem>
                    ))}
                </HorizontalScrollerTrack>
            </HorizontalScroller>
        </div>
    ),
};

export const BeverageHero: Story = {
    render: () => (
        <BeverageHeroFeature
            heading="Refresh your everyday"
            description="Bright, low-sugar drinks made with real fruit and nothing artificial."
        />
    ),
};

export const BeverageHeroMuted: Story = {
    render: () => (
        <BeverageHeroFeature
            background="muted"
            eyebrow="New flavor"
            heading="Mango Sunset is here"
            description="A tropical blend of mango, passion fruit, and a hint of lime."
            primaryActionLabel="Shop now"
            secondaryActionLabel="Learn more"
        />
    ),
};

export const ProductSideScroll: Story = {
    render: () => (
        <ProductSideScrollFeature
            heading="Our popular products"
            subtitle="Browse the latest flavors in a horizontally scrolling shelf."
            categories={["All", "Sparkling", "Juice", "Tea"]}
            activeCategory="All"
            items={products}
        />
    ),
};

export const ContactUs: Story = {
    render: () => (
        <ContactUsFeature
            heading="Contact us"
            subtitle="Questions about products, partnerships, or support? Send a message."
            onSubmitData={async () => {
                await new Promise((resolve) => setTimeout(resolve, 400));
            }}
        />
    ),
};
