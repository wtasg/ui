import * as React from "react";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CodeBlock, ConfirmDialog, CopyField, Dropzone, FileUpload, MultiSelect } from "@repo/ui";

const originalClipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
const originalExecCommandDescriptor = Object.getOwnPropertyDescriptor(document, "execCommand");

function setClipboard(writeText?: (text: string) => Promise<void>) {
    Object.defineProperty(navigator, "clipboard", {
        configurable: true,
        value: writeText ? { writeText } : undefined,
    });
}

function makeFile(name: string, size = 5, lastModified = 1): File {
    return new File(["x".repeat(size)], name, { type: "text/plain", lastModified });
}

function chooseFiles(input: HTMLInputElement, files: File[] | null) {
    Object.defineProperty(input, "files", { configurable: true, value: files });
    fireEvent.change(input);
}

afterEach(() => {
    if (originalClipboardDescriptor) {
        Object.defineProperty(navigator, "clipboard", originalClipboardDescriptor);
    } else {
        Reflect.deleteProperty(navigator, "clipboard");
    }
    if (originalExecCommandDescriptor) {
        Object.defineProperty(document, "execCommand", originalExecCommandDescriptor);
    } else {
        Reflect.deleteProperty(document, "execCommand");
    }
    vi.useRealTimers();
});

