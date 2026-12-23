"use client";

import * as React from "react";
import { Bell, CheckCheck } from "lucide-react";
import { cn } from "../utils/cn";
import { getSafeLinkRel, sanitizeLinkHref } from "../utils/url";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { EmptyState } from "../primitives/EmptyState";
import { Popover, PopoverContent, PopoverTrigger } from "../components/Popover";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/Tabs";

export interface NotificationItem {
    id: string;
    title: string;
    description?: string;
    timestamp: string;
    read?: boolean;
    href?: string;
    target?: string;
    rel?: string;
}

export interface NotificationCenterProps {
    /** Notification entries to render. */
    notifications: NotificationItem[];
    /** Called when a user marks a single notification as read. */
    onMarkAsRead?: (id: string) => void;
    /** Called when a user marks all notifications as read. */
    onMarkAllRead?: () => void;
    /** Optional empty state title. */
    emptyTitle?: string;
    /** Accessible label for the bell trigger button. */
    ariaLabel?: string;
    /** Extra className for the trigger button. */
    className?: string;
}

/**
 * Accessible popover notification center with unread badge, All/Unread tabs,
 * mark-as-read and mark-all-read actions, EmptyState fallback, and sanitized
 * notification links.
 */
function NotificationCenter({
    notifications,
    onMarkAsRead,
    onMarkAllRead,
    emptyTitle = "You're all caught up",
    ariaLabel = "Notifications",
    className,
}: NotificationCenterProps) {
    const [open, setOpen] = React.useState(false);
    const unreadItems = React.useMemo(
        () => notifications.filter((item) => !item.read),
        [notifications],
    );
    const unreadCount = unreadItems.length;

    const renderList = (items: NotificationItem[]) => {
        if (items.length === 0) {
            return (
                <EmptyState
                    size="sm"
                    title={emptyTitle}
                    description="No notifications to display."
                    className="py-6"
                />
            );
        }

        return (
            <ul className="max-h-72 divide-y divide-border overflow-y-auto">
                {items.map((item) => {
                    const safeHref = sanitizeLinkHref(item.href);
                    const safeRel = safeHref ? getSafeLinkRel(item.target, item.rel) : undefined;

                    return (
                        <li
                            key={item.id}
                            className={cn(
                                "flex items-start justify-between gap-2 px-3 py-2.5 text-sm",
                                !item.read && "bg-primary-50/50 dark:bg-primary-950/20",
                            )}
                        >
                            <div className="min-w-0 flex-1 space-y-0.5">
                                {safeHref ? (
                                    <a
                                        href={safeHref}
                                        target={item.target}
                                        rel={safeRel}
                                        className="font-medium text-foreground hover:text-primary-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                                    >
                                        {item.title}
                                    </a>
                                ) : (
                                    <p className="font-medium text-foreground">{item.title}</p>
                                )}
                                {item.description && (
                                    <p className="text-xs text-muted-foreground">
                                        {item.description}
                                    </p>
                                )}
                                <p className="text-[11px] text-muted-foreground">
                                    {item.timestamp}
                                </p>
                            </div>
                            {!item.read && onMarkAsRead && (
                                <Button
                                    size="xs"
                                    priority="ghost"
                                    onClick={() => onMarkAsRead(item.id)}
                                >
                                    Mark read
                                </Button>
                            )}
                        </li>
                    );
                })}
            </ul>
        );
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    aria-label={
                        unreadCount > 0 ? `${ariaLabel} (${unreadCount} unread)` : ariaLabel
                    }
                    className={cn(
                        "relative inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
                        className,
                    )}
                >
                    <Bell aria-hidden="true" className="h-4 w-4" />
                    {unreadCount > 0 && (
                        <Badge
                            size="sm"
                            variant="destructive"
                            className="absolute -end-1.5 -top-1.5 h-5 min-w-5 justify-center px-1 text-[10px]"
                        >
                            {unreadCount}
                        </Badge>
                    )}
                </button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-80 p-0">
                <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
                    <h2 className="text-sm font-semibold text-foreground">Notifications</h2>
                    {unreadCount > 0 && onMarkAllRead && (
                        <Button size="xs" priority="ghost" onClick={onMarkAllRead}>
                            <CheckCheck aria-hidden="true" className="me-1 h-3.5 w-3.5" />
                            Mark all read
                        </Button>
                    )}
                </div>
                <Tabs defaultValue="all" className="w-full">
                    <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent px-3">
                        <TabsTrigger value="all" className="text-xs">
                            All ({notifications.length})
                        </TabsTrigger>
                        <TabsTrigger value="unread" className="text-xs">
                            Unread ({unreadCount})
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="mt-0">
                        {renderList(notifications)}
                    </TabsContent>
                    <TabsContent value="unread" className="mt-0">
                        {renderList(unreadItems)}
                    </TabsContent>
                </Tabs>
            </PopoverContent>
        </Popover>
    );
}

NotificationCenter.displayName = "NotificationCenter";

export { NotificationCenter };
