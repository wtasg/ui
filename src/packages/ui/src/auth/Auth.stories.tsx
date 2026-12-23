import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    ApiKeysPanel,
    ForgotPasswordForm,
    InviteMemberDialog,
    MagicLinkForm,
    OAuthButtons,
    OnboardingChecklist,
    OtpInput,
    PasskeyButton,
    ResetPasswordForm,
    SignInForm,
    SignUpForm,
    TeamMembersTable,
} from "@repo/ui";

const meta = {
    title: "Auth/Overview",
    component: SignInForm,
    parameters: {
        status: componentMeta.status.AuthForms,
        layout: "padded",
    },
    args: {
        onSubmit: () => undefined,
    },
} satisfies Meta<typeof SignInForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SignIn: Story = {
    render: () => (
        <div className="mx-auto max-w-sm rounded-xl border border-border bg-surface p-6">
            <SignInForm
                onSubmit={() => undefined}
                providersSlot={
                    <div className="space-y-2 pb-2">
                        <OAuthButtons
                            providers={[
                                { id: "google", label: "Continue with Google" },
                                { id: "github", label: "Continue with GitHub" },
                            ]}
                            onProviderSelect={() => undefined}
                        />
                        <PasskeyButton onClick={() => undefined} />
                    </div>
                }
            />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Sign in" }));
        await expect(canvas.getByRole("alert")).toBeVisible();
    },
};

export const SignUpAndRecovery: Story = {
    render: () => (
        <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5">
                <SignUpForm onSubmit={() => undefined} />
            </div>
            <div className="space-y-6 rounded-xl border border-border bg-surface p-5">
                <ForgotPasswordForm onSubmit={() => undefined} />
                <ResetPasswordForm onSubmit={() => undefined} />
                <MagicLinkForm onSubmit={() => undefined} />
            </div>
        </div>
    ),
};

export const VerificationOtp: Story = {
    parameters: { status: componentMeta.status.OtpInput },
    render: () => (
        <div className="space-y-2 p-4">
            <p className="text-sm font-medium">Enter 6-digit code</p>
            <OtpInput length={6} />
        </div>
    ),
};

export const AccountAndOnboarding: Story = {
    parameters: { status: componentMeta.status.ApiKeysPanel },
    render: () => (
        <div className="space-y-8">
            <ApiKeysPanel
                keys={[
                    {
                        id: "k1",
                        name: "Production",
                        prefix: "pk_live_",
                        createdAt: "2026-12-01",
                        lastUsedAt: "2m ago",
                        status: "active",
                    },
                ]}
                newlyCreatedSecret="sk_live_example_123456"
                exampleCode='curl -H "Authorization: Bearer $API_KEY" https://api.example.com/v1/me'
                onCreateKey={() => undefined}
                onRotateKey={() => undefined}
                onRevokeKey={() => undefined}
            />
            <TeamMembersTable
                members={[
                    {
                        id: "m1",
                        name: "Ada Lovelace",
                        email: "ada@example.com",
                        role: "Owner",
                        status: "active",
                    },
                    {
                        id: "m2",
                        name: "Grace Hopper",
                        email: "grace@example.com",
                        role: "Admin",
                        status: "invited",
                    },
                ]}
                onRoleChange={() => undefined}
                onRemoveMember={() => undefined}
                onInviteMember={() => undefined}
            />
            <InviteMemberDialog
                open={false}
                onOpenChange={() => undefined}
                onInvite={() => undefined}
            />
            <OnboardingChecklist
                tasks={[
                    { id: "1", title: "Verify email", completed: true },
                    {
                        id: "2",
                        title: "Create API key",
                        completed: false,
                        actionLabel: "Create",
                        onAction: () => undefined,
                    },
                    { id: "3", title: "Invite teammates", completed: false },
                ]}
                onToggleTask={() => undefined}
                onDismiss={() => undefined}
            />
        </div>
    ),
};
