"use client";

import * as React from "react";
import { KeyRound, Plus, RefreshCw, Trash2 } from "lucide-react";
import { cn } from "../utils/cn";
import { Alert, AlertDescription } from "../primitives/Alert";
import { Badge } from "../primitives/Badge";
import { Button } from "../primitives/Button";
import { CopyField } from "../primitives/CopyField";
import { CodeBlock } from "../primitives/CodeBlock";
import { DataTable, type DataTableColumn } from "../primitives/Table";
import { ConfirmDialog } from "../components/ConfirmDialog";

export interface ApiKeyItem {
    id: string;
    name: string;
    prefix: string;
    createdAt: string;
    lastUsedAt?: string;
    status: "active" | "revoked";
}

export interface ApiKeysPanelProps {
    /** Existing API keys to display. */
    keys: ApiKeyItem[];
    /** Newly created full secret value shown once with a masked CopyField. */
    newlyCreatedSecret?: string | null;
    /** Optional usage snippet rendered below the table. */
    exampleCode?: string;
    /** Callback invoked when the user requests creating a new key. */
    onCreateKey?: () => void | Promise<void>;
    /** Callback invoked when the user rotates a key. */
    onRotateKey?: (keyId: string) => void | Promise<void>;
    /** Callback invoked when the user confirms revoking a key. */
    onRevokeKey?: (keyId: string) => void | Promise<void>;
    /** Additional CSS classes applied to the panel root container. */
    className?: string;
}

/**
 * Composable API keys management panel combining `CopyField`, `DataTable`,
 * `ConfirmDialog`, and `CodeBlock`.
 */
function ApiKeysPanel({
    keys,
    newlyCreatedSecret,
    exampleCode,
    onCreateKey,
    onRotateKey,
    onRevokeKey,
    className,
}: ApiKeysPanelProps) {
    const [pendingRevoke, setPendingRevoke] = React.useState<ApiKeyItem | null>(null);
    const [creating, setCreating] = React.useState(false);
    const [rotatingId, setRotatingId] = React.useState<string | null>(null);
    const [actionError, setActionError] = React.useState<string | null>(null);

    const handleCreateKey = async () => {
        if (!onCreateKey || creating) return;
        setActionError(null);
        setCreating(true);
        try {
            await onCreateKey();
        } catch (err) {
            setActionError(err instanceof Error ? err.message : "Failed to create API key.");
        } finally {
            setCreating(false);
        }
    };

    const handleRotateKey = async (keyId: string) => {
        if (!onRotateKey || rotatingId !== null) return;
        setActionError(null);
        setRotatingId(keyId);
        try {
            await onRotateKey(keyId);
        } catch (err) {
            setActionError(err instanceof Error ? err.message : "Failed to rotate API key.");
        } finally {
            setRotatingId(null);
        }
    };

    const columns: DataTableColumn<ApiKeyItem>[] = [
        {
            key: "name",
            header: "Name",
            cell: (row) => (
                <div className="flex items-center gap-2 font-medium text-foreground">
                    <KeyRound aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground" />
                    <span>{row.name}</span>
                </div>
            ),
        },
        {
            key: "prefix",
            header: "Key",
            cell: (row) => (
                <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-xs">
                    {row.prefix}••••••••
                </code>
            ),
        },
        {
            key: "status",
            header: "Status",
            cell: (row) => (
                <Badge size="sm" variant={row.status === "active" ? "success" : "secondary"}>
                    {row.status}
                </Badge>
            ),
        },
        {
            key: "lastUsedAt",
            header: "Last used",
            cell: (row) => (
                <span className="text-xs text-muted-foreground">{row.lastUsedAt ?? "Never"}</span>
            ),
        },
        {
            key: "actions",
            header: "Actions",
            align: "end",
            cell: (row) =>
                row.status === "active" ? (
                    <div className="flex items-center justify-end gap-1">
                        {onRotateKey && (
                            <Button
                                size="xs"
                                priority="ghost"
                                loading={rotatingId === row.id}
                                disabled={rotatingId !== null && rotatingId !== row.id}
                                onClick={() => void handleRotateKey(row.id)}
                                aria-label={`Rotate ${row.name}`}
                            >
                                <RefreshCw aria-hidden="true" className="me-1 h-3 w-3" />
                                Rotate
                            </Button>
                        )}
                        {onRevokeKey && (
                            <Button
                                size="xs"
                                priority="ghost"
                                onClick={() => setPendingRevoke(row)}
                                aria-label={`Revoke ${row.name}`}
                            >
                                <Trash2
                                    aria-hidden="true"
                                    className="me-1 h-3 w-3 text-[var(--ui-color-danger-text)]"
                                />
                                Revoke
                            </Button>
                        )}
                    </div>
                ) : null,
        },
    ];

    return (
        <div className={cn("space-y-4", className)}>
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 className="text-lg font-bold text-foreground">API keys</h2>
                    <p className="text-sm text-muted-foreground">
                        Manage secret keys used to authenticate API requests.
                    </p>
                </div>
                {onCreateKey && (
                    <Button
                        size="sm"
                        priority="primary"
                        loading={creating}
                        disabled={creating}
                        onClick={() => void handleCreateKey()}
                    >
                        <Plus aria-hidden="true" className="me-1.5 h-4 w-4" />
                        Create key
                    </Button>
                )}
            </div>

            {actionError && (
                <Alert variant="destructive" role="alert">
                    <AlertDescription>{actionError}</AlertDescription>
                </Alert>
            )}

            {newlyCreatedSecret && (
                <CopyField
                    label="New API key (shown once)"
                    value={newlyCreatedSecret}
                    maskValue
                    revealable
                    copyLabel="Copy API key"
                    description="Store this secret securely — you won't be able to view it again."
                />
            )}

            <div className="overflow-hidden rounded-lg border border-border">
                <DataTable columns={columns} data={keys} rowKey="id" />
            </div>

            {exampleCode && (
                <CodeBlock label="Example request" language="bash" code={exampleCode} />
            )}

            <ConfirmDialog
                open={pendingRevoke !== null}
                onOpenChange={(open) => {
                    if (!open) setPendingRevoke(null);
                }}
                variant="destructive"
                title={`Revoke "${pendingRevoke?.name ?? ""}"?`}
                description="Applications using this API key will immediately stop authenticating."
                confirmLabel="Revoke key"
                onConfirm={async () => {
                    if (pendingRevoke && onRevokeKey) {
                        await onRevokeKey(pendingRevoke.id);
                    }
                    setPendingRevoke(null);
                }}
            />
        </div>
    );
}

ApiKeysPanel.displayName = "ApiKeysPanel";

export { ApiKeysPanel };
