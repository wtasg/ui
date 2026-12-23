import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import componentMeta from "../component-meta.json";
import {
    ApiKeysPanel,
    Button,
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
    createSignInZodSchema,
    createSignUpZodSchema,
    isValidAuthEmail,
    type OnboardingTask,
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
            <OtpInput length={6} defaultValue="123456" />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        const digit1 = canvas.getByLabelText("Verification code digit 1 of 6");
        // Click selects existing "1", typing "9" replaces it without overwriting digit 2
        await userEvent.click(digit1);
        await userEvent.type(digit1, "9");
        await expect(digit1).toHaveValue("9");
        await expect(canvas.getByLabelText("Verification code digit 2 of 6")).toHaveValue("2");
        // Paste full code
        await userEvent.click(digit1);
        await userEvent.paste("654321");
        await expect(digit1).toHaveValue("6");
        await expect(canvas.getByLabelText("Verification code digit 6 of 6")).toHaveValue("1");
    },
};

function InteractiveOnboarding() {
    const [tasks, setTasks] = React.useState<OnboardingTask[]>([
        { id: "1", title: "Verify email", completed: true },
        {
            id: "2",
            title: "Create API key",
            completed: false,
            actionLabel: "Create",
            onAction: () => undefined,
        },
    ]);
    return (
        <OnboardingChecklist
            tasks={tasks}
            onToggleTask={(id, completed) =>
                setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed } : t)))
            }
            onDismiss={() => undefined}
        />
    );
}

function InviteDialogDemo() {
    const [open, setOpen] = React.useState(false);
    return (
        <div className="p-4">
            <Button size="sm" onClick={() => setOpen(true)}>
                Open invite dialog
            </Button>
            <InviteMemberDialog open={open} onOpenChange={setOpen} onInvite={() => undefined} />
        </div>
    );
}

export const InviteDialog: Story = {
    parameters: { status: componentMeta.status.TeamMembersTable },
    render: () => <InviteDialogDemo />,
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole("button", { name: "Open invite dialog" }));
        const body = within(canvasElement.ownerDocument.body);
        await expect(body.getByRole("dialog")).toBeVisible();
        await userEvent.click(body.getByRole("button", { name: "Send invite" }));
        await expect(body.getByRole("alert")).toBeVisible();
    },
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
                onCreateKey={() => {
                    throw new Error("Simulated create error");
                }}
                onRotateKey={() => {
                    throw new Error("Simulated rotate error");
                }}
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
            <InteractiveOnboarding />
        </div>
    ),
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        // Exercise async create & rotate error feedback on ApiKeysPanel
        await userEvent.click(canvas.getByRole("button", { name: "Create key" }));
        await expect(canvas.getByText("Simulated create error")).toBeVisible();
        await userEvent.click(canvas.getByRole("button", { name: "Rotate Production" }));
        await expect(canvas.getByText("Simulated rotate error")).toBeVisible();

        // Exercise revoke confirmation dialog on ApiKeysPanel
        await userEvent.click(canvas.getByRole("button", { name: "Revoke Production" }));
        const body = within(canvasElement.ownerDocument.body);
        await expect(body.getByRole("dialog")).toBeVisible();
        await userEvent.keyboard("{Escape}");

        // Exercise interactive onboarding completion
        await userEvent.click(canvas.getByRole("button", { name: "Create API key" }));
        await expect(canvas.getByText(/All set!/i)).toBeVisible();

        // Exercise opening InviteMemberDialog
        await userEvent.click(canvas.getByRole("button", { name: "Invite member" }));
        await expect(body.getByRole("dialog")).toBeVisible();
    },
};

export const ValidationHelpers: Story = {
    parameters: { status: componentMeta.status["auth.validation"] },
    render: () => {
        const signInValid = createSignInZodSchema().safeParse({
            email: "ada@example.com",
            password: "secret",
        }).success;
        const signUpValid = createSignUpZodSchema(6).safeParse({
            name: "Ada",
            email: "ada@example.com",
            password: "secret",
        }).success;
        return (
            <div className="space-y-1 font-mono text-xs">
                <div>
                    isValidAuthEmail(&quot;ada@example.com&quot;) ={" "}
                    {String(isValidAuthEmail("ada@example.com"))}
                </div>
                <div>createSignInZodSchema valid = {String(signInValid)}</div>
                <div>createSignUpZodSchema valid = {String(signUpValid)}</div>
            </div>
        );
    },
};
