"use client";

import * as React from "react";
import type { PanelFrameConfig } from "./PanelFrame";

const LazyPanelFrame = React.lazy(() =>
    import("./PanelFrame").then((mod) => ({ default: mod.PanelFrame })),
);

function hasAnyFlag(config: PanelFrameConfig): boolean {
    return Boolean(
        config.floatable ||
        config.leftFixed ||
        config.rightFixed ||
        config.maximizable ||
        config.minimizable ||
        config.closeable,
    );
}

/**
 * Helper to wrap an element in PanelFrame only when panel flags are enabled.
 * Lazily loads PanelFrame so primitives accepting the optional `panel` prop
 * do not pull PanelFrame, Popover, Toast, or Floating UI into consumer bundles.
 */
export function wrapWithPanelFrame(
    panel: PanelFrameConfig | boolean | undefined,
    element: React.ReactElement,
): React.ReactElement {
    if (!panel) {
        return element;
    }
    const config: PanelFrameConfig =
        panel === true
            ? { floatable: true, maximizable: true, minimizable: true, closeable: true }
            : panel;
    if (!hasAnyFlag(config)) {
        return element;
    }
    return (
        <React.Suspense fallback={element}>
            <LazyPanelFrame {...config}>{element}</LazyPanelFrame>
        </React.Suspense>
    );
}
