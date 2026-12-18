import type { Meta, StoryObj } from "@storybook/react-vite";
import componentMeta from "../component-meta.json";
import {
    Avatar,
    Badge,
    BlogGridSection,
    Button,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardGridSection,
    CTASection,
    FeatureSection,
    HeroSection,
    TestimonialSection,
} from "@repo/ui";
import type { BlogPost, FeatureItem, Testimonial } from "@repo/ui";

const meta = {
    title: "Layouts/Marketing sections",
    component: HeroSection,
    subcomponents: {
        FeatureSection,
        CardGridSection,
        TestimonialSection,
        BlogGridSection,
        CTASection,
    },
    parameters: {
        status: componentMeta.status.HeroSection,
        layout: "fullscreen",
    },
} satisfies Meta<typeof HeroSection>;

export default meta;
type Story = StoryObj<typeof meta>;

const features: FeatureItem[] = [
    {
        icon: <span aria-hidden="true">◆</span>,
        title: "Composable primitives",
        description: "Build interfaces from accessible, styleable building blocks.",
    },
    {
        icon: <span aria-hidden="true">⚡</span>,
        title: "Tailwind v4 tokens",
        description: "Shared design tokens keep colors, spacing, and shadows consistent.",
    },
    {
        icon: <span aria-hidden="true">◎</span>,
        title: "Radix behaviors",
        description: "Menus, dialogs, tabs, and tooltips ship with robust interactions.",
    },
];

const testimonials: Testimonial[] = [
    {
        quote: "The component library cut our design-system work in half.",
        author: "Ada Lovelace",
        role: "Staff Engineer",
        avatar: <Avatar size="sm" fallback="AL" />,
    },
    {
        quote: "Accessible defaults and clear APIs make onboarding effortless.",
        author: "Grace Hopper",
        role: "Principal Engineer",
        avatar: <Avatar size="sm" fallback="GH" />,
    },
    {
        quote: "We shipped a polished marketing site in a single sprint.",
        author: "Alan Turing",
        role: "Product Lead",
        avatar: <Avatar size="sm" fallback="AT" />,
    },
];

const posts: BlogPost[] = [
    {
        title: "Designing with tokens",
        meta: "Engineering · 5 min read",
        excerpt: "How shared CSS variables keep every surface visually consistent.",
    },
    {
        title: "Accessible by default",
        meta: "Accessibility · 4 min read",
        excerpt: "The Radix primitives behind dialogs, menus, and navigation.",
    },
    {
        title: "Shipping a workbench",
        meta: "Process · 3 min read",
        excerpt: "Using Storybook to review states and variants in isolation.",
    },
];

export const Hero: Story = {
    render: () => (
        <HeroSection
            height="default"
            align="center"
            backgroundElement={
                <div className="h-full w-full bg-gradient-to-b from-primary-50 via-white to-white" />
            }
            heading="Build polished React interfaces faster"
            subtitle="A component library with accessible behavior, Tailwind v4 tokens, and composable layouts for product teams."
            actions={
                <>
                    <Button size="lg">Get started</Button>
                    <Button size="lg" priority="tertiary">
                        Browse components
                    </Button>
                </>
            }
        />
    ),
};

export const Features: Story = {
    render: () => (
        <FeatureSection
            heading="Everything you need to build"
            subtitle="Primitives, Radix wrappers, form controls, and composed page sections."
            features={features}
            columns={3}
        />
    ),
};

export const FeaturesFourColumns: Story = {
    render: () => (
        <FeatureSection
            heading="Four column layout"
            features={[
                ...features,
                {
                    icon: <span aria-hidden="true">✦</span>,
                    title: "Local tooling",
                    description: "Tests, typechecks, and docs run entirely on your machine.",
                },
            ]}
            columns={4}
        />
    ),
};

export const CardGrid: Story = {
    render: () => (
        <CardGridSection
            heading="Component categories"
            subtitle="Each category has its own stories and documentation."
            columns={3}
        >
            {["Primitives", "Forms", "Components"].map((category) => (
                <Card key={category}>
                    <CardHeader>
                        <CardTitle>{category}</CardTitle>
                        <CardDescription>
                            Explore the {category.toLowerCase()} catalog.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <Badge variant="secondary">{category}</Badge>
                    </CardContent>
                </Card>
            ))}
        </CardGridSection>
    ),
};

export const Testimonials: Story = {
    render: () => (
        <TestimonialSection
            heading="Loved by product teams"
            subtitle="Teams use the library to keep interfaces consistent as they scale."
            testimonials={testimonials}
        />
    ),
};

export const BlogGrid: Story = {
    render: () => (
        <BlogGridSection
            heading="From the blog"
            subtitle="Notes on design systems, accessibility, and local development."
            posts={posts}
        />
    ),
};

export const CTA: Story = {
    render: () => (
        <CTASection
            variant="gradient"
            heading="Start building with the library today"
            description="Install the package, import the styles, and compose your first page."
            actions={
                <>
                    <Button size="lg" priority="secondary">
                        Read the docs
                    </Button>
                    <Button size="lg" priority="tertiary">
                        View on GitHub
                    </Button>
                </>
            }
        />
    ),
};
