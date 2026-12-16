import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
    Avatar,
    Badge,
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
    Container,
    Divider,
    Grid,
    Heading,
    Input,
    Section,
    Stack,
    Text,
    Textarea,
} from "@repo/ui";

describe("primitives", () => {
    it("renders the card composition with variant classes", () => {
        render(
            <Card variant="elevated" padding="lg" data-testid="card">
                <CardHeader>
                    <CardTitle>Card title</CardTitle>
                    <CardDescription>Card description</CardDescription>
                </CardHeader>
                <CardContent>Card content</CardContent>
                <CardFooter>Card footer</CardFooter>
            </Card>
        );

        const card = screen.getByTestId("card");
        expect(card.className).toContain("shadow-medium");
        expect(card.className).toContain("p-8");
        expect(screen.getByRole("heading", { name: "Card title" }).tagName).toBe("H3");
        expect(screen.getByText("Card description")).toBeTruthy();
        expect(screen.getByText("Card content")).toBeTruthy();
        expect(screen.getByText("Card footer")).toBeTruthy();
    });

    it("renders layout primitives with their variant classes", () => {
        render(
            <>
                <Container size="lg" data-testid="container">
                    Container
                </Container>
                <Section as="article" spacing="lg" background="muted" data-testid="section">
                    Section
                </Section>
                <Grid cols={2} gap="lg" data-testid="grid">
                    Grid
                </Grid>
                <Stack direction="horizontal" align="center" justify="between" gap="sm" wrap data-testid="stack">
                    Stack
                </Stack>
            </>
        );

        expect(screen.getByTestId("container").className).toContain("max-w-screen-lg");
        expect(screen.getByTestId("section").tagName).toBe("ARTICLE");
        expect(screen.getByTestId("section").className).toContain("bg-neutral-50");
        expect(screen.getByTestId("section").className).toContain("py-16");
        expect(screen.getByTestId("grid").className).toContain("sm:grid-cols-2");
        expect(screen.getByTestId("grid").className).toContain("gap-8");
        expect(screen.getByTestId("stack").className).toContain("flex-row");
        expect(screen.getByTestId("stack").className).toContain("items-center");
        expect(screen.getByTestId("stack").className).toContain("justify-between");
        expect(screen.getByTestId("stack").className).toContain("flex-wrap");
    });

    it("renders typography primitives with semantic elements", () => {
        render(
            <>
                <Heading as="h1" size="xl">
                    Heading
                </Heading>
                <Text as="span" size="sm" weight="semibold" color="muted" leading="relaxed">
                    Text
                </Text>
            </>
        );

        const heading = screen.getByRole("heading", { name: "Heading" });
        const text = screen.getByText("Text");

        expect(heading.tagName).toBe("H1");
        expect(heading.className).toContain("text-4xl");
        expect(text.tagName).toBe("SPAN");
        expect(text.className).toContain("text-sm");
        expect(text.className).toContain("font-semibold");
        expect(text.className).toContain("text-neutral-500");
        expect(text.className).toContain("leading-relaxed");
    });

    it("renders input and textarea error states", () => {
        render(
            <>
                <Input variant="error" inputSize="lg" placeholder="Email" />
                <Textarea variant="error" placeholder="Message" />
            </>
        );

        const input = screen.getByPlaceholderText("Email");
        const textarea = screen.getByPlaceholderText("Message");

        expect(input.tagName).toBe("INPUT");
        expect(input.className).toContain("border-red-500");
        expect(input.className).toContain("h-11");
        expect(textarea.tagName).toBe("TEXTAREA");
        expect(textarea.className).toContain("border-red-500");
    });

    it("renders badges and avatars", () => {
        render(
            <>
                <Badge variant="success" size="sm">
                    Active
                </Badge>
                <Avatar src="/avatar.png" alt="Ada Lovelace" />
                <Avatar fallback="AL" />
            </>
        );

        expect(screen.getByText("Active").className).toContain("bg-green-600");
        expect(screen.getByRole("img", { name: "Ada Lovelace" }).getAttribute("src")).toBe("/avatar.png");
        expect(screen.getByText("AL")).toBeTruthy();
    });

    it("renders decorative and semantic dividers", () => {
        const { rerender } = render(<Divider data-testid="divider" />);

        expect(screen.getByTestId("divider").getAttribute("role")).toBe("none");

        rerender(<Divider data-testid="divider" decorative={false} orientation="vertical" />);

        expect(screen.getByRole("separator").getAttribute("aria-orientation")).toBe("vertical");
    });
});
