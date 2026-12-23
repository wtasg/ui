"use client";

import * as React from "react";
import { Menu, PanelRight } from "lucide-react";
import { cn } from "../utils/cn";
import { sanitizeLinkHref } from "../utils/url";
import { IconButton } from "../primitives/Button";
import { CommandPalette, type CommandPaletteItem } from "../components/CommandPalette";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../components/Sheet";
import type { SidebarNavGroup } from "./Sidebar";
import type { WorkspaceOption } from "./WorkspaceSwitcher";

export interface AppShellProps {
    /** Optional top header bar content. */
    header?: React.ReactNode;
    /** Optional left sidebar element (e.g., <Sidebar />). */
    sidebar?: React.ReactNode;
    /** Optional right inspector/panel aside slot. */
    inspector?: React.ReactNode;
    /** Optional footer or PanelDockTray slot. */
    footer?: React.ReactNode;
    /** Main application content. */
    children: React.ReactNode;
    /** Optional callback for opening mobile sidebar navigation. */
    onOpenMobileNav?: () => void;
    /** Optional CommandPalette items; enables global Cmd/Ctrl+K shortcut automatically. */
    commandItems?: CommandPaletteItem[];
    /** Controlled CommandPalette open state. */
    commandOpen?: boolean;
    /** Callback invoked when CommandPalette open state changes. */
    onCommandOpenChange?: (open: boolean) => void;
    /** Label for the skip-to-content link. */
    skipLinkLabel?: string;
    /** Accessible label for the inspector aside landmark. */
    inspectorAriaLabel?: string;
    /** Optional className on the outer shell container. */
    className?: string;
}

export interface CreateAppCommandItemsOptions {
    navGroups?: SidebarNavGroup[];
    workspaces?: WorkspaceOption[];
    onSelectWorkspace?: (workspace: WorkspaceOption) => void;
    onNavigate?: (href: string) => void;
    onToggleTheme?: () => void;
    extraItems?: CommandPaletteItem[];
}

/**
 * Helper that builds `CommandPaletteItem[]` from sidebar routes (supporting
 * both `onSelect` and sanitized `href` links), workspaces, theme toggle, and
 * custom actions for zero-boilerplate `Cmd/Ctrl+K` wiring.
 */
export function createAppCommandItems({
    navGroups = [],
    workspaces = [],
    onSelectWorkspace,
    onNavigate,
    onToggleTheme,
    extraItems = [],
}: CreateAppCommandItemsOptions): CommandPaletteItem[] {
    const items: CommandPaletteItem[] = [];

    for (const group of navGroups) {
        for (const nav of group.items) {
            if (nav.disabled) continue;
            const safeHref = sanitizeLinkHref(nav.href);
            if (!nav.onSelect && !safeHref) continue;

            const handleSelect = () => {
                nav.onSelect?.();
                if (safeHref) {
                    if (onNavigate) {
                        onNavigate(safeHref);
                    } else if (typeof window !== "undefined") {
                        window.location.assign(safeHref);
                    }
                }
            };

            items.push({
                id: `nav-${group.id}-${nav.id}`,
                label: nav.label,
                group: group.label ?? "Navigation",
                icon: nav.icon,
                onSelect: handleSelect,
            });
        }
    }

    if (onSelectWorkspace) {
        for (const ws of workspaces) {
            items.push({
                id: `workspace-${ws.id}`,
                label: `Switch workspace: ${ws.name}`,
                group: "Workspaces",
                keywords: ["workspace", "org", ws.name],
                onSelect: () => onSelectWorkspace(ws),
            });
        }
    }

    if (onToggleTheme) {
        items.push({
            id: "theme-toggle",
            label: "Toggle color theme",
            group: "Preferences",
            keywords: ["dark", "light", "theme"],
            onSelect: onToggleTheme,
        });
    }

    return [...items, ...extraItems];
}

/**
 * Authenticated application shell providing skip-to-content navigation,
 * semantic landmarks (`header`, `main`, `aside`), collapsible sidebar slot,
 * optional inspector rail, and optional footer/dock slot.
 */
