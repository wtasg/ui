"use client";

import * as React from "react";
import { Trash2, UserPlus } from "lucide-react";
import { cn } from "../utils/cn";
import { sanitizeImageSrc } from "../utils/url";
import { Avatar } from "../primitives/Avatar";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { Input } from "../primitives/Input";
import { Label } from "../primitives/Label";
import { DataTable, type DataTableColumn } from "../primitives/Table";
import { Alert, AlertDescription } from "../primitives/Alert";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "../components/Dialog";
import { ConfirmDialog } from "../components/ConfirmDialog";

export type TeamMemberStatus = "active" | "invited" | "suspended";

export interface TeamMember {
    id: string;
    name: string;
    email: string;
    role: string;
    status: TeamMemberStatus;
    avatarUrl?: string;
}

export interface InviteMemberDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    roles?: string[];
    onInvite: (payload: { email: string; role: string }) => void | Promise<void>;
}

/**
 * Accessible dialog for inviting a new team member with email and role selection.
 */
function InviteMemberDialog({
    open,
    onOpenChange,
    roles = ["Member", "Admin", "Owner"],
    onInvite,
}: InviteMemberDialogProps) {
    const id = React.useId();
    const [email, setEmail] = React.useState("");
    const [role, setRole] = React.useState(roles[0] ?? "Member");
    const [submitting, setSubmitting] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }
        setError(null);
        setSubmitting(true);
        try {
            await onInvite({ email: email.trim(), role });
            setEmail("");
            onOpenChange(false);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to send invite.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Invite team member</DialogTitle>
                    <DialogDescription>
                        Send an email invitation to join this workspace.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                        <Alert variant="destructive" role="alert">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    )}
                    <div className="space-y-1.5">
                        <Label htmlFor={`${id}-email`} required>
                            Email address
                        </Label>
                        <Input
                            id={`${id}-email`}
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="teammate@company.com"
                            required
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label htmlFor={`${id}-role`}>Role</Label>
                        <select
                            id={`${id}-role`}
                            value={role}
                            onChange={(event) => setRole(event.target.value)}
                            className="h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                        >
                            {roles.map((r) => (
                                <option key={r} value={r}>
                                    {r}
                                </option>
                            ))}
                        </select>
                    </div>
                    <DialogFooter>
                        <Button type="button" priority="ghost" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button type="submit" priority="primary" loading={submitting}>
                            Send invite
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
InviteMemberDialog.displayName = "InviteMemberDialog";

export interface TeamMembersTableProps {
    members: TeamMember[];
    roles?: string[];
    onRoleChange?: (memberId: string, role: string) => void | Promise<void>;
    onRemoveMember?: (memberId: string) => void | Promise<void>;
    onInviteMember?: (payload: { email: string; role: string }) => void | Promise<void>;
    className?: string;
}

/**
 * Team members & roles administration table combining `DataTable`, `Avatar`,
 * `Badge`, `InviteMemberDialog`, and destructive removal `ConfirmDialog`.
 */
function TeamMembersTable({
    members,
    roles = ["Member", "Admin", "Owner"],
    onRoleChange,
    onRemoveMember,
    onInviteMember,
    className,
}: TeamMembersTableProps) {
    const [inviteOpen, setInviteOpen] = React.useState(false);
    const [pendingRemove, setPendingRemove] = React.useState<TeamMember | null>(null);

    const columns: DataTableColumn<TeamMember>[] = [
        {
            key: "member",
            header: "Member",
            cell: (row) => (
                <div className="flex items-center gap-2.5">
                    <Avatar
                        size="sm"
                        src={sanitizeImageSrc(row.avatarUrl)}
                        alt={row.name}
                        fallback={row.name.slice(0, 2).toUpperCase()}
                    />
                    <div className="min-w-0">
                        <p className="truncate font-medium text-foreground">{row.name}</p>
                        <p className="truncate text-xs text-muted-foreground">{row.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: "role",
            header: "Role",
            cell: (row) =>
                onRoleChange ? (
                    <select
                        aria-label={`Role for ${row.name}`}
                        value={row.role}
                        onChange={(event) => onRoleChange(row.id, event.target.value)}
                        className="h-8 rounded-md border border-border bg-surface px-2 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                        {roles.map((r) => (
                            <option key={r} value={r}>
                                {r}
                            </option>
                        ))}
                    </select>
                ) : (
                    <Badge size="sm" variant="secondary">
                        {row.role}
                    </Badge>
                ),
        },
        {
            key: "status",
            header: "Status",
            cell: (row) => (
                <Badge
                    size="sm"
                    variant={
                        row.status === "active"
                            ? "success"
                            : row.status === "invited"
                              ? "warning"
                              : "destructive"
                    }
                >
                    {row.status}
                </Badge>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            align: "end",
            cell: (row) =>
                onRemoveMember ? (
                    <Button
                        size="xs"
                        priority="ghost"
                        aria-label={`Remove ${row.name}`}
                        onClick={() => setPendingRemove(row)}
                    >
                        <Trash2 aria-hidden="true" className="me-1 h-3.5 w-3.5 text-red-600" />
                        Remove
                    </Button>
                ) : null,
        },
    ];

    return (
        <div className={cn("space-y-4", className)}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 className="text-lg font-bold text-foreground">Team members</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage workspace members, roles, and pending invitations.
                    </p>
                </div>
                {onInviteMember && (
                    <Button size="sm" priority="primary" onClick={() => setInviteOpen(true)}>
                        <UserPlus aria-hidden="true" className="me-1.5 h-4 w-4" />
                        Invite member
                    </Button>
                )}
            </div>

            <div className="overflow-hidden rounded-lg border border-border">
                <DataTable columns={columns} data={members} rowKey="id" />
            </div>

            {onInviteMember && (
                <InviteMemberDialog
                    open={inviteOpen}
                    onOpenChange={setInviteOpen}
                    roles={roles}
                    onInvite={onInviteMember}
                />
            )}

            <ConfirmDialog
                open={pendingRemove !== null}
                onOpenChange={(open) => {
                    if (!open) setPendingRemove(null);
                }}
                variant="destructive"
                title={`Remove ${pendingRemove?.name ?? "member"}?`}
                description="They will lose access to this workspace immediately."
                confirmLabel="Remove"
                onConfirm={async () => {
                    if (pendingRemove && onRemoveMember) {
                        await onRemoveMember(pendingRemove.id);
                    }
                    setPendingRemove(null);
                }}
            />
        </div>
    );
}
TeamMembersTable.displayName = "TeamMembersTable";

export { TeamMembersTable, InviteMemberDialog };
