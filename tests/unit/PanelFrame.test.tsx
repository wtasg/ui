import * as React from "react";
import { renderToString } from "react-dom/server";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
    Alert,
    AspectRatio,
    BeverageHeroFeature,
    BlogGridSection,
    Calendar,
    Card,
    CardGridSection,
    ContactForm,
    ContactUsFeature,
    Container,
    CTASection,
    FeatureSection,
    Grid,
    HeroSection,
    PanelDockProvider,
    PanelFrame,
    ProductSideScrollFeature,
    ScrollArea,
    Section,
    Stack,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
    TestimonialSection,
} from "@repo/ui";

describe("PanelFrame", () => {
    it("renders children directly with no extra chrome when no flags are set", () => {
        const { container } = render(
            <PanelFrame>
                <div data-testid="raw-child">Plain content</div>
            </PanelFrame>,
        );

        expect(container.querySelector("[data-panel-header]")).toBeNull();
        expect(container.firstElementChild?.getAttribute("data-testid")).toBe("raw-child");
    });

    it("supports minimize while preserving mounted child state", () => {
        function Counter() {
            const [count, setCount] = React.useState(0);
            return (
                <button type="button" onClick={() => setCount((c) => c + 1)}>
                    Count: {count}
                </button>
            );
        }

        render(
            <PanelFrame title="Metrics" minimizable>
                <Counter />
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Count: 0" }));
        expect(screen.getByRole("button", { name: "Count: 1" })).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));
        expect(screen.getByRole("button", { name: "Restore panel" })).toBeTruthy();

        const frame = document.querySelector("[data-panel-minimized='true']") as HTMLElement;
        expect(frame.className).toContain("h-auto");
        expect(frame.className).toContain("self-start");

        const body = document.querySelector("[hidden]");
        expect(body).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Restore panel" }));
        expect(screen.getByRole("button", { name: "Count: 1" })).toBeTruthy();
    });

    it("hides the panel when closed and fires onClosedChange", () => {
        const onClosedChange = vi.fn();

        const { container } = render(
            <PanelFrame title="Closable" closeable onClosedChange={onClosedChange}>
                <div>Secret content</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));
        expect(onClosedChange).toHaveBeenCalledWith(true);
        expect(container.innerHTML).toBe("");
    });

    it("toggles floating and left/right fixed modes via toolbar controls", () => {
        render(
            <PanelFrame title="Inspector" floatable fixed="right">
                <div>Inspector body</div>
            </PanelFrame>,
        );

        // Starts pinned to right when fixed="right"
        const initialFrame = document.querySelector("[data-panel-mode='right']");
        expect(initialFrame).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Unpin from right" }));
        expect(document.querySelector("[data-panel-mode='normal']")).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Float panel" }));
        expect(document.querySelector("[data-panel-mode='floating']")).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Dock panel inline" }));
        expect(document.querySelector("[data-panel-mode='normal']")).not.toBeNull();
    });

    it("maximizes and exits maximized mode with Escape", () => {
        render(
            <PanelFrame title="Workspace" maximizable>
                <div>Main area</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Maximize panel" }));
        expect(document.querySelector("[data-panel-mode='maximized']")).not.toBeNull();

        fireEvent.keyDown(window, { key: "Escape" });
        expect(document.querySelector("[data-panel-mode='normal']")).not.toBeNull();
    });

    it("drags floating panel via header pointer events and clamps to viewport", () => {
        Object.defineProperty(window, "innerWidth", { value: 800, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });

        render(
            <PanelFrame
                title="Draggable"
                floatable
                defaultPlacement="floating"
                defaultPosition={{ x: 50, y: 60 }}
            >
                <div>Drag me</div>
            </PanelFrame>,
        );

        const header = document.querySelector("[data-panel-header]") as HTMLElement;
        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        expect(frame.style.left).toBe("50px");
        expect(frame.style.top).toBe("60px");

        fireEvent.pointerDown(header, { button: 0, clientX: 60, clientY: 70, pointerId: 1 });
        fireEvent.pointerMove(header, { clientX: 200, clientY: 180, pointerId: 1 });
        fireEvent.pointerUp(header, { pointerId: 1 });

        expect(frame.style.left).toBe("190px");
        expect(frame.style.top).toBe("170px");

        // Dragging past viewport bounds should clamp
        fireEvent.pointerDown(header, { button: 0, clientX: 200, clientY: 180, pointerId: 1 });
        fireEvent.pointerMove(header, { clientX: -500, clientY: 9999, pointerId: 1 });
        fireEvent.pointerUp(header, { pointerId: 1 });

        expect(frame.style.left).toBe("0px");
        expect(frame.style.top).toBe("560px");
    });

    it("ignores pointer drag when clicking a control button in the header", () => {
        render(
            <PanelFrame
                title="No button drag"
                floatable
                minimizable
                defaultPlacement="floating"
                defaultPosition={{ x: 40, y: 40 }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const minimizeBtn = screen.getByRole("button", { name: "Minimize panel" });

        fireEvent.pointerDown(minimizeBtn, { button: 0, clientX: 50, clientY: 50, pointerId: 1 });
        fireEvent.pointerMove(minimizeBtn, { clientX: 200, clientY: 200, pointerId: 1 });
        fireEvent.pointerUp(minimizeBtn, { pointerId: 1 });

        expect(frame.style.left).toBe("40px");
        expect(frame.style.top).toBe("40px");
    });

    it("supports custom dockWidth, showControls: false, and defaultClosed", () => {
        const { rerender, container } = render(
            <PanelFrame title="Rail" fixed="left" dockWidth={280} showControls={false}>
                <div>Docked content</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='left']") as HTMLElement;
        expect(frame).not.toBeNull();
        expect(frame.style.width).toBe("280px");
        expect(document.querySelector("[data-panel-header]")).toBeNull();

        rerender(
            <PanelFrame key="closed" title="Hidden" closeable defaultClosed>
                <div>Hidden content</div>
            </PanelFrame>,
        );

        expect(container.innerHTML).toBe("");
    });

    it("supports panel={true} shorthand and panel={false} fast path on primitives", async () => {
        const { container, rerender } = render(
            <Card data-testid="plain-card" panel={false}>
                Plain
            </Card>,
        );
        expect(container.firstElementChild?.getAttribute("data-testid")).toBe("plain-card");
        expect(container.querySelector("[data-panel-header]")).toBeNull();

        rerender(
            <Card data-testid="panel-card" panel>
                Enabled
            </Card>,
        );
        expect(await screen.findByRole("button", { name: "Float panel" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Maximize panel" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Minimize panel" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Close panel" })).toBeTruthy();
    });

    it("renders panel controls with toolbar semantics and clamps off-screen defaultPosition on mount", () => {
        Object.defineProperty(window, "innerWidth", { value: 800, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });

        render(
            <PanelFrame
                title="Floating Inspector"
                floatable
                defaultPlacement="floating"
                defaultPosition={{ x: 2000, y: 2000 }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        expect(
            screen.getByRole("toolbar", { name: "Floating Inspector panel controls" }),
        ).toBeTruthy();

        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        expect(frame.style.left).toBe("480px");
        expect(frame.style.top).toBe("560px");
    });

    it("invokes panel event callbacks for float, dock, minimize, maximize, restore, and close", () => {
        const callbacks = {
            onPanelFloat: vi.fn(),
            onPanelDockInline: vi.fn(),
            onPanelDockRight: vi.fn(),
            onPanelMinimize: vi.fn(),
            onPanelMaximize: vi.fn(),
            onPanelRestore: vi.fn(),
            onPanelClose: vi.fn(),
        };

        render(
            <PanelFrame
                title="Events"
                floatable
                fixed="right"
                defaultPlacement="normal"
                minimizable
                maximizable
                closeable
                callbacks={callbacks}
            >
                <div>Event body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Float panel" }));
        expect(callbacks.onPanelFloat).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Dock panel inline" }));
        expect(callbacks.onPanelDockInline).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Pin to right" }));
        expect(callbacks.onPanelDockRight).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));
        expect(callbacks.onPanelMinimize).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Restore panel" }));
        expect(callbacks.onPanelRestore).toHaveBeenCalledWith("minimized");

        fireEvent.click(screen.getByRole("button", { name: "Maximize panel" }));
        expect(callbacks.onPanelMaximize).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Restore panel size" }));
        expect(callbacks.onPanelRestore).toHaveBeenCalledWith("maximized");

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));
        expect(callbacks.onPanelClose).toHaveBeenCalledTimes(1);
    });

    it("shows a destructive Toast notification when a sync callback throws", async () => {
        const onPanelError = vi.fn();

        render(
            <PanelFrame
                title="Sync fail"
                minimizable
                callbacks={{
                    onPanelMinimize: () => {
                        throw new Error("Local validation error");
                    },
                    onPanelError,
                }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));

        expect(await screen.findByText("Panel action failed")).toBeTruthy();
        expect(screen.getByText("Local validation error")).toBeTruthy();
        expect(onPanelError).toHaveBeenCalledTimes(1);
        expect(onPanelError.mock.calls[0]?.[1]).toBe("minimize");
    });

    it("shows a destructive Toast notification when an async onPanelClose callback rejects", async () => {
        const onPanelError = vi.fn();

        render(
            <PanelFrame
                title="Async close fail"
                closeable
                errorToastTitle="Sync error"
                callbacks={{
                    onPanelClose: async () => {
                        throw new Error("Server returned 500");
                    },
                    onPanelError,
                }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));

        expect(await screen.findByText("Sync error")).toBeTruthy();
        expect(screen.getByText("Server returned 500")).toBeTruthy();
        expect(onPanelError).toHaveBeenCalledTimes(1);
        expect(onPanelError.mock.calls[0]?.[1]).toBe("close");
    });

    it("dismisses an error Toast through its close control", async () => {
        render(
            <PanelFrame
                title="Dismissable error"
                closeable
                callbacks={{
                    onPanelClose: () => {
                        throw new Error("Boom");
                    },
                }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));
        expect(await screen.findByText("Boom")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Close" }));

        await waitFor(() => expect(screen.queryByText("Boom")).toBeNull());
    });

    it("uses event-specific fallback messages for string, blank, and non-Error failures", async () => {
        const onPanelError = vi.fn();

        render(
            <PanelFrame
                title="Failure variants"
                floatable
                minimizable
                closeable
                callbacks={{
                    onPanelFloat: () => {
                        throw "   ";
                    },
                    onPanelMinimize: () => {
                        throw "String failure";
                    },
                    onPanelClose: () => {
                        throw 42;
                    },
                    onPanelError,
                }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Float panel" }));
        expect(await screen.findByText('Unable to complete "float" action.')).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));
        expect(await screen.findByText("String failure")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));
        expect(await screen.findByText('Unable to complete "close" action.')).toBeTruthy();
        expect(onPanelError).toHaveBeenCalledTimes(3);
    });

    it("supports left pin controls and invokes dock callbacks for both pin and unpin", () => {
        const onPanelDockLeft = vi.fn();
        const onPanelDockInline = vi.fn();

        render(
            <PanelFrame
                title="Left rail"
                fixed="left"
                callbacks={{ onPanelDockLeft, onPanelDockInline }}
            >
                <div>Left body</div>
            </PanelFrame>,
        );

        expect(document.querySelector("[data-panel-mode='left']")).not.toBeNull();

        fireEvent.click(screen.getByRole("button", { name: "Unpin from left" }));
        expect(document.querySelector("[data-panel-mode='normal']")).not.toBeNull();
        expect(onPanelDockInline).toHaveBeenCalledTimes(1);

        fireEvent.click(screen.getByRole("button", { name: "Pin to left" }));
        expect(document.querySelector("[data-panel-mode='left']")).not.toBeNull();
        expect(onPanelDockLeft).toHaveBeenCalledTimes(1);
    });

    it("restores maximized panels via Escape with callbacks and ignores other keys", () => {
        const onPanelRestore = vi.fn();

        render(
            <PanelFrame title="Escape restore" maximizable callbacks={{ onPanelRestore }}>
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Maximize panel" }));
        fireEvent.keyDown(window, { key: "Enter" });
        expect(document.querySelector("[data-panel-mode='maximized']")).not.toBeNull();
        expect(onPanelRestore).not.toHaveBeenCalled();

        fireEvent.keyDown(window, { key: "Escape" });
        expect(document.querySelector("[data-panel-mode='normal']")).not.toBeNull();
        expect(onPanelRestore).toHaveBeenCalledWith("maximized");
    });

    it("cleans up pointer capture and reports dragged positions via onPanelMove", () => {
        Object.defineProperty(window, "innerWidth", { value: 800, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });
        const onPanelMove = vi.fn();

        render(
            <PanelFrame
                title="Move callbacks"
                floatable
                defaultPlacement="floating"
                defaultPosition={{ x: 50, y: 60 }}
                callbacks={{ onPanelMove }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const header = document.querySelector("[data-panel-header]") as HTMLElement;
        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const setPointerCapture = vi.fn();
        const hasPointerCapture = vi.fn(() => true);
        const releasePointerCapture = vi.fn();
        Object.defineProperty(header, "setPointerCapture", { value: setPointerCapture });
        Object.defineProperty(header, "hasPointerCapture", { value: hasPointerCapture });
        Object.defineProperty(header, "releasePointerCapture", { value: releasePointerCapture });

        fireEvent.pointerDown(header, { button: 2, clientX: 60, clientY: 70, pointerId: 1 });
        expect(frame.style.left).toBe("50px");
        expect(frame.style.top).toBe("60px");

        fireEvent.pointerDown(header, { button: 0, clientX: 60, clientY: 70, pointerId: 2 });
        fireEvent.pointerMove(header, { clientX: 120, clientY: 140, pointerId: 2 });
        fireEvent.pointerUp(header, { pointerId: 2 });

        expect(onPanelMove).toHaveBeenCalledWith({ x: 110, y: 130 });
        expect(setPointerCapture).toHaveBeenCalledWith(2);
        expect(hasPointerCapture).toHaveBeenCalledWith(2);
        expect(releasePointerCapture).toHaveBeenCalledWith(2);
    });

    it("fires restore callbacks when restoring panels from the dock", () => {
        const onPanelRestore = vi.fn();

        render(
            <PanelDockProvider>
                <PanelFrame
                    title="Dock restore"
                    minimizable
                    closeable
                    callbacks={{ onPanelRestore }}
                >
                    <div>Dock body</div>
                </PanelFrame>
            </PanelDockProvider>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Minimize panel" }));
        fireEvent.click(screen.getByRole("button", { name: "Restore Dock restore" }));
        expect(onPanelRestore).toHaveBeenLastCalledWith("minimized");

        fireEvent.click(screen.getByRole("button", { name: "Close panel" }));
        fireEvent.click(screen.getByRole("button", { name: "Restore Dock restore" }));
        expect(onPanelRestore).toHaveBeenLastCalledWith("closed");
        expect(screen.getByText("Dock body")).toBeTruthy();
    });
});

describe("Tier 1 primitives with panel prop", () => {
    it("renders zero extra DOM when panel prop is omitted", () => {
        const { container } = render(<Card data-testid="card">Hello</Card>);
        expect(container.firstElementChild?.getAttribute("data-testid")).toBe("card");
        expect(container.querySelector("[data-panel-header]")).toBeNull();
    });

    it.each([
        [
            "Card",
            <Card key="card" panel={{ minimizable: true, closeable: true }}>
                Card
            </Card>,
        ],
        [
            "Section",
            <Section key="section" panel={{ minimizable: true, closeable: true }}>
                Section
            </Section>,
        ],
        [
            "Container",
            <Container key="container" panel={{ minimizable: true, closeable: true }}>
                Container
            </Container>,
        ],
        [
            "Grid",
            <Grid key="grid" panel={{ minimizable: true, closeable: true }}>
                Grid
            </Grid>,
        ],
        [
            "Stack",
            <Stack key="stack" panel={{ minimizable: true, closeable: true }}>
                Stack
            </Stack>,
        ],
        [
            "Alert",
            <Alert key="alert" panel={{ minimizable: true, closeable: true }}>
                Alert
            </Alert>,
        ],
    ])("%s supports the opt-in panel prop", (_name, element) => {
        render(element);
        expect(screen.getByRole("button", { name: "Minimize panel" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Close panel" })).toBeTruthy();
    });
});

describe("Tier 2 & Tier 3 components with panel prop", () => {
    it.each([
        [
            "AspectRatio",
            <AspectRatio key="ar" panel={{ minimizable: true, closeable: true }}>
                <div>Media</div>
            </AspectRatio>,
        ],
        [
            "ScrollArea",
            <ScrollArea key="sa" panel={{ minimizable: true, closeable: true }}>
                <div>Scroll content</div>
            </ScrollArea>,
        ],
        ["Calendar", <Calendar key="cal" panel={{ minimizable: true, closeable: true }} />],
        [
            "Accordion",
            <Accordion
                key="acc"
                type="single"
                collapsible
                panel={{ minimizable: true, closeable: true }}
            >
                <AccordionItem value="a">
                    <AccordionTrigger>Item</AccordionTrigger>
                    <AccordionContent>Content</AccordionContent>
                </AccordionItem>
            </Accordion>,
        ],
        [
            "Tabs",
            <Tabs key="tabs" defaultValue="t1" panel={{ minimizable: true, closeable: true }}>
                <TabsList>
                    <TabsTrigger value="t1">Tab 1</TabsTrigger>
                </TabsList>
                <TabsContent value="t1">Tab body</TabsContent>
            </Tabs>,
        ],
        [
            "HeroSection",
            <HeroSection
                key="hero"
                heading="Hero"
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "FeatureSection",
            <FeatureSection
                key="feat"
                heading="Features"
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "CardGridSection",
            <CardGridSection
                key="cgrid"
                heading="Cards"
                panel={{ minimizable: true, closeable: true }}
            >
                <div>Item</div>
            </CardGridSection>,
        ],
        [
            "BlogGridSection",
            <BlogGridSection
                key="bgrid"
                heading="Blog"
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "TestimonialSection",
            <TestimonialSection
                key="testim"
                heading="Testimonials"
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "CTASection",
            <CTASection key="cta" heading="CTA" panel={{ minimizable: true, closeable: true }} />,
        ],
        [
            "BeverageHeroFeature",
            <BeverageHeroFeature
                key="bhero"
                heading="Beverage"
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "ProductSideScrollFeature",
            <ProductSideScrollFeature
                key="psscroll"
                items={[]}
                panel={{ minimizable: true, closeable: true }}
            />,
        ],
        [
            "ContactUsFeature",
            <ContactUsFeature key="cu" panel={{ minimizable: true, closeable: true }} />,
        ],
        ["ContactForm", <ContactForm key="cf" panel={{ minimizable: true, closeable: true }} />],
    ])("%s supports the opt-in panel prop", (_name, element) => {
        render(element);
        expect(screen.getByRole("button", { name: "Minimize panel" })).toBeTruthy();
        expect(screen.getByRole("button", { name: "Close panel" })).toBeTruthy();
    });

    it("keeps resizing opt-in and does not render handles for panel={true}", () => {
        render(
            <Card panel>
                <div>Body</div>
            </Card>,
        );
        expect(document.querySelectorAll("[data-panel-resize-handle]").length).toBe(0);
    });

    it("wraps Card when only fixed or resizable panel flags are set", async () => {
        const { unmount } = render(
            <Card panel={{ fixed: "left" }}>
                <div>Fixed body</div>
            </Card>,
        );
        expect(await screen.findByText("Fixed body")).toBeTruthy();
        await waitFor(() => {
            expect(document.querySelector('[data-panel-mode="left"]')).toBeTruthy();
        });
        unmount();

        render(
            <Card panel={{ resizable: true }}>
                <div>Resizable body</div>
            </Card>,
        );
        await waitFor(() => {
            expect(document.querySelectorAll("[data-panel-resize-handle]").length).toBeGreaterThan(
                0,
            );
        });
    });

    it("renders panel-enabled primitives via renderToString without Suspense abort errors", () => {
        const html = renderToString(
            <Card panel={{ closeable: true }}>
                <div>SSR body</div>
            </Card>,
        );

        expect(html).toContain("SSR body");
        expect(html).not.toContain("Switched to client rendering");
        expect(html).not.toContain("<!--$!-->");
    });

    it("renders one keyboard-focusable separator per adjustable axis by mode", () => {
        const { rerender } = render(
            <PanelFrame title="Inline" resizable>
                <div>Body</div>
            </PanelFrame>,
        );
        expect(screen.getByRole("separator", { name: "Resize Inline width" })).toBeTruthy();
        expect(screen.getByRole("separator", { name: "Resize Inline height" })).toBeTruthy();
        expect(document.querySelectorAll("[role='separator']").length).toBe(2);

        rerender(
            <PanelFrame key="docked" title="Docked" fixed="right" resizable>
                <div>Body</div>
            </PanelFrame>,
        );
        expect(screen.getByRole("separator", { name: "Resize Docked width" })).toBeTruthy();
        expect(screen.queryByRole("separator", { name: "Resize Docked height" })).toBeNull();
        expect(document.querySelectorAll("[role='separator']").length).toBe(1);

        rerender(
            <PanelFrame key="maximized" title="Maximized" maximizable defaultMaximized resizable>
                <div>Body</div>
            </PanelFrame>,
        );
        expect(document.querySelectorAll("[data-panel-resize-handle]").length).toBe(0);

        rerender(
            <PanelFrame key="minimized" title="Minimized" minimizable defaultMinimized resizable>
                <div>Body</div>
            </PanelFrame>,
        );
        expect(document.querySelectorAll("[data-panel-resize-handle]").length).toBe(0);
    });

    it("supports keyboard resizing with Arrow, Shift+Arrow, Home, End and invokes onPanelResize", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        render(
            <PanelFrame title="Inspector" resizable callbacks={{ onPanelResize }}>
                <div>Body</div>
            </PanelFrame>,
        );

        const widthSep = screen.getByRole("separator", { name: "Resize Inspector width" });
        const heightSep = screen.getByRole("separator", { name: "Resize Inspector height" });
        const frame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;

        fireEvent.keyDown(widthSep, { key: "ArrowRight" });
        expect(frame.style.width).toBe("336px");
        expect(onPanelResize).toHaveBeenLastCalledWith({ width: 336 });

        fireEvent.keyDown(widthSep, { key: "ArrowRight", shiftKey: true });
        expect(frame.style.width).toBe("384px");
        expect(onPanelResize).toHaveBeenLastCalledWith({ width: 384 });

        fireEvent.keyDown(widthSep, { key: "Home" });
        expect(frame.style.width).toBe("200px");

        fireEvent.keyDown(widthSep, { key: "End" });
        expect(frame.style.width).toBe("1000px");

        fireEvent.keyDown(heightSep, { key: "ArrowDown" });
        expect(frame.style.height).toBe("216px");
        expect(onPanelResize).toHaveBeenLastCalledWith({ width: 1000, height: 216 });
    });

    it("retains stored height across docked mode and persists on resize completion", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const key = "panel-resize-persist-test";
        window.localStorage.clear();

        render(
            <PanelFrame
                title="Dockable"
                fixed="right"
                defaultPlacement="normal"
                resizable
                persistenceKey={key}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;
        fireEvent.keyDown(screen.getByRole("separator", { name: "Resize Dockable width" }), {
            key: "ArrowRight",
        });
        fireEvent.keyDown(screen.getByRole("separator", { name: "Resize Dockable height" }), {
            key: "ArrowDown",
        });
        expect(frame.style.width).toBe("336px");
        expect(frame.style.height).toBe("216px");

        // Dock right: height is not applied while docked, but stored height is retained
        fireEvent.click(screen.getByRole("button", { name: "Pin to right" }));
        const dockedFrame = document.querySelector("[data-panel-mode='right']") as HTMLElement;
        expect(dockedFrame.style.width).toBe("336px");
        expect(dockedFrame.style.height).toBe("");

        // Unpin back to normal: height returns
        fireEvent.click(screen.getByRole("button", { name: "Unpin from right" }));
        const restoredFrame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;
        expect(restoredFrame.style.width).toBe("336px");
        expect(restoredFrame.style.height).toBe("216px");

        const saved = JSON.parse(window.localStorage.getItem(key) ?? "{}");
        expect(saved.size).toEqual({ width: 336, height: 216 });
    });

    it("supports pointer resizing and restores size on Escape cancellation", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        render(
            <PanelFrame
                title="Floating"
                floatable
                defaultPlacement="floating"
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const handle = document.querySelector("[data-panel-resize-handle='e']") as HTMLElement;

        fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 320, clientY: 100 });
        fireEvent.pointerMove(handle, { pointerId: 1, clientX: 420, clientY: 100 });
        expect(frame.style.width).toBe("420px");
        expect(onPanelResize).not.toHaveBeenCalled();

        // Escape cancels active resize gesture without calling onPanelResize
        fireEvent.keyDown(window, { key: "Escape" });
        expect(frame.style.width).toBe("");
        expect(onPanelResize).not.toHaveBeenCalled();

        // Complete a second drag
        fireEvent.pointerDown(handle, { button: 0, pointerId: 2, clientX: 320, clientY: 100 });
        fireEvent.pointerMove(handle, { pointerId: 2, clientX: 400, clientY: 100 });
        fireEvent.pointerUp(handle, { pointerId: 2, clientX: 400, clientY: 100 });
        expect(frame.style.width).toBe("400px");
        expect(onPanelResize).toHaveBeenCalledWith({ width: 400 });
    });

    it("prevents nested resizable panel gestures from bubbling to outer panel", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        const outerResize = vi.fn();
        const innerResize = vi.fn();

        render(
            <PanelFrame title="Outer" resizable callbacks={{ onPanelResize: outerResize }}>
                <PanelFrame title="Inner" resizable callbacks={{ onPanelResize: innerResize }}>
                    <div>Nested content</div>
                </PanelFrame>
            </PanelFrame>,
        );

        fireEvent.keyDown(screen.getByRole("separator", { name: "Resize Inner width" }), {
            key: "ArrowRight",
        });
        expect(innerResize).toHaveBeenCalledTimes(1);
        expect(outerResize).not.toHaveBeenCalled();
    });

    it("shows destructive Toast notification when async onPanelResize rejects", async () => {
        render(
            <PanelFrame
                title="Resize fail"
                resizable
                callbacks={{
                    onPanelResize: async () => {
                        throw new Error("Resize save failed");
                    },
                }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        fireEvent.keyDown(screen.getByRole("separator", { name: "Resize Resize fail width" }), {
            key: "ArrowRight",
        });

        expect(await screen.findByText("Panel action failed")).toBeTruthy();
        expect(screen.getByText("Resize save failed")).toBeTruthy();
    });

    it("clamps floating resize growth to viewport boundaries and anchors opposite edges", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 600, configurable: true });
        const onPanelResize = vi.fn();

        const { unmount } = render(
            <PanelFrame
                title="EastSouth"
                floatable
                defaultPlacement="floating"
                defaultPosition={{ x: 800, y: 400 }}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        let frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const seHandle = document.querySelector("[data-panel-resize-handle='se']") as HTMLElement;
        fireEvent.pointerDown(seHandle, { button: 0, pointerId: 1, clientX: 1000, clientY: 600 });
        fireEvent.pointerMove(seHandle, { pointerId: 1, clientX: 1400, clientY: 900 });
        fireEvent.pointerUp(seHandle, { pointerId: 1, clientX: 1400, clientY: 900 });
        // Mount clamp shifts x=800 to 680 (using fallback width 320); east/south stay within viewport
        const left = Number.parseInt(frame.style.left, 10);
        const top = Number.parseInt(frame.style.top, 10);
        const width = Number.parseInt(frame.style.width, 10);
        const height = Number.parseInt(frame.style.height, 10);
        expect(left + width).toBe(1000);
        expect(top + height).toBe(600);
        unmount();

        // West and north edges keep opposite edges anchored
        render(
            <PanelFrame
                title="WestNorth"
                floatable
                defaultPlacement="floating"
                defaultPosition={{ x: 300, y: 200 }}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );
        frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const nwHandle = document.querySelector("[data-panel-resize-handle='nw']") as HTMLElement;
        // default fallback size in jsdom is 320x200 -> rightEdge = 620, bottomEdge = 400
        fireEvent.pointerDown(nwHandle, { button: 0, pointerId: 2, clientX: 300, clientY: 200 });
        fireEvent.pointerMove(nwHandle, { pointerId: 2, clientX: -200, clientY: -200 });
        fireEvent.pointerUp(nwHandle, { pointerId: 2, clientX: -200, clientY: -200 });
        expect(frame.style.left).toBe("0px");
        expect(frame.style.top).toBe("0px");
        expect(frame.style.width).toBe("620px");
        expect(frame.style.height).toBe("400px");
    });

    it("re-clamps inline panel when parent shrinks and starts keyboard resize from displayed width", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        const observers: Array<ResizeObserverCallback> = [];
        const OriginalResizeObserver = globalThis.ResizeObserver;
        globalThis.ResizeObserver = class {
            constructor(cb: ResizeObserverCallback) {
                observers.push(cb);
            }
            observe() {}
            unobserve() {}
            disconnect() {}
        } as unknown as typeof ResizeObserver;

        try {
            render(
                <div data-testid="parent">
                    <PanelFrame title="InlineClamp" resizable callbacks={{ onPanelResize }}>
                        <div>Body</div>
                    </PanelFrame>
                </div>,
            );

            const frame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;
            const widthSep = screen.getByRole("separator", { name: "Resize InlineClamp width" });

            // Grow stored width to 600 via Shift+ArrowRight/End
            fireEvent.keyDown(widthSep, { key: "ArrowRight", shiftKey: true }); // 368
            fireEvent.keyDown(widthSep, { key: "ArrowRight", shiftKey: true }); // 416
            fireEvent.keyDown(widthSep, { key: "ArrowRight", shiftKey: true }); // 464
            fireEvent.keyDown(widthSep, { key: "ArrowRight", shiftKey: true }); // 512
            expect(frame.style.width).toBe("512px");

            // Parent shrinks to 400px without a window resize event
            act(() => {
                observers.forEach((cb) =>
                    cb(
                        [{ contentRect: { width: 400 } } as ResizeObserverEntry],
                        {} as ResizeObserver,
                    ),
                );
            });
            expect(frame.style.width).toBe("400px");

            // Keyboard ArrowLeft starts from displayed 400px -> 384px (not 496px)
            fireEvent.keyDown(widthSep, { key: "ArrowLeft" });
            expect(frame.style.width).toBe("384px");
            expect(onPanelResize).toHaveBeenLastCalledWith({ width: 384 });
        } finally {
            globalThis.ResizeObserver = OriginalResizeObserver;
        }
    });

    it("cancels an active resize gesture when mode or resizable flag changes", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        const { rerender } = render(
            <PanelFrame
                title="CancelOnMode"
                floatable
                maximizable
                defaultPlacement="floating"
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const handle = document.querySelector("[data-panel-resize-handle='e']") as HTMLElement;
        fireEvent.pointerDown(handle, { button: 0, pointerId: 1, clientX: 320, clientY: 100 });
        fireEvent.pointerMove(handle, { pointerId: 1, clientX: 460, clientY: 100 });
        expect(frame.style.width).toBe("460px");

        // Maximize during active drag -> cancels gesture
        rerender(
            <PanelFrame
                title="CancelOnMode"
                floatable
                maximizable
                defaultPlacement="floating"
                maximized
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        // Return from maximize -> stale 460px preview must be gone
        rerender(
            <PanelFrame
                title="CancelOnMode"
                floatable
                maximizable
                defaultPlacement="floating"
                maximized={false}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );
        const restored = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        expect(restored.style.width).toBe("");
        expect(onPanelResize).not.toHaveBeenCalled();
    });

    it("reverses keyboard width resize direction in RTL layouts", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        render(
            <div dir="rtl">
                <PanelFrame title="RtlPanel" resizable callbacks={{ onPanelResize }}>
                    <div>Body</div>
                </PanelFrame>
            </div>,
        );

        const frame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;
        const origGetComputedStyle = window.getComputedStyle;
        const spy = vi.spyOn(window, "getComputedStyle").mockImplementation((el) => {
            const style = origGetComputedStyle(el);
            if (el === frame) {
                return { ...style, direction: "rtl" } as CSSStyleDeclaration;
            }
            return style;
        });

        try {
            const widthSep = screen.getByRole("separator", { name: "Resize RtlPanel width" });
            // In RTL inline mode, ArrowLeft expands width from the inline-end (left) edge
            fireEvent.keyDown(widthSep, { key: "ArrowLeft" });
            expect(frame.style.width).toBe("336px");
            expect(onPanelResize).toHaveBeenLastCalledWith({ width: 336 });
        } finally {
            spy.mockRestore();
        }
    });

    it("commits final position when west/north pointerUp differs from last pointerMove and does not persist on move", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const key = "panel-west-north-pointerup-test";
        window.localStorage.clear();
        const setItemSpy = vi.spyOn(Storage.prototype, "setItem");

        try {
            render(
                <PanelFrame
                    title="WestNorthSync"
                    floatable
                    defaultPlacement="floating"
                    defaultPosition={{ x: 300, y: 200 }}
                    resizable
                    persistenceKey={key}
                >
                    <div>Body</div>
                </PanelFrame>,
            );

            setItemSpy.mockClear();
            const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
            const wHandle = document.querySelector("[data-panel-resize-handle='w']") as HTMLElement;

            // default fallback width is 320 -> rightEdge = 620
            fireEvent.pointerDown(wHandle, { button: 0, pointerId: 1, clientX: 300, clientY: 250 });
            fireEvent.pointerMove(wHandle, { pointerId: 1, clientX: 200, clientY: 250 });
            expect(frame.style.left).toBe("200px");
            expect(frame.style.width).toBe("420px");
            expect(setItemSpy).not.toHaveBeenCalled();

            // pointerUp lands at clientX=100 (different from last pointerMove)
            fireEvent.pointerUp(wHandle, { pointerId: 1, clientX: 100, clientY: 250 });
            expect(frame.style.left).toBe("100px");
            expect(frame.style.width).toBe("520px");
            expect(
                Number.parseInt(frame.style.left, 10) + Number.parseInt(frame.style.width, 10),
            ).toBe(620);
            expect(setItemSpy).toHaveBeenCalled();
        } finally {
            setItemSpy.mockRestore();
        }
    });

    it("restores original floating position when placement changes during a west/north resize", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        const { rerender } = render(
            <PanelFrame
                title="PlacementCancel"
                floatable
                placement="floating"
                defaultPosition={{ x: 300, y: 200 }}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        const frame = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        const nwHandle = document.querySelector("[data-panel-resize-handle='nw']") as HTMLElement;

        fireEvent.pointerDown(nwHandle, { button: 0, pointerId: 1, clientX: 300, clientY: 200 });
        fireEvent.pointerMove(nwHandle, { pointerId: 1, clientX: 150, clientY: 120 });
        expect(frame.style.left).toBe("150px");
        expect(frame.style.top).toBe("120px");

        // Switch placement to normal during active west/north resize
        rerender(
            <PanelFrame
                title="PlacementCancel"
                floatable
                placement="normal"
                defaultPosition={{ x: 300, y: 200 }}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );

        // Return to floating -> original position (300, 200) must be intact
        rerender(
            <PanelFrame
                title="PlacementCancel"
                floatable
                placement="floating"
                defaultPosition={{ x: 300, y: 200 }}
                resizable
                callbacks={{ onPanelResize }}
            >
                <div>Body</div>
            </PanelFrame>,
        );
        const restored = document.querySelector("[data-panel-mode='floating']") as HTMLElement;
        expect(restored.style.left).toBe("300px");
        expect(restored.style.top).toBe("200px");
        expect(restored.style.width).toBe("");
        expect(onPanelResize).not.toHaveBeenCalled();
    });

    it("constrains inline keyboard and pointer height resizing to parent height", () => {
        Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
        Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
        const onPanelResize = vi.fn();

        const observers: Array<ResizeObserverCallback> = [];
        const OriginalResizeObserver = globalThis.ResizeObserver;
        globalThis.ResizeObserver = class {
            constructor(cb: ResizeObserverCallback) {
                observers.push(cb);
            }
            observe() {}
            unobserve() {}
            disconnect() {}
        } as unknown as typeof ResizeObserver;

        try {
            render(
                <div data-testid="parent">
                    <PanelFrame title="InlineHeight" resizable callbacks={{ onPanelResize }}>
                        <div>Body</div>
                    </PanelFrame>
                </div>,
            );

            const frame = document.querySelector("[data-panel-mode='normal']") as HTMLElement;
            const heightSep = screen.getByRole("separator", {
                name: "Resize InlineHeight height",
            });

            act(() => {
                observers.forEach((cb) =>
                    cb(
                        [{ contentRect: { width: 600, height: 300 } } as ResizeObserverEntry],
                        {} as ResizeObserver,
                    ),
                );
            });

            fireEvent.keyDown(heightSep, { key: "End" });
            expect(frame.style.height).toBe("300px");
            expect(onPanelResize).toHaveBeenLastCalledWith({ height: 300 });

            const sHandle = document.querySelector("[data-panel-resize-handle='s']") as HTMLElement;
            fireEvent.pointerDown(sHandle, {
                button: 0,
                pointerId: 1,
                clientX: 100,
                clientY: 300,
            });
            fireEvent.pointerMove(sHandle, {
                pointerId: 1,
                clientX: 100,
                clientY: 650,
            });
            fireEvent.pointerUp(sHandle, {
                pointerId: 1,
                clientX: 100,
                clientY: 650,
            });
            expect(frame.style.height).toBe("300px");
        } finally {
            globalThis.ResizeObserver = OriginalResizeObserver;
        }
    });

    it("provides non-overlapping 24px pointer targets for resize handles", () => {
        render(
            <PanelFrame title="Targets" floatable defaultPlacement="floating" resizable>
                <div>Body</div>
            </PanelFrame>,
        );

        const widthHandle = document.querySelector("[data-panel-resize-handle='e']") as HTMLElement;
        expect(widthHandle.className).toContain("w-6");
        expect(widthHandle.className).toContain("top-3");
        expect(widthHandle.className).toContain("bottom-3");

        const bottomHandle = document.querySelector(
            "[data-panel-resize-handle='s']",
        ) as HTMLElement;
        expect(bottomHandle.className).toContain("h-6");
        expect(bottomHandle.className).toContain("start-3");
        expect(bottomHandle.className).toContain("end-3");

        for (const corner of ["ne", "nw", "se", "sw"]) {
            const cornerHandle = document.querySelector(
                `[data-panel-resize-handle='${corner}']`,
            ) as HTMLElement;
            expect(cornerHandle.className).toContain("h-6");
            expect(cornerHandle.className).toContain("w-6");
        }
    });
});
