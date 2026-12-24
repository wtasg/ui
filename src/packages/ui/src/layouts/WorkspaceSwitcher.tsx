"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Plus, Search } from "lucide-react";
import { cn } from "../utils/cn";
import { sanitizeImageSrc } from "../utils/url";
import { Avatar } from "../primitives/Avatar";
import { Badge } from "../primitives/Badge";
import { Input } from "../primitives/Input";
import { Popover, PopoverContent, PopoverTrigger } from "../components/Popover";

export interface WorkspaceOption {
    id: string;
    name: string;
    role?: string;
    logoUrl?: string;
    fallback?: string;
}

export interface WorkspaceSwitcherProps {
    /** Available workspaces/organizations. */
    workspaces: WorkspaceOption[];
    /** Currently active workspace ID. */
    activeWorkspaceId: string;
    /** Called when a user selects a workspace. */
    onSelectWorkspace: (workspace: WorkspaceOption) => void;
    /** Optional action callback for creating a new workspace. */
    onCreateWorkspace?: () => void;
    /** Label for the create action button. */
    createLabel?: string;
    /** Placeholder for the quick search input. */
    searchPlaceholder?: string;
    /** Accessible label for the trigger button. */
    ariaLabel?: string;
    /** Optional className for the trigger button. */
    className?: string;
}

/**
 * Accessible workspace/organization switcher built on `Popover` with sanitized
 * avatars, role badges, quick search filtering, and a create-workspace action.
 */
function WorkspaceSwitcher({
    workspaces,
    activeWorkspaceId,
    onSelectWorkspace,
    onCreateWorkspace,
    createLabel = "Create workspace",
    searchPlaceholder = "Search workspaces...",
    ariaLabel = "Switch workspace",
    className,
}: WorkspaceSwitcherProps) {
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState("");

    const activeWorkspace = workspaces.find((ws) => ws.id === activeWorkspaceId) ?? workspaces[0];

    const filtered = React.useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return workspaces;
        return workspaces.filter(
            (ws) =>
                ws.name.toLowerCase().includes(q) || (ws.role?.toLowerCase().includes(q) ?? false),
        );
    }, [query, workspaces]);

    const getInitials = (ws: WorkspaceOption) => ws.fallback ?? ws.name.slice(0, 2).toUpperCase();

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    aria-label={activeWorkspace ? undefined : ariaLabel}
                    className={cn(
                        "flex w-full items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-1.5 text-start text-sm transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                        className,
                    )}
                >
                    {activeWorkspace && (
                        <>
                            <span className="sr-only">{`${ariaLabel}, current:`}</span>{" "}
                            <span aria-hidden="true" className="shrink-0">
                                <Avatar
                                    size="xs"
                                    src={sanitizeImageSrc(activeWorkspace.logoUrl)}
                                    alt=""
                                    fallback={getInitials(activeWorkspace)}
                                />
                            </span>
                            <span className="min-w-0 flex-1 truncate font-semibold text-foreground">
                                {activeWorkspace.name}
                            </span>
                        </>
                    )}
                    <ChevronsUpDown
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
                    />
                </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="w-64 p-2">
                <div className="relative mb-2">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute start-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                    />
                    <Input
                        type="search"
                        inputSize="sm"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={searchPlaceholder}
                        aria-label={searchPlaceholder}
                        className="ps-8"
                    />
                </div>
                <ul aria-label="Workspaces" className="max-h-56 space-y-0.5 overflow-y-auto">
                    {filtered.length === 0 ? (
                        <li className="px-2 py-4 text-center text-xs text-muted-foreground">
                            No workspaces found.
                        </li>
                    ) : (
                        filtered.map((ws) => {
                            const isActive = ws.id === activeWorkspace?.id;
                            return (
                                <li key={ws.id}>
                                    <button
                                        type="button"
                                        aria-current={isActive ? "true" : undefined}
                                        onClick={() => {
                                            onSelectWorkspace(ws);
                                            setOpen(false);
                                            setQuery("");
                                        }}
                                        className={cn(
                                            "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-start text-sm transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                                            isActive && "bg-primary-50 dark:bg-primary-950/40",
                                        )}
                                    >
                                        <Avatar
                                            size="xs"
                                            src={sanitizeImageSrc(ws.logoUrl)}
                                            alt={ws.name}
                                            fallback={getInitials(ws)}
                                        />
                                        <span className="min-w-0 flex-1 truncate font-medium text-foreground">
                                            {ws.name}
                                        </span>
                                        {ws.role && (
                                            <Badge size="sm" variant="secondary">
                                                {ws.role}
                                            </Badge>
                                        )}
                                        {isActive && (
                                            <Check
                                                aria-hidden="true"
                                                className="h-3.5 w-3.5 shrink-0 text-primary-600"
                                            />
                                        )}
                                    </button>
                                </li>
                            );
                        })
                    )}
                </ul>
                {onCreateWorkspace && (
                    <div className="mt-2 border-t border-border pt-2">
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                onCreateWorkspace();
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium text-primary-700 transition-colors hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 dark:text-primary-300 dark:hover:bg-primary-950/40"
                        >
                            <Plus aria-hidden="true" className="h-4 w-4" />
                            <span>{createLabel}</span>
                        </button>
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
}

WorkspaceSwitcher.displayName = "WorkspaceSwitcher";

export { WorkspaceSwitcher };