function AppShell({
    header,
    sidebar,
    inspector,
    footer,
    children,
    onOpenMobileNav,
    commandItems,
    commandOpen: controlledCommandOpen,
    onCommandOpenChange,
    skipLinkLabel = "Skip to main content",
    inspectorAriaLabel = "Inspector",
    className,
}: AppShellProps) {
    const mainId = React.useId();
    const [inspectorOpen, setInspectorOpen] = React.useState(false);
    const [uncontrolledCommandOpen, setUncontrolledCommandOpen] = React.useState(false);

    const hasCommandPalette = Boolean(commandItems && commandItems.length > 0);
    const commandOpen = controlledCommandOpen ?? uncontrolledCommandOpen;
    const setCommandOpen = React.useCallback(
        (open: boolean) => {
            if (controlledCommandOpen === undefined) {
                setUncontrolledCommandOpen(open);
            }
            onCommandOpenChange?.(open);
        },
        [controlledCommandOpen, onCommandOpenChange],
    );

    // Global Cmd/Ctrl+K shortcut when commandItems are registered.
    React.useEffect(() => {
        if (!hasCommandPalette) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setCommandOpen(!commandOpen);
            }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [commandOpen, hasCommandPalette, setCommandOpen]);

    return (
        <div
            data-app-shell=""
            className={cn(
                "flex min-h-screen w-full bg-surface-muted/30 text-foreground",
                className,
            )}
        >
            <a
                href={`#${mainId}`}
                className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary-600 focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
                {skipLinkLabel}
            </a>

            {sidebar}

            <div className="flex min-w-0 flex-1 flex-col">
                {(header || onOpenMobileNav || inspector) && (
                    <header
                        className={cn(
                            "sticky top-0 z-20 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4",
                            !header && !onOpenMobileNav && "xl:hidden",
                        )}
                    >
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                            {onOpenMobileNav && (
                                <IconButton
                                    ariaLabel="Open navigation menu"
                                    size="sm"
                                    priority="ghost"
                                    className="lg:hidden"
                                    icon={<Menu className="h-4 w-4" />}
                                    onClick={onOpenMobileNav}
                                />
                            )}
                            {header}
                        </div>
                        {inspector && (
                            <IconButton
                                ariaLabel={`Toggle ${inspectorAriaLabel}`}
                                size="sm"
                                priority="ghost"
                                className="xl:hidden"
                                icon={<PanelRight className="h-4 w-4 rtl:rotate-180" />}
                                onClick={() => setInspectorOpen(true)}
                            />
                        )}
                    </header>
                )}

                <div className="flex min-h-0 flex-1">
                    <main
                        id={mainId}
                        tabIndex={-1}
                        className="min-w-0 flex-1 p-4 focus:outline-none sm:p-6"
                    >
                        {children}
                    </main>
                    {inspector && !inspectorOpen && (
                        <aside
                            aria-label={inspectorAriaLabel}
                            className="hidden w-72 shrink-0 border-s border-border bg-surface p-4 xl:block"
                        >
                            {inspector}
                        </aside>
                    )}
                </div>

                {footer && (
                    <footer className="shrink-0 border-t border-border bg-surface">{footer}</footer>
                )}
            </div>

            {inspector && (
                <Sheet open={inspectorOpen} onOpenChange={setInspectorOpen}>
                    <SheetContent side="right" className="w-80 max-w-[85vw]">
                        <SheetTitle className="mb-3">{inspectorAriaLabel}</SheetTitle>
                        <SheetDescription className="sr-only">
                            {inspectorAriaLabel} panel
                        </SheetDescription>
                        {inspector}
                    </SheetContent>
                </Sheet>
            )}

            {hasCommandPalette && commandItems && (
                <CommandPalette
                    open={commandOpen}
                    onOpenChange={setCommandOpen}
                    items={commandItems}
                />
            )}
        </div>
    );
}

AppShell.displayName = "AppShell";

export { AppShell };