describe("FileUpload", () => {
    it("uploads, lists, formats sizes, and removes files", () => {
        const onFilesChange = vi.fn();
        const onError = vi.fn();
        render(
            <FileUpload
                label="Upload documents"
                description="Add files"
                hint="Up to 3 files"
                buttonLabel="Browse"
                multiple
                maxFiles={3}
                onFilesChange={onFilesChange}
                onError={onError}
                className="uploader"
            />,
        );

        const input = screen.getByLabelText(/Upload documents/) as HTMLInputElement;
        expect(input.type).toBe("file");
        expect(input.multiple).toBe(true);
        expect(input.getAttribute("aria-describedby")).toBeTruthy();
        expect(screen.getByText("Up to 3 files")).toBeTruthy();
        expect(screen.getByText("Browse")).toBeTruthy();
        expect(screen.getByText("Upload documents").closest(".uploader")).toBeTruthy();

        const small = makeFile("notes.txt", 5);
        const medium = makeFile("report.txt", 2048);
        chooseFiles(input, [small, medium]);

        expect(onFilesChange).toHaveBeenCalledTimes(1);
        expect(onFilesChange).toHaveBeenLastCalledWith([small, medium]);
        expect(onError).not.toHaveBeenCalled();
        expect(screen.getByRole("list", { name: "Selected files" })).toBeTruthy();
        expect(screen.getByText("5 B")).toBeTruthy();
        expect(screen.getByText("2.0 KB")).toBeTruthy();

        fireEvent.click(screen.getByRole("button", { name: "Remove notes.txt" }));
        expect(onFilesChange).toHaveBeenLastCalledWith([medium]);
        expect(screen.queryByText("notes.txt")).toBeNull();

        chooseFiles(input, [makeFile("large.txt", 1024 * 1024 * 2)]);
        expect(screen.getByText("2.0 MB")).toBeTruthy();

        chooseFiles(input, null);
        expect(screen.getByText("large.txt")).toBeTruthy();
    });

    it("validates single file size limits and clears errors after a valid file", () => {
        const onFilesChange = vi.fn();
        const onError = vi.fn();
        render(
            <FileUpload
                label="Upload a logo"
                maxSize={10}
                onFilesChange={onFilesChange}
                onError={onError}
            />,
        );

        const input = screen.getByLabelText(/Upload a logo/) as HTMLInputElement;
        chooseFiles(input, [makeFile("too-big.txt", 100)]);
        expect(screen.getByRole("alert").textContent).toContain(
            "too-big.txt is larger than the 10 B limit.",
        );
        expect(input.getAttribute("aria-describedby")).toContain("-errors");
        expect(onFilesChange).not.toHaveBeenCalled();
        expect(onError).toHaveBeenCalledWith(["too-big.txt is larger than the 10 B limit."]);

        const valid = makeFile("small.txt", 4);
        chooseFiles(input, [valid]);
        expect(screen.queryByRole("alert")).toBeNull();
        expect(onFilesChange).toHaveBeenLastCalledWith([valid]);
    });

    it("validates multiple files, duplicates, size limits, and maximum counts", () => {
        const onFilesChange = vi.fn();
        const onError = vi.fn();
        const existing = makeFile("existing.txt", 10, 2);
        const duplicate = makeFile("existing.txt", 10, 2);
        const oversized = makeFile("large.txt", 200, 3);
        const first = makeFile("first.txt", 10, 4);
        const second = makeFile("second.txt", 10, 5);
        const third = makeFile("third.txt", 10, 6);

        const { unmount } = render(
            <FileUpload
                label="Upload files"
                multiple
                maxFiles={2}
                maxSize={100}
                defaultFiles={[existing]}
                onFilesChange={onFilesChange}
                onError={onError}
            />,
        );

        const input = screen.getByLabelText(/Upload files/) as HTMLInputElement;
        chooseFiles(input, [duplicate, oversized, first, second]);
        expect(onFilesChange).toHaveBeenLastCalledWith([existing, first]);
        expect(onError).toHaveBeenLastCalledWith([
            "large.txt is larger than the 100 B limit.",
            "You can upload up to 2 files.",
        ]);
        expect(screen.getByText("large.txt is larger than the 100 B limit.")).toBeTruthy();

        chooseFiles(input, [third]);
        expect(screen.getByText("You can upload up to 2 files.")).toBeTruthy();
        expect(onFilesChange).toHaveBeenCalledTimes(1);

        unmount();

        const capped = vi.fn();
        const cappedErrors = vi.fn();
        render(
            <FileUpload
                label="Capped files"
                multiple
                maxFiles={2}
                onFilesChange={capped}
                onError={cappedErrors}
            />,
        );
        const cappedInput = screen.getByLabelText(/Capped files/) as HTMLInputElement;
        chooseFiles(cappedInput, [first, second, third]);
        expect(capped).toHaveBeenLastCalledWith([first, second]);
        expect(cappedErrors).toHaveBeenLastCalledWith(["You can upload up to 2 files."]);

        const singular = vi.fn();
        render(
            <FileUpload
                label="One file"
                multiple
                maxFiles={1}
                defaultFiles={[first]}
                onFilesChange={singular}
            />,
        );
        const singularInput = screen.getByLabelText(/One file/) as HTMLInputElement;
        chooseFiles(singularInput, [second]);
        expect(screen.getByText("You can upload up to 1 file.")).toBeTruthy();
        expect(singular).not.toHaveBeenCalled();
    });

    it("supports drag and drop, drag state, and disabled behavior", () => {
        const onFilesChange = vi.fn();
        const { rerender } = render(
            <FileUpload label="Drop files" onFilesChange={onFilesChange} />,
        );

        const dropzone = screen.getByText("Drop files").closest("label")!;
        fireEvent.dragEnter(dropzone);
        expect(dropzone.getAttribute("data-dragging")).toBe("true");
        fireEvent.dragOver(dropzone);
        fireEvent(
            dropzone,
            new MouseEvent("dragleave", { bubbles: true, relatedTarget: dropzone }),
        );
        expect(dropzone.getAttribute("data-dragging")).toBe("true");
        fireEvent(
            dropzone,
            new MouseEvent("dragleave", { bubbles: true, relatedTarget: document.body }),
        );
        expect(dropzone.getAttribute("data-dragging")).toBeNull();

        const dropped = makeFile("dropped.txt");
        fireEvent.drop(dropzone, { dataTransfer: { files: [dropped] } });
        expect(onFilesChange).toHaveBeenLastCalledWith([dropped]);
        expect(screen.getByText("dropped.txt")).toBeTruthy();

        fireEvent.drop(dropzone);
        expect(screen.getByText("dropped.txt")).toBeTruthy();

        rerender(
            <FileUpload
                label="Drop files"
                disabled
                defaultFiles={[dropped]}
                onFilesChange={onFilesChange}
            />,
        );

        const disabledDropzone = screen.getByText("Drop files").closest("label")!;
        const disabledInput = screen.getByLabelText(/Drop files/) as HTMLInputElement;
        expect(disabledInput.disabled).toBe(true);
        expect(
            (screen.getByRole("button", { name: "Remove dropped.txt" }) as HTMLButtonElement)
                .disabled,
        ).toBe(true);
        fireEvent.dragEnter(disabledDropzone);
        expect(disabledDropzone.getAttribute("data-dragging")).toBeNull();
        fireEvent.drop(disabledDropzone, { dataTransfer: { files: [makeFile("blocked.txt")] } });
        expect(screen.queryByText("blocked.txt")).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Remove dropped.txt" }));
        expect(screen.getByText("dropped.txt")).toBeTruthy();
    });

    it("supports controlled files, hidden file lists, and the Dropzone alias", () => {
        const onFilesChange = vi.fn();
        const first = makeFile("first.txt", 5, 1);
        const second = makeFile("second.txt", 5, 2);

        const { rerender } = render(
            <FileUpload
                label="Controlled upload"
                files={[first]}
                onFilesChange={onFilesChange}
                showFileList={false}
            />,
        );

        expect(screen.queryByRole("list", { name: "Selected files" })).toBeNull();
        const input = screen.getByLabelText(/Controlled upload/) as HTMLInputElement;
        chooseFiles(input, [second]);
        expect(onFilesChange).toHaveBeenLastCalledWith([second]);

        rerender(
            <FileUpload label="Controlled upload" files={[second]} onFilesChange={onFilesChange} />,
        );
        expect(screen.getByText("second.txt")).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Remove second.txt" }));
        expect(onFilesChange).toHaveBeenLastCalledWith([]);
        expect(screen.getByText("second.txt")).toBeTruthy();

        const { container } = render(<Dropzone label="Alias dropzone" />);
        expect(container.querySelector('input[type="file"]')).toBeTruthy();
        expect(screen.getByText("Alias dropzone")).toBeTruthy();
    });
});

