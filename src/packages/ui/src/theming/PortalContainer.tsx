"use client";

import * as React from "react";

/**
 * `undefined` means no ThemeProvider is present; `null` means the provider's
 * portal host has not been attached yet.
 */
const ThemePortalContainerContext = React.createContext<HTMLElement | null | undefined>(undefined);

export function useThemePortalContainer(): HTMLElement | null | undefined {
    return React.useContext(ThemePortalContainerContext);
}

export interface ThemedPortalProps {
    /** Radix portal component to render into the provider-owned host. */
    portal: React.ElementType;
    container?: Element | DocumentFragment | null;
    children?: React.ReactNode;
    forceMount?: true;
}

/**
 * Renders Radix portal content inside the active ThemeProvider scope so
 * overlays inherit theme, contrast, and direction tokens.
 */
function ThemedPortal({ portal: Portal, container: containerProp, ...props }: ThemedPortalProps) {
    const providerContainer = useThemePortalContainer();
    const container = containerProp ?? providerContainer;

    if (container === null) {
        return null;
    }

    return <Portal container={container} {...props} />;
}
ThemedPortal.displayName = "ThemedPortal";

export { ThemePortalContainerContext, ThemedPortal };
