"use client";

import * as React from "react";
import { DirectionProvider } from "@radix-ui/react-direction";
import { cn } from "../utils/cn";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ThemePortalContainerContext } from "./PortalContainer";

export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";
export type Contrast = "normal" | "high";
export type Direction = "ltr" | "rtl";

export interface ThemeProviderProps extends React.HTMLAttributes<HTMLDivElement> {
    children?: React.ReactNode;
    theme?: Theme;
    defaultTheme?: Theme;
    onThemeChange?: (theme: Theme) => void;
    contrast?: Contrast;
    defaultContrast?: Contrast;
    onContrastChange?: (contrast: Contrast) => void;
    direction?: Direction;
    defaultDirection?: Direction;
    onDirectionChange?: (direction: Direction) => void;
}

export interface ThemeContextValue {
    theme: Theme;
    resolvedTheme: ResolvedTheme;
    contrast: Contrast;
    direction: Direction;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    setContrast: (contrast: Contrast) => void;
    setDirection: (direction: Direction) => void;
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null);

function useControllableState<T>(options: {
    value: T | undefined;
    defaultValue: T;
    onChange?: (value: T) => void;
}) {
    const { value, defaultValue, onChange } = options;
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const currentValue = value ?? internalValue;
    const setValue = React.useCallback(
        (nextValue: T) => {
            if (value === undefined) {
                setInternalValue(nextValue);
            }
            onChange?.(nextValue);
        },
        [onChange, value],
    );

    return [currentValue, setValue] as const;
}

/**
 * Provides semantic theme, contrast, and text-direction state to descendants.
 * Applies `data-theme`, `data-contrast`, and `dir` to its wrapper element and
 * feeds the Radix direction context used by overlay and navigation primitives.
 */
const ThemeProvider = React.forwardRef<HTMLDivElement, ThemeProviderProps>(
    (
        {
            children,
            className,
            theme,
            defaultTheme = "system",
            onThemeChange,
            contrast,
            defaultContrast = "normal",
            onContrastChange,
            direction,
            defaultDirection = "ltr",
            onDirectionChange,
            ...props
        },
        ref,
    ) => {
        const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
        const [portalContainer, setPortalContainer] = React.useState<HTMLDivElement | null>(null);
        const [currentTheme, setTheme] = useControllableState({
            value: theme,
            defaultValue: defaultTheme,
            onChange: onThemeChange,
        });
        const [currentContrast, setContrast] = useControllableState({
            value: contrast,
            defaultValue: defaultContrast,
            onChange: onContrastChange,
        });
        const [currentDirection, setDirection] = useControllableState({
            value: direction,
            defaultValue: defaultDirection,
            onChange: onDirectionChange,
        });

        const resolvedTheme: ResolvedTheme =
            currentTheme === "system" ? (prefersDark ? "dark" : "light") : currentTheme;

        const toggleTheme = React.useCallback(() => {
            setTheme(resolvedTheme === "dark" ? "light" : "dark");
        }, [resolvedTheme, setTheme]);

        const value = React.useMemo<ThemeContextValue>(
            () => ({
                theme: currentTheme,
                resolvedTheme,
                contrast: currentContrast,
                direction: currentDirection,
                setTheme,
                toggleTheme,
                setContrast,
                setDirection,
            }),
            [
                currentContrast,
                currentDirection,
                currentTheme,
                resolvedTheme,
                setContrast,
                setDirection,
                setTheme,
                toggleTheme,
            ],
        );

        return (
            <ThemeContext.Provider value={value}>
                <DirectionProvider dir={currentDirection}>
                    <div
                        ref={ref}
                        className={cn("bg-background text-foreground", className)}
                        data-theme={resolvedTheme}
                        data-contrast={currentContrast}
                        dir={currentDirection}
                        {...props}
                    >
                        <ThemePortalContainerContext.Provider value={portalContainer}>
                            {children}
                            <div
                                ref={setPortalContainer}
                                className="contents"
                                data-ui-portal-container=""
                            />
                        </ThemePortalContainerContext.Provider>
                    </div>
                </DirectionProvider>
            </ThemeContext.Provider>
        );
    },
);
ThemeProvider.displayName = "ThemeProvider";

/**
 * Returns the active theme, contrast, direction, and update helpers.
 */
function useTheme(): ThemeContextValue {
    const context = React.useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}

export { ThemeProvider, useTheme };
