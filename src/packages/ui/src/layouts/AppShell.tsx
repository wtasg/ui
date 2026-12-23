"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { cn } from "../utils/cn";
import { IconButton } from "../primitives/Button";
import type { CommandPaletteItem } from "../components/CommandPalette";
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
    onToggleTheme?: () => void;
    extraItems?: CommandPaletteItem[];
}

/**
 * Helper that builds `CommandPaletteItem[]` from sidebar routes, workspaces,
 * theme toggle, and custom actions for zero-boilerplate `Cmd/Ctrl+K` wiring.
 */
export function createAppCommandItems({
    navGroups = [],
    workspaces = [],
    onSelectWorkspace,
    onToggleTheme,
    extraItems = [],
}: CreateAppCommandItemsOptions): CommandPaletteItem[] {
    const items: CommandPaletteItem[] = [];

    for (const group of navGroups) {
        for (const nav of group.items) {
            if (nav.disabled) continue;
            items.push({
                id: `nav-${group.id}-${nav.id}`,
                label: nav.label,
                group: group.label ?? "Navigation",
                icon: nav.icon,
                onSelect: nav.onSelect,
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
    skipLinkLabel = "Skip to main content",
    inspectorAriaLabel = "Inspector",
    className,
}: AppShellProps) {
    const mainId = React.useId();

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
                {(header || onOpenMobileNav) && (
                    <header className="sticky top-0 z-20 flex min-h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-surface px-4">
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
                    {inspector && (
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
        </div>
    );
}

AppShell.displayName = "AppShell";

export { AppShell };
