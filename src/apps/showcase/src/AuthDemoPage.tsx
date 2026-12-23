import * as React from "react";
import {
    ApiKeysPanel,
    OAuthButtons,
    OnboardingChecklist,
    OtpInput,
    PasskeyButton,
    SignInForm,
    TeamMembersTable,
    type ApiKeyItem,
    type OnboardingTask,
    type TeamMember,
} from "@wtasnorg/ui";

const INITIAL_KEYS: ApiKeyItem[] = [
    {
        id: "k1",
        name: "Production API",
        prefix: "pk_live_",
        createdAt: "2026-11-12",
        lastUsedAt: "4m ago",
        status: "active",
    },
    {
        id: "k2",
        name: "Staging",
        prefix: "pk_test_",
        createdAt: "2026-12-01",
        lastUsedAt: "1d ago",
        status: "active",
    },
];

const INITIAL_MEMBERS: TeamMember[] = [
    { id: "m1", name: "Ada Lovelace", email: "ada@example.com", role: "Owner", status: "active" },
    { id: "m2", name: "Grace Hopper", email: "grace@example.com", role: "Admin", status: "active" },
    { id: "m3", name: "Alan Turing", email: "alan@example.com", role: "Member", status: "invited" },
];

const INITIAL_TASKS: OnboardingTask[] = [
    { id: "t1", title: "Verify your email address", completed: true },
    {
        id: "t2",
        title: "Create your first API key",
        description: "Connect your backend safely.",
        completed: false,
    },
    {
        id: "t3",
        title: "Invite your team",
        description: "Collaborate with teammates.",
        completed: false,
    },
];

export default function AuthDemoPage() {
    const [status, setStatus] = React.useState("Ready");
    const [keys, setKeys] = React.useState(INITIAL_KEYS);
    const [secret, setSecret] = React.useState<string | null>(null);
    const [members, setMembers] = React.useState(INITIAL_MEMBERS);
    const [tasks, setTasks] = React.useState(INITIAL_TASKS);

    return (
        <div className="space-y-10">
            <header>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-700">
                    Auth &amp; account
                </p>
                <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-neutral-900">
                    Auth, Team, API Keys &amp; Onboarding
                </h1>
                <p className="mt-1 max-w-2xl text-sm text-neutral-600">
                    Accessible authentication forms, OTP input, OAuth/passkey buttons, API key
                    management, team roles, and interactive onboarding checklist.
                </p>
                <p role="status" className="mt-2 text-xs font-medium text-primary-700">
                    Status: {status}
                </p>
            </header>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-subtle">
                    <h2 className="mb-4 text-lg font-bold text-neutral-900">Sign in</h2>
                    <SignInForm
                        onSubmit={({ email }) => setStatus(`Signed in as ${email}`)}
                        providersSlot={
                            <div className="space-y-2 pb-2">
                                <OAuthButtons
                                    providers={[
                                        { id: "google", label: "Continue with Google" },
                                        { id: "github", label: "Continue with GitHub" },
                                    ]}
                                    onProviderSelect={(id) => setStatus(`OAuth selected: ${id}`)}
                                />
                                <PasskeyButton
                                    onClick={() => setStatus("Passkey prompt triggered")}
                                />
                            </div>
                        }
                    />
                </div>
                <div className="space-y-6">
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-subtle">
                        <h2 className="mb-3 text-lg font-bold text-neutral-900">
                            OTP verification
                        </h2>
                        <OtpInput onComplete={(code) => setStatus(`OTP entered: ${code}`)} />
                    </div>
                    <OnboardingChecklist
                        tasks={tasks}
                        onToggleTask={(id, completed) =>
                            setTasks((prev) =>
                                prev.map((t) => (t.id === id ? { ...t, completed } : t)),
                            )
                        }
                    />
                </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-subtle">
                <ApiKeysPanel
                    keys={keys}
                    newlyCreatedSecret={secret}
                    onCreateKey={() => {
                        setSecret("sk_live_demo_generated_key");
                        setStatus("Created new API key");
                    }}
                    onRotateKey={(id) => setStatus(`Rotated key ${id}`)}
                    onRevokeKey={(id) => {
                        setKeys((prev) =>
                            prev.map((k) => (k.id === id ? { ...k, status: "revoked" } : k)),
                        );
                        setStatus(`Revoked key ${id}`);
                    }}
                />
            </div>

            <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-subtle">
                <TeamMembersTable
                    members={members}
                    onRoleChange={(id, role) => {
                        setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));
                        setStatus(`Updated role for ${id} to ${role}`);
                    }}
                    onRemoveMember={(id) => {
                        setMembers((prev) => prev.filter((m) => m.id !== id));
                        setStatus(`Removed member ${id}`);
                    }}
                    onInviteMember={({ email, role }) => {
                        setMembers((prev) => [
                            ...prev,
                            {
                                id: `m-${Date.now()}`,
                                name: email.split("@")[0] ?? email,
                                email,
                                role,
                                status: "invited",
                            },
                        ]);
                        setStatus(`Invited ${email} as ${role}`);
                    }}
                />
            </div>
        </div>
    );
}
