"use client";

import * as React from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useDirection } from "@radix-ui/react-direction";
import { cn } from "../utils/cn";
import { getSafeLinkRel, sanitizeLinkHref } from "../utils/url";
import { Badge } from "../primitives/Badge";
import { IconButton } from "../primitives/Button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "../components/Sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../components/Tooltip";

export interface SidebarNavItem {
    id: string;
    label: string;
    href?: string;
    target?: string;
    rel?: string;
    icon?: React.ReactNode;
    badge?: React.ReactNode;
    active?: boolean;
    disabled?: boolean;
    onSelect?: () => void;
}

export interface SidebarNavGroup {
    id: string;
    label?: string;
    items: SidebarNavItem[];
}

export interface SidebarProps {
    /** Grouped navigation items. */
    groups: SidebarNavGroup[];
    /** Optional header slot (e.g., logo or WorkspaceSwitcher). */
    header?: React.ReactNode;
    /** Optional footer slot (e.g., user profile or billing link). */
    footer?: React.ReactNode;
    /** Controlled collapsed (icon-only rail) state for desktop. */
    collapsed?: boolean;
    /** Initial collapsed state when uncontrolled. */
    defaultCollapsed?: boolean;
    /** Callback invoked when collapsed state changes. */
    onCollapsedChange?: (collapsed: boolean) => void;
    /** Optional localStorage key to persist desktop collapsed state. */
    persistenceKey?: string;
    /** Show collapse/expand toggle button in sidebar. Defaults to true. */
    showCollapseToggle?: boolean;
    /** Controlled mobile drawer open state. */
    mobileOpen?: boolean;
    /** Callback invoked when mobile drawer open state changes. */
    onMobileOpenChange?: (open: boolean) => void;
    /** Accessible label for the navigation landmark. */
    ariaLabel?: string;
    /** Extra className for the desktop sidebar container. */
    className?: string;
}

