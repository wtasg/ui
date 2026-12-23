import * as React from "react";
import {
    Badge,
    Button,
    PanelWorkspace,
    createWorkspaceLayout,
    useWorkspaceLayout,
    type WorkspacePanelDefinition,
} from "@wtasnorg/ui";

const INITIAL_LAYOUT = createWorkspaceLayout({
    version: 1,
    slots: {
        left: ["explorer"],
        center: ["editor", "preview"],
        right: ["inspector"],
        bottom: ["terminal"],
    },
    horizontalSizes: [22, 56, 22],
    verticalSizes: [70, 30],
});

const FOCUS_LAYOUT = createWorkspaceLayout({
    version: 1,
    slots: {
        left: [],
        center: ["editor", "preview"],
        right: [],
        bottom: [],
    },
    closed: ["explorer", "inspector", "terminal"],
});

const ANALYTICS_LAYOUT = createWorkspaceLayout({
    version: 1,
    slots: {
        left: ["inspector"],
        center: ["preview"],
        right: ["explorer"],
        bottom: ["terminal", "editor"],
    },
    horizontalSizes: [25, 50, 25],
    verticalSizes: [65, 35],
});

const PANELS: WorkspacePanelDefinition[] = [
    {
        id: "explorer",
        title: "Explorer",
        content: (
            <div className="space-y-2 text-xs text-neutral-600">
                <p className="font-semibold text-neutral-900">Workspace files</p>
                <ul className="space-y-1 font-mono">
                    <li>components/SplitPane.tsx</li>
                    <li>components/PanelWorkspace.tsx</li>
                    <li>hooks/useWorkspaceLayout.ts</li>
                </ul>
            </div>
        ),
    },
    {
        id: "editor",
        title: "Editor",
        content: (
            <div className="space-y-3 text-sm text-neutral-700">
                <div className="flex items-center gap-2">
                    <Badge variant="success">Live</Badge>
                    <span className="font-medium text-neutral-900">Persistent layout engine</span>
                </div>
                <p className="text-xs leading-relaxed text-neutral-600">
                    Drag any panel tab onto another slot, resize splits with mouse or Arrow keys,
                    float panels, switch presets, undo/redo, or press{" "}
                    <kbd className="rounded border border-neutral-300 bg-neutral-100 px-1 py-0.5 font-mono text-[11px]">
                        Cmd/Ctrl+K
                    </kbd>{" "}
                    to open the Command Palette.
                </p>
            </div>
        ),
    },
    {
        id: "preview",
        title: "Preview",
        content: (
            <div className="space-y-2 text-xs text-neutral-600">
                <p className="font-semibold text-neutral-900">Preview canvas</p>
                <p>Interactive preview surface sharing the center tabbed slot with Editor.</p>
            </div>
        ),
    },
    {
        id: "inspector",
        title: "Inspector",
        content: (
            <div className="space-y-2 text-xs text-neutral-600">
                <p className="font-semibold text-neutral-900">Layout inspector</p>
                <p>
                    All slot assignments, split sizes, and floating coordinates are
                    JSON-serializable.
                </p>
            </div>
        ),
    },
    {
        id: "terminal",
        title: "Terminal",
        content: (
            <pre className="font-mono text-xs leading-relaxed text-emerald-700">
                $ npm run test{"\n"}✓ SplitPane.test.tsx{"\n"}✓ useWorkspaceLayout.test.ts{"\n"}✓
                PanelWorkspace.test.tsx
            </pre>
        ),
    },
];

export default function WorkspaceDemoPage() {
    const workspace = useWorkspaceLayout({
        defaultLayout: INITIAL_LAYOUT,
        persistenceKey: "wtasg-showcase-workspace-v1",
        presetsPersistenceKey: "wtasg-showcase-workspace-presets-v1",
        defaultPresets: [
            { id: "default", name: "Default", layout: INITIAL_LAYOUT },
            { id: "focus", name: "Focus", layout: FOCUS_LAYOUT },
            { id: "analytics", name: "Analytics", layout: ANALYTICS_LAYOUT },
        ],
    });
    const [jsonSnapshot, setJsonSnapshot] = React.useState<string | null>(null);

    return (
        <div className="space-y-6">
            <header className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                        Workspace layout engine
                    </p>
                    <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
                        PanelWorkspace &amp; SplitPane
                    </h1>
                    <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                        Persistent, keyboard-accessible split panes, drag-and-drop tabbed slots,
                        floating panels, named presets, undo/redo, and Command Palette integration.
                    </p>
                </div>
                <Button
                    size="sm"
                    priority="secondary"
                    onClick={() =>
                        setJsonSnapshot((prev) => (prev ? null : workspace.exportLayout()))
                    }
                >
                    {jsonSnapshot ? "Hide layout JSON" : "Inspect layout JSON"}
                </Button>
            </header>

            <div className="h-[36rem] w-full">
                <PanelWorkspace
                    panels={PANELS}
                    workspace={workspace}
                    ariaLabel="Showcase workspace playground"
                />
            </div>

            {jsonSnapshot && (
                <pre className="max-h-64 overflow-auto rounded-xl border border-neutral-800 bg-neutral-950 p-4 font-mono text-xs text-neutral-100">
                    {jsonSnapshot}
                </pre>
            )}
        </div>
    );
}
