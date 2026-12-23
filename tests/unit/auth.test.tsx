import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
    ApiKeysPanel,
    ForgotPasswordForm,
    MagicLinkForm,
    OAuthButtons,
    OnboardingChecklist,
    OtpInput,
    PasskeyButton,
    ResetPasswordForm,
    SignInForm,
    SignUpForm,
    TeamMembersTable,
} from "../../src/packages/ui/src/auth";

describe("OtpInput", () => {
    it("accepts typed digits, supports paste, and calls onComplete", () => {
        const onComplete = vi.fn();
        render(<OtpInput length={4} onComplete={onComplete} />);

        const first = screen.getByLabelText("Verification code digit 1 of 4");
        fireEvent.paste(first, {
            clipboardData: { getData: () => "12a34" },
        });

        expect(onComplete).toHaveBeenCalledWith("1234");
    });

    it("replaces an already-filled digit without overwriting the next slot", () => {
        const onChange = vi.fn();
        render(<OtpInput length={4} defaultValue="1234" onChange={onChange} />);

        const first = screen.getByLabelText("Verification code digit 1 of 4");
        fireEvent.change(first, { target: { value: "19" } });
        expect(onChange).toHaveBeenLastCalledWith("9234");
    });
});

describe("AuthForms", () => {
    it("validates and submits SignInForm with proper autocomplete attributes", async () => {
        const onSubmit = vi.fn();
        render(<SignInForm onSubmit={onSubmit} />);

        const email = screen.getByLabelText(/Email/i);
        const password = screen.getByLabelText(/Password/i);
        expect(email.getAttribute("autocomplete")).toBe("email");
        expect(password.getAttribute("autocomplete")).toBe("current-password");

        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));
        expect(screen.getByRole("alert").textContent).toContain("valid email");

        fireEvent.change(email, { target: { value: "ada@example.com" } });
        fireEvent.change(password, { target: { value: "secret123" } });
        fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

        await waitFor(() => {
            expect(onSubmit).toHaveBeenCalledWith({
                email: "ada@example.com",
                password: "secret123",
            });
        });
    });

    it("validates SignUpForm, ForgotPasswordForm, ResetPasswordForm, and MagicLinkForm", async () => {
        const onSignUp = vi.fn();
        const { unmount } = render(<SignUpForm onSubmit={onSignUp} minPasswordLength={6} />);
        fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: "Ada" } });
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "ada@example.com" } });
        fireEvent.change(screen.getByLabelText(/Password/i), { target: { value: "123456" } });
        fireEvent.click(screen.getByRole("button", { name: "Create account" }));
        await waitFor(() => expect(onSignUp).toHaveBeenCalledTimes(1));
        unmount();

        const onForgot = vi.fn();
        const forgot = render(<ForgotPasswordForm onSubmit={onForgot} />);
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "ada@example.com" } });
        fireEvent.click(screen.getByRole("button", { name: "Send reset link" }));
        await waitFor(() => expect(screen.getByRole("status")).toBeTruthy());
        forgot.unmount();

        const onMagic = vi.fn();
        const magic = render(<MagicLinkForm onSubmit={onMagic} />);
        fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: "ada@example.com" } });
        fireEvent.click(screen.getByRole("button", { name: "Send magic link" }));
        await waitFor(() => expect(onMagic).toHaveBeenCalledWith("ada@example.com"));
        magic.unmount();

        const onReset = vi.fn();
        render(<ResetPasswordForm onSubmit={onReset} />);
        fireEvent.change(screen.getByLabelText(/New password/i), {
            target: { value: "strongpass" },
        });
        fireEvent.change(screen.getByLabelText(/Confirm password/i), {
            target: { value: "mismatch" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Reset password" }));
        expect(screen.getByRole("alert").textContent).toContain("do not match");
    });
});

describe("OAuthButtons and PasskeyButton", () => {
    it("renders providers and invokes handlers", () => {
        const onProviderSelect = vi.fn();
        const onPasskey = vi.fn();
        render(
            <>
                <OAuthButtons
                    providers={[{ id: "github", label: "Continue with GitHub" }]}
                    onProviderSelect={onProviderSelect}
                />
                <PasskeyButton onClick={onPasskey} />
            </>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Continue with GitHub" }));
        expect(onProviderSelect).toHaveBeenCalledWith("github");
        fireEvent.click(screen.getByRole("button", { name: "Continue with passkey" }));
        expect(onPasskey).toHaveBeenCalledTimes(1);
    });
});

describe("ApiKeysPanel, TeamMembersTable, and OnboardingChecklist", () => {
    it("renders API keys and confirms revocation", async () => {
        const onRevokeKey = vi.fn();
        const onCreateKey = vi.fn().mockRejectedValueOnce(new Error("Rate limited"));
        render(
            <ApiKeysPanel
                keys={[
                    {
                        id: "k1",
                        name: "Production",
                        prefix: "pk_live_",
                        createdAt: "2026-12-01",
                        status: "active",
                    },
                ]}
                newlyCreatedSecret="sk_live_secret_value"
                onCreateKey={onCreateKey}
                onRevokeKey={onRevokeKey}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Create key" }));
        await waitFor(() =>
            expect(screen.getByRole("alert").textContent).toContain("Rate limited"),
        );

        expect(screen.getByText("Production")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Revoke Production" }));
        fireEvent.click(screen.getByRole("button", { name: "Revoke key" }));
        await waitFor(() => expect(onRevokeKey).toHaveBeenCalledWith("k1"));
    });

    it("renders team members, role select, and invite dialog", async () => {
        const onInviteMember = vi.fn();
        render(
            <TeamMembersTable
                members={[
                    {
                        id: "m1",
                        name: "Ada Lovelace",
                        email: "ada@example.com",
                        role: "Owner",
                        status: "active",
                    },
                ]}
                onInviteMember={onInviteMember}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Invite member" }));
        fireEvent.change(screen.getByLabelText(/Email address/i), {
            target: { value: "grace@example.com" },
        });
        fireEvent.click(screen.getByRole("button", { name: "Send invite" }));
        await waitFor(() =>
            expect(onInviteMember).toHaveBeenCalledWith({
                email: "grace@example.com",
                role: "Member",
            }),
        );
    });

    it("tracks onboarding progress and completion state", () => {
        const onToggleTask = vi.fn();
        render(
            <OnboardingChecklist
                tasks={[
                    { id: "t1", title: "Create workspace", completed: true },
                    { id: "t2", title: "Invite team", completed: false },
                ]}
                onToggleTask={onToggleTask}
            />,
        );

        expect(screen.getByText("50%")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Invite team" }));
        expect(onToggleTask).toHaveBeenCalledWith("t2", true);
    });
});