function SidebarNavContent({
    groups,
    collapsed,
    header,
    footer,
    showCollapseToggle,
    onToggleCollapse,
    onNavigate,
    ariaLabel,
}: {
    groups: SidebarNavGroup[];
    collapsed: boolean;
    header?: React.ReactNode;
    footer?: React.ReactNode;
    showCollapseToggle: boolean;
    onToggleCollapse?: () => void;
    onNavigate?: () => void;
    ariaLabel: string;
}) {
    const direction = useDirection();
    const tooltipSide = direction === "rtl" ? "left" : "right";

    return (
        <TooltipProvider delayDuration={150}>
            <div className="flex h-full min-h-0 flex-col">
                {(header || showCollapseToggle) && (
                    <div
                        className={cn(
                            "flex shrink-0 items-center gap-2 border-b border-border px-3 py-2.5",
                            collapsed ? "justify-center" : "justify-between",
                        )}
                    >
                        {!collapsed && header ? (
                            <div className="min-w-0 flex-1">{header}</div>
                        ) : null}
                        {showCollapseToggle && onToggleCollapse && (
                            <IconButton
                                ariaLabel={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                                size="xs"
                                priority="ghost"
                                icon={
                                    collapsed ? (
                                        <PanelLeftOpen className="h-4 w-4 rtl:rotate-180" />
                                    ) : (
                                        <PanelLeftClose className="h-4 w-4 rtl:rotate-180" />
                                    )
                                }
                                onClick={onToggleCollapse}
                            />
                        )}
                    </div>
                )}

                <nav aria-label={ariaLabel} className="flex-1 overflow-y-auto px-2 py-3">
                    <div className="space-y-4">
                        {groups.map((group) => (
                            <div key={group.id} className="space-y-1">
                                {group.label && !collapsed && (
                                    <div className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                                        {group.label}
                                    </div>
                                )}
                                <ul className="space-y-0.5">
                                    {group.items.map((item) => {
                                        const safeHref = sanitizeLinkHref(item.href);
                                        const safeRel = safeHref
                                            ? getSafeLinkRel(item.target, item.rel)
                                            : undefined;

                                        const itemClasses = cn(
                                            "flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                                            collapsed && "justify-center px-2",
                                            item.active
                                                ? "bg-primary-50 text-primary-700 dark:bg-primary-950/50 dark:text-primary-300"
                                                : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
                                            item.disabled && "pointer-events-none opacity-50",
                                        );

                                        const content = (
                                            <>
                                                {item.icon ? (
                                                    <span aria-hidden="true" className="shrink-0">
                                                        {item.icon}
                                                    </span>
                                                ) : null}
                                                {!collapsed && (
                                                    <>
                                                        <span className="min-w-0 flex-1 truncate text-start">
                                                            {item.label}
                                                        </span>
                                                        {item.badge !== undefined && (
                                                            <Badge
                                                                size="sm"
                                                                variant={
                                                                    item.active
                                                                        ? "default"
                                                                        : "secondary"
                                                                }
                                                            >
                                                                {item.badge}
                                                            </Badge>
                                                        )}
                                                    </>
                                                )}
                                            </>
                                        );

                                        const node = safeHref ? (
                                            <a
                                                href={item.disabled ? undefined : safeHref}
                                                target={item.target}
                                                rel={safeRel}
                                                aria-current={item.active ? "page" : undefined}
                                                aria-disabled={item.disabled || undefined}
                                                aria-label={collapsed ? item.label : undefined}
                                                onClick={() => {
                                                    if (item.disabled) return;
                                                    item.onSelect?.();
                                                    onNavigate?.();
                                                }}
                                                className={itemClasses}
                                            >
                                                {content}
                                            </a>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={item.disabled}
                                                aria-current={item.active ? "page" : undefined}
                                                aria-label={collapsed ? item.label : undefined}
                                                onClick={() => {
                                                    if (item.disabled) return;
                                                    item.onSelect?.();
                                                    onNavigate?.();
                                                }}
                                                className={itemClasses}
                                            >
                                                {content}
                                            </button>
                                        );

                                        return (
                                            <li key={item.id}>
                                                {collapsed ? (
                                                    <Tooltip>
                                                        <TooltipTrigger asChild>
                                                            {node}
                                                        </TooltipTrigger>
                                                        <TooltipContent side={tooltipSide}>
                                                            {item.label}
                                                        </TooltipContent>
                                                    </Tooltip>
                                                ) : (
                                                    node
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        ))}
                    </div>
                </nav>

                {footer && (
                    <div
                        className={cn(
                            "shrink-0 border-t border-border p-3",
                            collapsed && "flex justify-center px-2",
                        )}
                    >
                        {footer}
                    </div>
                )}
            </div>
        </TooltipProvider>
    );
}

/**
 * Collapsible application navigation sidebar supporting nested groups, active
 * indicators, badges, desktop icon-rail tooltips, persistence, RTL logical
 * positioning, and a mobile Sheet drawer fallback.
 */
function Sidebar({
    groups,
    header,
    footer,
    collapsed: controlledCollapsed,
    defaultCollapsed = false,
    onCollapsedChange,
    persistenceKey,
    showCollapseToggle = true,
    mobileOpen = false,
    onMobileOpenChange,
    ariaLabel = "Primary navigation",
    className,
}: SidebarProps) {
    const [uncontrolledCollapsed, setUncontrolledCollapsed] = React.useState(defaultCollapsed);
    const [rehydratedKey, setRehydratedKey] = React.useState<string | undefined>(undefined);

    React.useEffect(() => {
        if (!persistenceKey || typeof window === "undefined") {
            setRehydratedKey(undefined);
            return;
        }
        try {
            const raw = window.localStorage.getItem(persistenceKey);
            if (raw === "true" || raw === "false") {
                if (controlledCollapsed === undefined) {
                    setUncontrolledCollapsed(raw === "true");
                }
            }
        } catch {
            // Ignore storage errors.
        }
        setRehydratedKey(persistenceKey);
    }, [controlledCollapsed, persistenceKey]);

    const collapsed = controlledCollapsed ?? uncontrolledCollapsed;

    React.useEffect(() => {
        if (!persistenceKey || rehydratedKey !== persistenceKey || typeof window === "undefined") {
            return;
        }
        try {
            window.localStorage.setItem(persistenceKey, String(collapsed));
        } catch {
            // Ignore storage errors.
        }
    }, [collapsed, persistenceKey, rehydratedKey]);

    const toggleCollapse = React.useCallback(() => {
        const next = !collapsed;
        if (controlledCollapsed === undefined) {
            setUncontrolledCollapsed(next);
        }
        onCollapsedChange?.(next);
    }, [collapsed, controlledCollapsed, onCollapsedChange]);

    return (
        <>
            {/* Desktop sidebar */}
            <aside
                data-sidebar=""
                data-collapsed={collapsed ? "true" : "false"}
                className={cn(
                    "hidden shrink-0 border-e border-border bg-surface lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col",
                    (!persistenceKey || rehydratedKey === persistenceKey) &&
                        "transition-[width] duration-200 motion-reduce:transition-none",
                    collapsed ? "w-16" : "w-64",
                    className,
                )}
            >
                <SidebarNavContent
                    groups={groups}
                    collapsed={collapsed}
                    header={header}
                    footer={footer}
                    showCollapseToggle={showCollapseToggle}
                    onToggleCollapse={toggleCollapse}
                    ariaLabel={ariaLabel}
                />
            </aside>

            {/* Mobile drawer fallback */}
            <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
                <SheetContent side="left" className="w-72 max-w-[85vw] p-0">
                    <SheetTitle className="sr-only">{ariaLabel}</SheetTitle>
                    <SheetDescription className="sr-only">
                        Navigation menu drawer
                    </SheetDescription>
                    <SidebarNavContent
                        groups={groups}
                        collapsed={false}
                        header={header}
                        footer={footer}
                        showCollapseToggle={false}
                        onNavigate={() => onMobileOpenChange?.(false)}
                        ariaLabel={ariaLabel}
                    />
                </SheetContent>
            </Sheet>
        </>
    );
}

Sidebar.displayName = "Sidebar";

export { Sidebar };