describe("MultiSelect", () => {
    const options = [
        { value: "design", label: "Design", description: "Visual interfaces" },
        { value: "engineering", label: "Engineering" },
        { value: "support", label: "Support", disabled: true },
    ];

    it("selects, removes, filters, clears, and renders hidden form values", () => {
        const onChange = vi.fn();
        render(
            <MultiSelect
                data-testid="multi"
                inputLabel="Assign reviewers"
                placeholder="Choose reviewers"
                options={options}
                allowClear
                name="reviewers"
                onChange={onChange}
            />,
        );

        const input = screen.getByRole("combobox", { name: "Assign reviewers" });
        expect(input.getAttribute("aria-expanded")).toBe("false");
        fireEvent.focus(input);
        expect(input.getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByRole("listbox").getAttribute("aria-multiselectable")).toBe("true");

        fireEvent.click(screen.getByRole("option", { name: /Design/ }));
        expect(onChange).toHaveBeenLastCalledWith(["design"]);
        expect(screen.getByRole("option", { name: /Design/ }).getAttribute("aria-selected")).toBe(
            "true",
        );
        expect(screen.getByRole("button", { name: "Remove Design" })).toBeTruthy();
        expect(document.querySelectorAll('input[type="hidden"][name="reviewers"]')).toHaveLength(1);

        fireEvent.click(screen.getByRole("option", { name: /Engineering/ }));
        expect(onChange).toHaveBeenLastCalledWith(["design", "engineering"]);
        expect(document.querySelectorAll('input[type="hidden"][name="reviewers"]')).toHaveLength(2);

        fireEvent.click(screen.getByRole("option", { name: /Design/ }));
        expect(onChange).toHaveBeenLastCalledWith(["engineering"]);

        fireEvent.click(screen.getByRole("option", { name: /Support/ }));
        expect(onChange).toHaveBeenLastCalledWith(["engineering"]);

        fireEvent.change(input, { target: { value: "eng" } });
        expect(screen.getAllByRole("option")).toHaveLength(1);
        fireEvent.change(input, { target: { value: "missing" } });
        expect(screen.getByText("No options found.")).toBeTruthy();

        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "ArrowUp" });
        fireEvent.keyDown(input, { key: "Enter" });

        fireEvent.change(input, { target: { value: "" } });
        fireEvent.click(screen.getByRole("button", { name: "Remove Engineering" }));
        expect(onChange).toHaveBeenLastCalledWith([]);
        expect(screen.queryByRole("button", { name: "Clear all selections" })).toBeNull();

        fireEvent.click(screen.getByRole("option", { name: /Design/ }));
        expect(screen.getByRole("button", { name: "Clear all selections" })).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Clear all selections" }));
        expect(onChange).toHaveBeenLastCalledWith([]);
        expect(input.getAttribute("aria-expanded")).toBe("false");

        fireEvent.click(input.parentElement!);
        expect(document.activeElement).toBe(input);
    });

    it("supports keyboard navigation, backspace removal, blur, and max selections", () => {
        const onChange = vi.fn();
        render(
            <MultiSelect
                inputLabel="Reviewers"
                options={options}
                defaultValue={["design"]}
                maxSelected={1}
                onChange={onChange}
            />,
        );

        const input = screen.getByRole("combobox", { name: "Reviewers" });
        expect(input.getAttribute("placeholder")).toBeNull();

        fireEvent.focus(input);
        const designOption = screen.getByRole("option", { name: /Design/ });
        fireEvent.mouseEnter(designOption);
        fireEvent.mouseDown(designOption);
        fireEvent.keyDown(input, { key: "ArrowDown" });
        expect(input.getAttribute("aria-activedescendant")).toMatch(/-option-1$/);
        fireEvent.keyDown(input, { key: "ArrowUp" });
        expect(input.getAttribute("aria-activedescendant")).toMatch(/-option-0$/);
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenLastCalledWith([]);

        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenLastCalledWith(["engineering"]);
        expect(screen.getByRole("button", { name: "Remove Engineering" })).toBeTruthy();

        fireEvent.change(input, { target: { value: "design" } });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenCalledTimes(2);

        fireEvent.change(input, { target: { value: "missing" } });
        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "ArrowUp" });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(screen.getByText("No options found.")).toBeTruthy();

        fireEvent.change(input, { target: { value: "" } });
        fireEvent.keyDown(input, { key: "Backspace" });
        expect(onChange).toHaveBeenLastCalledWith([]);
        fireEvent.keyDown(input, { key: "Backspace" });
        expect(onChange).toHaveBeenCalledTimes(3);

        fireEvent.change(input, { target: { value: "eng" } });
        fireEvent.keyDown(input, { key: "Backspace" });
        expect(onChange).toHaveBeenCalledTimes(3);

        fireEvent.keyDown(input, { key: "Escape" });
        expect(input.getAttribute("aria-expanded")).toBe("false");
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenCalledTimes(3);

        fireEvent.focus(input);
        fireEvent.blur(input, { relatedTarget: input });
        expect(input.getAttribute("aria-expanded")).toBe("true");
        fireEvent.blur(input, { relatedTarget: document.body });
        expect(input.getAttribute("aria-expanded")).toBe("false");
    });

    it("supports controlled values, disabled state, and unknown selections", () => {
        const onChange = vi.fn();
        const { rerender } = render(
            <MultiSelect
                inputLabel="Teams"
                options={options}
                value={["design"]}
                onChange={onChange}
                placeholder="Pick teams"
            />,
        );

        const input = screen.getByRole("combobox", { name: "Teams" });
        fireEvent.focus(input);
        fireEvent.click(screen.getByRole("option", { name: /Engineering/ }));
        expect(onChange).toHaveBeenLastCalledWith(["design", "engineering"]);
        expect(screen.queryByRole("button", { name: "Remove Engineering" })).toBeNull();

        rerender(
            <MultiSelect
                inputLabel="Teams"
                options={options}
                value={["design", "engineering"]}
                onChange={onChange}
            />,
        );
        expect(screen.getByRole("button", { name: "Remove Engineering" })).toBeTruthy();

        rerender(
            <MultiSelect
                inputLabel="Disabled teams"
                options={options}
                value={["design", "missing"]}
                allowClear
                disabled
            />,
        );
        const disabledInput = screen.getByRole("combobox", {
            name: "Disabled teams",
        }) as HTMLInputElement;
        expect(disabledInput.disabled).toBe(true);
        fireEvent.click(disabledInput.parentElement!);
        fireEvent.focus(disabledInput);
        expect(disabledInput.getAttribute("aria-expanded")).toBe("false");
        expect(screen.queryByRole("listbox")).toBeNull();
        expect(
            (screen.getByRole("button", { name: "Remove Design" }) as HTMLButtonElement).disabled,
        ).toBe(true);
        expect(
            (screen.getByRole("button", { name: "Clear all selections" }) as HTMLButtonElement)
                .disabled,
        ).toBe(true);
    });
});

