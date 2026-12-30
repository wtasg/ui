"use client";

import * as React from "react";
import { hasAnyPanelFlag } from "../hooks/usePanelState";
import type { PanelFrameConfig, PanelFrameProps } from "./PanelFrame";

type PanelFrameComponent = React.ComponentType<PanelFrameProps>;

let cachedPanelFrame: PanelFrameComponent | null = null;
let loadingPanelFrame: Promise<PanelFrameComponent> | null = null;

function loadPanelFrame(): Promise<PanelFrameComponent> {
    if (!loadingPanelFrame) {
        loadingPanelFrame = import("./PanelFrame")
            .then((mod) => {
                cachedPanelFrame = mod.PanelFrame;
                return mod.PanelFrame;
            })
            .catch((error: unknown) => {
                loadingPanelFrame = null;
                throw error;
            });
    }
    return loadingPanelFrame;
}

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

function PanelFrameBoundary({
    config,
    children,
}: {
    config: PanelFrameConfig;
    children: React.ReactElement;
}): React.ReactElement {
    const [PanelFrameImpl, setPanelFrameImpl] = React.useState<PanelFrameComponent | null>(
        () => cachedPanelFrame,
    );

    React.useEffect(() => {
        if (PanelFrameImpl) {
            return;
        }
        let active = true;
        void loadPanelFrame()
            .then((component) => {
                if (active) {
                    setPanelFrameImpl(() => component);
                }
            })
            .catch(() => {
                // Keep the unwrapped element rendered on transient chunk load failure;
                // loadingPanelFrame is cleared in loadPanelFrame() so a retry can succeed.
            });
        return () => {
            active = false;
        };
    }, [PanelFrameImpl]);

    if (!PanelFrameImpl) {
        return children;
    }

    return <PanelFrameImpl {...config}>{children}</PanelFrameImpl>;
}

/**
 * Helper to wrap an element in PanelFrame only when panel flags are enabled.
 * Dynamically loads PanelFrame on the client without Suspense so SSR via
 * `renderToString` succeeds and primitives accepting the optional `panel` prop
 * do not statically pull PanelFrame, Popover, Toast, or Floating UI.
 */
export function wrapWithPanelFrame(
    panel: PanelFrameConfig | boolean | undefined,
    element: React.ReactElement,
): React.ReactElement {
    const config = resolvePanelConfig(panel);
    if (!config || !hasAnyPanelFlag(config)) {
        return element;
    }
    if (cachedPanelFrame) {
        const PanelFrameImpl = cachedPanelFrame;
        return <PanelFrameImpl {...config}>{element}</PanelFrameImpl>;
    }
    return <PanelFrameBoundary config={config}>{element}</PanelFrameBoundary>;
}
