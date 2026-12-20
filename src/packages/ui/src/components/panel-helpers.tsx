"use client";

import * as React from "react";
import { hasAnyPanelFlag } from "../hooks/usePanelState";
import type { PanelFrameConfig } from "./PanelFrame";

const LazyPanelFrame = React.lazy(async () => {
    const mod = await import("./PanelFrame");
    return { default: mod.PanelFrame };
});

export function resolvePanelConfig(
    panel?: PanelFrameConfig | boolean,
): PanelFrameConfig | undefined {
    if (!panel) return undefined;
    if (panel === true) {
        return {
            floatable: true,
            maximizable: true,
            minimizable: true,
            closeable: true,
        };
    }
    return panel;
}

/**
 * Helper to wrap an element in PanelFrame only when panel flags are enabled.
 * Lazy-loads PanelFrame (and its Toast/icon dependencies) behind the feature flag.
 */
export function wrapWithPanelFrame(
    panel: PanelFrameConfig | boolean | undefined,
    element: React.ReactElement,
): React.ReactElement {
    const config = resolvePanelConfig(panel);
    if (!config || !hasAnyPanelFlag(config)) {
        return element;
    }
    return (
        <React.Suspense fallback={element}>
            <LazyPanelFrame {...config}>{element}</LazyPanelFrame>
        </React.Suspense>
    );
}