describe("ConfirmDialog", () => {
    it("opens from a trigger, cancels, and confirms in uncontrolled mode", async () => {
        const onConfirm = vi.fn();
        const onCancel = vi.fn();
        const onOpenChange = vi.fn();

        render(
            <ConfirmDialog
                trigger={<button type="button">Delete account</button>}
                title="Delete account?"
                description="This cannot be undone."
                confirmLabel="Delete"
                cancelLabel="Keep account"
                onConfirm={onConfirm}
                onCancel={onCancel}
                onOpenChange={onOpenChange}
            >
                <p>All data will be removed.</p>
            </ConfirmDialog>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Delete account" }));
        const dialog = await screen.findByRole("dialog");
        expect(within(dialog).getByRole("heading", { name: "Delete account?" })).toBeTruthy();
        expect(screen.getByText("This cannot be undone.")).toBeTruthy();
        expect(screen.getByText("All data will be removed.")).toBeTruthy();
        expect(screen.queryByRole("alert")).toBeNull();

        fireEvent.click(within(dialog).getByRole("button", { name: "Keep account" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(onCancel).toHaveBeenCalledTimes(1);
        expect(onOpenChange).toHaveBeenLastCalledWith(false);

        fireEvent.click(screen.getByRole("button", { name: "Delete account" }));
        const reopened = await screen.findByRole("dialog");
        fireEvent.click(within(reopened).getByRole("button", { name: "Delete" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(onConfirm).toHaveBeenCalledTimes(1);
    });

    it("supports controlled open state, destructive styling, and custom icons", async () => {
        const onConfirm = vi.fn();
        const onOpenChange = vi.fn();
        const { rerender } = render(
            <ConfirmDialog
                open={false}
                onOpenChange={onOpenChange}
                trigger={<button type="button">Open confirm</button>}
                title="Remove member?"
                variant="destructive"
                icon={<span data-testid="custom-icon">!</span>}
                onConfirm={onConfirm}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Open confirm" }));
        expect(onOpenChange).toHaveBeenCalledWith(true);
        expect(screen.queryByRole("dialog")).toBeNull();

        rerender(
            <ConfirmDialog
                open
                onOpenChange={onOpenChange}
                trigger={<button type="button">Open confirm</button>}
                title="Remove member?"
                variant="destructive"
                icon={<span data-testid="custom-icon">!</span>}
                onConfirm={onConfirm}
            />,
        );

        const dialog = await screen.findByRole("dialog");
        expect(screen.getByTestId("custom-icon")).toBeTruthy();
        expect(within(dialog).getByRole("button", { name: "Confirm" }).className).toContain(
            "bg-[var(--ui-color-danger-fill)]",
        );
        fireEvent.click(within(dialog).getByRole("button", { name: "Confirm" }));
        expect(onConfirm).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(onOpenChange).toHaveBeenLastCalledWith(false));
        expect(screen.getByRole("dialog")).toBeTruthy();

        rerender(
            <ConfirmDialog open title="Simple confirm" variant="default" onConfirm={onConfirm} />,
        );
        expect(screen.queryByTestId("custom-icon")).toBeNull();
        expect(screen.getByRole("dialog")).toBeTruthy();
    });

    it("shows pending state for async confirmation and closes on resolution", async () => {
        let resolveConfirm: (() => void) | undefined;
        const onConfirm = vi.fn(
            () =>
                new Promise<void>((resolve) => {
                    resolveConfirm = resolve;
                }),
        );

        render(
            <ConfirmDialog
                defaultOpen
                title="Publish?"
                confirmLabel="Publish"
                onConfirm={onConfirm}
            />,
        );

        const confirm = screen.getByRole("button", { name: "Publish" });
        fireEvent.click(confirm);
        expect(onConfirm).toHaveBeenCalledTimes(1);
        expect((confirm as HTMLButtonElement).disabled).toBe(true);
        expect(confirm.getAttribute("aria-busy")).toBe("true");
        expect((screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement).disabled).toBe(
            true,
        );

        await act(async () => {
            resolveConfirm?.();
            await Promise.resolve();
        });
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    });

    it("blocks dismissal while confirmation is pending so no stale error survives reopen", async () => {
        let rejectConfirm: ((reason?: unknown) => void) | undefined;
        const onConfirm = vi.fn(
            () =>
                new Promise<void>((_resolve, reject) => {
                    rejectConfirm = reject;
                }),
        );
        const onOpenChange = vi.fn();

        render(
            <ConfirmDialog
                defaultOpen
                title="Deploy?"
                confirmLabel="Deploy"
                onConfirm={onConfirm}
                onOpenChange={onOpenChange}
            >
                <p>Deploying updates the live workspace.</p>
            </ConfirmDialog>,
        );

        fireEvent.click(screen.getByRole("button", { name: "Deploy" }));
        expect(onConfirm).toHaveBeenCalledTimes(1);

        // Escape, backdrop, and the close button are all ignored while busy.
        fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });
        fireEvent.pointerDown(screen.getByRole("dialog"), { button: 0 });
        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        expect(screen.getByRole("dialog")).toBeTruthy();
        expect(onOpenChange).not.toHaveBeenCalledWith(false);

        // A late rejection surfaces inside the still-open dialog instead of
        // being queued as a stale error for the next open.
        await act(async () => {
            rejectConfirm?.(new Error("Deploy failed"));
            await Promise.resolve();
        });
        await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Deploy failed"));
        expect(screen.getByRole("dialog")).toBeTruthy();

        // Once settled, dismissal works again.
        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it("keeps the dialog open on error, supports closeOnConfirm false, and respects disabled/loading", async () => {
        const onConfirm = vi.fn(() => {
            throw new Error("Quota exceeded");
        });
        const { rerender } = render(
            <ConfirmDialog
                defaultOpen
                title="Upgrade?"
                confirmLabel="Upgrade"
                errorMessage="Try again later"
                onConfirm={onConfirm}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
        await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Quota exceeded"));
        expect(screen.getByRole("dialog")).toBeTruthy();

        rerender(
            <ConfirmDialog
                defaultOpen
                title="Upgrade?"
                confirmLabel="Upgrade"
                errorMessage="Try again later"
                onConfirm={() => {
                    throw "not an error";
                }}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
        await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Try again later"));

        rerender(
            <ConfirmDialog
                defaultOpen
                title="Upgrade?"
                confirmLabel="Upgrade"
                errorMessage="Try again later"
                onConfirm={() => {
                    throw new Error("");
                }}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Upgrade" }));
        await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("Try again later"));

        const keptOpen = vi.fn();
        rerender(
            <ConfirmDialog
                defaultOpen
                title="Keep open"
                confirmLabel="Keep"
                disabled
                closeOnConfirm={false}
                onConfirm={keptOpen}
            />,
        );
        const disabledKeep = screen.getByRole("button", {
            name: "Keep",
        }) as HTMLButtonElement;
        expect(disabledKeep.disabled).toBe(true);
        fireEvent.click(disabledKeep);
        expect(keptOpen).not.toHaveBeenCalled();

        rerender(
            <ConfirmDialog
                defaultOpen
                title="Keep open"
                confirmLabel="Keep"
                closeOnConfirm={false}
                onConfirm={keptOpen}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Keep" }));
        await waitFor(() => expect(keptOpen).toHaveBeenCalledTimes(1));
        expect(screen.getByRole("dialog")).toBeTruthy();

        rerender(
            <ConfirmDialog
                defaultOpen
                title="Busy"
                confirmLabel="Busy confirm"
                loading
                onConfirm={keptOpen}
            />,
        );
        const busyConfirm = screen.getByRole("button", {
            name: "Busy confirm",
        }) as HTMLButtonElement;
        const busyCancel = screen.getByRole("button", { name: "Cancel" }) as HTMLButtonElement;
        expect(busyConfirm.disabled).toBe(true);
        expect(busyCancel.disabled).toBe(true);
        fireEvent.click(busyConfirm);
        fireEvent.click(busyCancel);
        expect(keptOpen).toHaveBeenCalledTimes(1);
    });

    it("closes from the built-in close control and omits optional content", async () => {
        const onOpenChange = vi.fn();
        render(
            <ConfirmDialog
                defaultOpen
                title="Simple"
                confirmLabel="Yes"
                onOpenChange={onOpenChange}
            />,
        );

        expect(screen.queryByText(/cannot be undone/)).toBeNull();
        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
        expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });
});

describe("CopyField", () => {
    it("copies values, shows feedback, supports masking and reveal, and resets status", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        setClipboard(writeText);
        const onCopy = vi.fn();
        const { rerender } = render(
            <CopyField
                label="API key"
                value="secret-value-123"
                description="Keep this key private."
                copyLabel="Copy key"
                copiedLabel="Copied key"
                copyFailedLabel="Failed"
                onCopy={onCopy}
            />,
        );

        const input = screen.getByLabelText("API key") as HTMLInputElement;
        expect(input.value).toBe("secret-value-123");
        expect(input.readOnly).toBe(true);
        expect(input.getAttribute("aria-describedby")).toBeTruthy();
        expect(screen.getByText("Keep this key private.")).toBeTruthy();

        const copyButton = screen.getByRole("button", { name: "Copy key API key" });
        fireEvent.click(copyButton);
        await waitFor(() => expect(writeText).toHaveBeenCalledWith("secret-value-123"));
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied key"));
        expect(onCopy).toHaveBeenCalledWith("secret-value-123");
        expect(copyButton.textContent).toContain("Copied key");

        rerender(
            <CopyField
                label="Webhook secret"
                value="abcdefghijklmnopqrstuvwxyz1234567890"
                maskValue
                revealable
                onCopy={onCopy}
                copyLabel="Copy secret"
                copyFailedLabel="Failed"
            />,
        );
        const maskedInput = screen.getByLabelText("Webhook secret") as HTMLInputElement;
        expect(maskedInput.value).toBe("•".repeat(32));
        const showButton = screen.getByRole("button", { name: "Show value" });
        expect(showButton.getAttribute("aria-pressed")).toBe("false");
        fireEvent.click(showButton);
        expect(maskedInput.value).toBe("abcdefghijklmnopqrstuvwxyz1234567890");
        expect(
            screen.getByRole("button", { name: "Hide value" }).getAttribute("aria-pressed"),
        ).toBe("true");
        fireEvent.click(screen.getByRole("button", { name: "Hide value" }));
        expect(maskedInput.value).toBe("•".repeat(32));

        rerender(<CopyField value="" maskValue revealable />);
        expect((screen.getByLabelText("Value to copy") as HTMLInputElement).value).toBe("");
        rerender(<CopyField value="visible" label="Unmasked" maskValue={false} revealable />);
        expect((screen.getByLabelText("Unmasked") as HTMLInputElement).value).toBe("visible");
        expect(screen.queryByRole("button", { name: "Show value" })).toBeNull();

        const failingWrite = vi.fn().mockRejectedValue(new Error("denied"));
        setClipboard(failingWrite);
        const failedCopy = vi.fn();
        rerender(
            <CopyField
                label="Identifier"
                value="abc"
                copyLabel="Copy id"
                copyFailedLabel="Failed"
                onCopy={failedCopy}
            />,
        );
        fireEvent.click(screen.getByRole("button", { name: "Copy id Identifier" }));
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Failed"));
        expect(failedCopy).not.toHaveBeenCalled();
        expect(screen.getByRole("button", { name: "Failed Identifier" }).textContent).toContain(
            "Failed",
        );
    });

    it("uses the DOM fallback and handles disabled and timer cleanup paths", async () => {
        setClipboard(undefined);
        const execCommand = vi.fn(() => true);
        Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
        const { unmount } = render(<CopyField value="fallback" copyLabel="Copy fallback" />);

        fireEvent.click(screen.getByRole("button", { name: "Copy fallback" }));
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied"));
        expect(execCommand).toHaveBeenCalledWith("copy");
        expect(document.querySelector("textarea")).toBeNull();

        Object.defineProperty(document, "execCommand", {
            configurable: true,
            value: vi.fn(() => false),
        });
        fireEvent.click(screen.getByRole("button", { name: "Copied" }));
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copy failed"));
        unmount();

        Object.defineProperty(document, "execCommand", {
            configurable: true,
            value: undefined,
        });
        const noCommandView = render(<CopyField value="no-command" copyLabel="Copy none" />);
        fireEvent.click(within(noCommandView.container).getByRole("button", { name: "Copy none" }));
        await waitFor(() =>
            expect(within(noCommandView.container).getByRole("status").textContent).toBe(
                "Copy failed",
            ),
        );

        const disabledView = render(<CopyField label="Disabled" value="x" disabled />);
        const disabledCopy = within(disabledView.container).getByRole("button", {
            name: "Copy Disabled",
        }) as HTMLButtonElement;
        expect(disabledCopy.disabled).toBe(true);
        fireEvent.click(disabledCopy);
        expect(within(disabledView.container).getByRole("status").textContent).toBe("");
    });

    it("resets copy feedback after the timeout and clears timers on unmount", async () => {
        vi.useFakeTimers();
        const writeText = vi.fn().mockResolvedValue(undefined);
        setClipboard(writeText);
        const { unmount } = render(<CopyField value="timed" copyLabel="Copy timed" />);
        const button = screen.getByRole("button", { name: "Copy timed" });

        await act(async () => {
            fireEvent.click(button);
            await Promise.resolve();
        });
        expect(screen.getByRole("status").textContent).toBe("Copied");

        await act(async () => {
            fireEvent.click(button);
            await Promise.resolve();
        });
        await act(async () => {
            vi.advanceTimersByTime(2000);
        });
        expect(screen.getByRole("status").textContent).toBe("");

        await act(async () => {
            fireEvent.click(button);
            await Promise.resolve();
        });
        unmount();
        await act(async () => {
            vi.advanceTimersByTime(2000);
        });
    });
});

describe("CodeBlock", () => {
    it("renders headers, line numbers, highlights, wrapping, and copies code", async () => {
        const writeText = vi.fn().mockResolvedValue(undefined);
        setClipboard(writeText);
        const onCopy = vi.fn();
        const code = 'const value = "hello";\n\nconsole.log(value);';
        const { rerender } = render(
            <CodeBlock
                label="example.ts"
                language="ts"
                code={code}
                showLineNumbers
                highlightLines={[2]}
                wrap
                copiedLabel="Copied!"
                onCopy={onCopy}
                className="custom-code"
            />,
        );

        expect(screen.getByText("example.ts")).toBeTruthy();
        expect(screen.getByText("ts")).toBeTruthy();
        expect(screen.getByText("1")).toBeTruthy();
        expect(screen.getByText("3")).toBeTruthy();
        expect(document.querySelector('[data-highlighted="true"]')).toBeTruthy();
        expect(document.querySelector("pre")?.className).toContain("whitespace-pre-wrap");
        expect(document.querySelector("pre")?.className).toContain("break-words");
        expect(document.querySelector(".custom-code")).toBeTruthy();

        const copy = screen.getByRole("button", { name: "Copy" });
        fireEvent.click(copy);
        await waitFor(() => expect(writeText).toHaveBeenCalledWith(code));
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied!"));
        expect(onCopy).toHaveBeenCalledWith(code);
        expect(copy.textContent).toContain("Copied!");

        rerender(
            <CodeBlock
                label="example.ts"
                language="ts"
                code={code}
                highlightLines={[1]}
                copyable={false}
            />,
        );
        expect(screen.queryByRole("button", { name: "Copy" })).toBeNull();
        expect(document.querySelector("pre")?.className).not.toContain("whitespace-pre-wrap");
        expect(document.querySelector('[data-highlighted="true"]')).toBeTruthy();

        rerender(<CodeBlock code="plain" copyable={false} />);
        expect(screen.queryByText("plain")?.closest("pre")).toBeTruthy();
        expect(document.querySelector("[role='status']")?.textContent).toBe("");
    });

    it("reports copy failures and supports custom labels", async () => {
        const writeText = vi.fn().mockRejectedValue(new Error("blocked"));
        setClipboard(writeText);
        const onCopy = vi.fn();
        render(
            <CodeBlock
                code="echo hi"
                copyLabel="Copy snippet"
                copyFailedLabel="Copy blocked"
                onCopy={onCopy}
            />,
        );

        const copy = screen.getByRole("button", { name: "Copy snippet" });
        fireEvent.click(copy);
        await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copy blocked"));
        expect(onCopy).not.toHaveBeenCalled();
        expect(copy.textContent).toContain("Copy blocked");
    });

    it("resets copy feedback after the timeout and cleans up on unmount", async () => {
        vi.useFakeTimers();
        setClipboard(vi.fn().mockResolvedValue(undefined));
        const { unmount } = render(<CodeBlock code="line" label="snippet" copiedLabel="Done" />);
        const copy = screen.getByRole("button", { name: "Copy" });

        await act(async () => {
            fireEvent.click(copy);
            await Promise.resolve();
        });
        expect(screen.getByRole("status").textContent).toBe("Done");
        await act(async () => {
            vi.advanceTimersByTime(2000);
        });
        expect(screen.getByRole("status").textContent).toBe("");

        await act(async () => {
            fireEvent.click(copy);
            await Promise.resolve();
        });
        unmount();
        await act(async () => {
            vi.advanceTimersByTime(2000);
        });
    });

    it("resets copy failure feedback after the timeout", async () => {
        vi.useFakeTimers();
        setClipboard(vi.fn().mockRejectedValue(new Error("denied")));
        render(<CodeBlock code="line" copyFailedLabel="Blocked" />);
        const copy = screen.getByRole("button", { name: "Copy" });

        await act(async () => {
            fireEvent.click(copy);
            await Promise.resolve();
        });
        expect(screen.getByRole("status").textContent).toBe("Blocked");
        await act(async () => {
            vi.advanceTimersByTime(2000);
        });
        expect(screen.getByRole("status").textContent).toBe("");
    });
});
