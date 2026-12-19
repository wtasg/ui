import * as React from "react";
import {
    Alert,
    AlertDescription,
    AlertTitle,
    Button,
    Calendar,
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Grid,
    PanelDockProvider,
    PanelFrame,
} from "@wtasnorg/ui";

export interface PanelsDemoPageProps {
    renderCodeBlock: (code: string, label: string) => React.ReactNode;
}

export default function PanelsDemoPage({ renderCodeBlock }: PanelsDemoPageProps) {
    const [cardClosed, setCardClosed] = React.useState(false);
    const [alertClosed, setAlertClosed] = React.useState(false);
    const [leftOpen, setLeftOpen] = React.useState(false);
    const [rightOpen, setRightOpen] = React.useState(false);

    const exampleCode = `<Card
  panel={{
    title: "Revenue",
    floatable: true,
    fixed: "right",
    maximizable: true,
    minimizable: true,
    closeable: true,
  }}
>
  <CardHeader>
    <CardTitle>$48,290</CardTitle>
    <CardDescription>Monthly recurring revenue</CardDescription>
  </CardHeader>
</Card>`;

    return (
        <PanelDockProvider>
            <div className="space-y-8 pb-16">
                <div className="space-y-3">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                        Live demo
                    </p>
                    <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
                        Panel flags playground
                    </h1>
                    <p className="max-w-3xl text-base leading-relaxed text-neutral-600">
                        Each container component independently accepts a{" "}
                        <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-sm">panel</code>{" "}
                        prop to enable floating, left/right fixed pinning, maximizing, minimizing,
                        and closing (hiding). Omit it for zero extra DOM or overhead.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <Button
                        size="sm"
                        priority={leftOpen ? "primary" : "secondary"}
                        onClick={() => setLeftOpen((prev) => !prev)}
                    >
                        {leftOpen ? "Hide left-fixed panel" : "Show left-fixed panel"}
                    </Button>
                    <Button
                        size="sm"
                        priority={rightOpen ? "primary" : "secondary"}
                        onClick={() => setRightOpen((prev) => !prev)}
                    >
                        {rightOpen ? "Hide right-fixed Calendar" : "Show right-fixed Calendar"}
                    </Button>
                    {cardClosed ? (
                        <Button size="sm" priority="tertiary" onClick={() => setCardClosed(false)}>
                            Restore closed Card
                        </Button>
                    ) : null}
                    {alertClosed ? (
                        <Button size="sm" priority="tertiary" onClick={() => setAlertClosed(false)}>
                            Restore closed Alert
                        </Button>
                    ) : null}
                </div>

                <Alert
                    variant="info"
                    panel={{
                        title: "Status Notice (minimizable + closeable)",
                        minimizable: true,
                        closeable: true,
                        closed: alertClosed,
                        onClosedChange: setAlertClosed,
                    }}
                >
                    <AlertTitle>Try the header controls</AlertTitle>
                    <AlertDescription>
                        Minimize collapses the body while keeping state mounted. Close hides the
                        component cleanly.
                    </AlertDescription>
                </Alert>

                <Grid cols={3} gap="default">
                    <Card
                        panel={{
                            title: "Floating Card (all flags)",
                            floatable: true,
                            maximizable: true,
                            minimizable: true,
                            closeable: true,
                            closed: cardClosed,
                            onClosedChange: setCardClosed,
                        }}
                        className="border-0 shadow-none"
                    >
                        <CardHeader>
                            <CardTitle>$48,290</CardTitle>
                            <CardDescription>Monthly recurring revenue</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600">
                            Click Float to detach and drag by the header bar, or press Escape to
                            exit maximize.
                        </CardContent>
                    </Card>

                    <Card className="h-full">
                        <CardHeader>
                            <CardTitle>Static Card</CardTitle>
                            <CardDescription>No panel prop</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-2 text-sm text-neutral-600">
                            Renders normally with zero toolbar chrome or extra wrapper elements.
                        </CardContent>
                    </Card>

                    <PanelFrame
                        title="Custom Block (PanelFrame)"
                        floatable
                        maximizable
                        minimizable
                        closeable
                        errorToastTitle="Failed to sync panel"
                        callbacks={{
                            onPanelMinimize: async () => {
                                throw new Error("Simulated server error (503) on minimize.");
                            },
                            onPanelClose: async () => {
                                throw new Error("Simulated server error (500) on close.");
                            },
                        }}
                    >
                        <div className="p-4 text-sm text-neutral-600">
                            Wrap any custom JSX directly with{" "}
                            <code className="rounded bg-neutral-100 px-1">PanelFrame</code>. Try
                            minimizing or closing this card to test async callback error toasts.
                        </div>
                    </PanelFrame>
                </Grid>

                {leftOpen ? (
                    <PanelFrame
                        title="Left-fixed rail"
                        fixed="left"
                        dockWidth={280}
                        minimizable
                        closeable
                        closed={!leftOpen}
                        onClosedChange={(next) => setLeftOpen(!next)}
                    >
                        <div className="space-y-2 p-4 text-sm text-neutral-600">
                            <p className="font-semibold text-neutral-900">Pinned left</p>
                            <p>
                                Toggle the pin button to dock inline, minimize to collapse, or close
                                to hide.
                            </p>
                        </div>
                    </PanelFrame>
                ) : null}

                {rightOpen ? (
                    <Calendar
                        panel={{
                            title: "Schedule (right-fixed)",
                            fixed: "right",
                            dockWidth: 320,
                            minimizable: true,
                            closeable: true,
                            closed: !rightOpen,
                            onClosedChange: (next) => setRightOpen(!next),
                        }}
                        className="mx-auto my-4"
                    />
                ) : null}

                {renderCodeBlock(exampleCode, "Per-instance panel prop example")}
            </div>
        </PanelDockProvider>
    );
}
