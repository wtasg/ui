"use client";

import * as React from "react";
import { File as FileIcon, Upload, X } from "lucide-react";
import { cn } from "../utils/cn";

export interface FileUploadProps extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue" | "onError"
> {
    /** Accepted MIME types or file extensions, passed to the file input. */
    accept?: string;
    /** Allows selecting multiple files. */
    multiple?: boolean;
    /** Disables selection, dropping, and removal. */
    disabled?: boolean;
    /** Maximum file size in bytes. */
    maxSize?: number;
    /** Maximum number of files kept when multiple selection is enabled. */
    maxFiles?: number;
    /** Controlled list of files. */
    files?: File[];
    /** Initial files for uncontrolled usage. */
    defaultFiles?: File[];
    /** Called with the next file list after additions or removals. */
    onFilesChange?: (files: File[]) => void;
    /** Called whenever validation reports one or more errors. */
    onError?: (errors: string[]) => void;
    /** Accessible label and dropzone heading. */
    label?: React.ReactNode;
    /** Supporting dropzone description. */
    description?: React.ReactNode;
    /** Text announcing the maximum number/size of files. */
    hint?: React.ReactNode;
    /** Text of the browse call-to-action. */
    buttonLabel?: string;
    /** Shows the selected file list below the dropzone. */
    showFileList?: boolean;
    /** Form field name for the underlying file input. */
    name?: string;
    /** Input element id. */
    id?: string;
}

function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return `${bytes} B`;
    }
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function sameFiles(left: File[], right: File[]): boolean {
    return left.length === right.length && left.every((file, index) => file === right[index]);
}

function matchesAccept(file: File, accept?: string): boolean {
    if (!accept || !accept.trim()) {
        return true;
    }
    const tokens = accept
        .split(",")
        .map((token) => token.trim().toLowerCase())
        .filter(Boolean);
    if (tokens.length === 0) {
        return true;
    }
    const fileName = file.name.toLowerCase();
    const fileType = file.type.toLowerCase();
    return tokens.some((token) => {
        if (token === "*/*") {
            return true;
        }
        if (token.startsWith(".")) {
            return fileName.endsWith(token);
        }
        if (token.endsWith("/*")) {
            const prefix = token.slice(0, -1);
            return fileType.startsWith(prefix);
        }
        return fileType === token;
    });
}

/**
 * Accessible file upload and drag-and-drop dropzone with optional validation,
 * controlled/uncontrolled file state, and a removable file list.
 */
const FileUpload = React.forwardRef<HTMLDivElement, FileUploadProps>(
    (
        {
            accept,
            multiple = false,
            disabled = false,
            maxSize,
            maxFiles,
            files,
            defaultFiles,
            onFilesChange,
            onError,
            label = "Upload files",
            description = "Drag and drop files here, or click to browse.",
            hint,
            buttonLabel = "Choose files",
            showFileList = true,
            name,
            id,
            className,
            ...props
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;
        const descriptionId = `${inputId}-description`;
        const errorsId = `${inputId}-errors`;
        const inputRef = React.useRef<HTMLInputElement>(null);
        const [internalFiles, setInternalFiles] = React.useState<File[]>(defaultFiles ?? []);
        const [errors, setErrors] = React.useState<string[]>([]);
        const [dragging, setDragging] = React.useState(false);
        const currentFiles = files ?? internalFiles;

        React.useEffect(() => {
            const input = inputRef.current;
            if (!input || typeof DataTransfer === "undefined") {
                return;
            }
            const dataTransfer = new DataTransfer();
            for (const file of currentFiles) {
                dataTransfer.items.add(file);
            }
            input.files = dataTransfer.files;
        }, [currentFiles]);

        const updateFiles = (nextFiles: File[]) => {
            if (files === undefined) {
                setInternalFiles(nextFiles);
            }
            onFilesChange?.(nextFiles);
        };

        const ingestFiles = (incoming: File[]) => {
            const firstFile = incoming[0];
            if (disabled || !firstFile) {
                return;
            }

            const nextErrors: string[] = [];
            let nextFiles: File[];

            if (!multiple) {
                const file = firstFile;
                if (!matchesAccept(file, accept)) {
                    nextErrors.push(`${file.name} is not an accepted file type.`);
                    nextFiles = currentFiles;
                } else if (maxSize !== undefined && file.size > maxSize) {
                    nextErrors.push(
                        `${file.name} is larger than the ${formatFileSize(maxSize)} limit.`,
                    );
                    nextFiles = currentFiles;
                } else {
                    nextFiles = [file];
                }
            } else {
                nextFiles = [...currentFiles];
                const capacity =
                    maxFiles === undefined
                        ? Number.POSITIVE_INFINITY
                        : maxFiles - currentFiles.length;
                const maxFilesMessage = `You can upload up to ${maxFiles} ${
                    maxFiles === 1 ? "file" : "files"
                }.`;

                if (capacity <= 0) {
                    nextErrors.push(maxFilesMessage);
                } else {
                    for (const file of incoming) {
                        if (!matchesAccept(file, accept)) {
                            nextErrors.push(`${file.name} is not an accepted file type.`);
                            continue;
                        }
                        if (maxSize !== undefined && file.size > maxSize) {
                            nextErrors.push(
                                `${file.name} is larger than the ${formatFileSize(maxSize)} limit.`,
                            );
                            continue;
                        }
                        const duplicate = nextFiles.some(
                            (existing) =>
                                existing.name === file.name &&
                                existing.size === file.size &&
                                existing.lastModified === file.lastModified,
                        );
                        if (duplicate) {
                            continue;
                        }
                        if (nextFiles.length - currentFiles.length >= capacity) {
                            nextErrors.push(maxFilesMessage);
                            break;
                        }
                        nextFiles.push(file);
                    }
                }
            }

            setErrors(nextErrors);
            if (nextErrors.length > 0) {
                onError?.(nextErrors);
            }
            if (!sameFiles(nextFiles, currentFiles)) {
                updateFiles(nextFiles);
            }
        };

        const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
            const selected = event.target.files ? Array.from(event.target.files) : [];
            event.target.value = "";
            ingestFiles(selected);
        };

        const handleDragEnter = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            if (!disabled) {
                setDragging(true);
            }
        };

        const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
        };

        const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setDragging(false);
            }
        };

        const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
            event.preventDefault();
            setDragging(false);
            if (disabled) {
                return;
            }
            ingestFiles(Array.from(event.dataTransfer?.files ?? []));
        };

        const removeFile = (index: number) => {
            if (disabled) {
                return;
            }
            const nextFiles = currentFiles.filter((_, fileIndex) => fileIndex !== index);
            setErrors([]);
            updateFiles(nextFiles);
        };

        return (
            <div ref={ref} className={cn("w-full space-y-2", className)} {...props}>
                <input
                    ref={inputRef}
                    id={inputId}
                    name={name}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    onChange={handleInputChange}
                    aria-describedby={cn(descriptionId, errors.length > 0 && errorsId) || undefined}
                    className="peer sr-only"
                />
                <label
                    htmlFor={inputId}
                    data-dragging={dragging ? "true" : undefined}
                    onDragEnter={handleDragEnter}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={cn(
                        "flex min-h-36 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-border bg-surface p-6 text-center transition-colors hover:border-primary-400 focus-within:ring-2 focus-within:ring-primary-500 focus-within:ring-offset-2 peer-focus-visible:ring-2 peer-focus-visible:ring-primary-500 peer-focus-visible:ring-offset-2",
                        dragging && "border-primary-500 bg-primary-50 dark:bg-primary-950/40",
                        disabled && "cursor-not-allowed opacity-60",
                    )}
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-muted text-muted-foreground">
                        <Upload aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-foreground">{label}</span>
                    <span id={descriptionId} className="max-w-md text-xs text-muted-foreground">
                        {description}
                    </span>
                    {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
                    <span className="pointer-events-none mt-1 inline-flex h-8 items-center rounded-md bg-primary-600 px-3 text-xs font-medium text-white">
                        {buttonLabel}
                    </span>
                </label>

                {errors.length > 0 ? (
                    <ul
                        id={errorsId}
                        role="alert"
                        className="space-y-1 rounded-md border border-[var(--ui-color-danger-border)] bg-[var(--ui-color-danger-soft)] px-3 py-2 text-xs text-[var(--ui-color-danger-text)]"
                    >
                        {errors.map((error) => (
                            <li key={error}>{error}</li>
                        ))}
                    </ul>
                ) : null}

                {showFileList && currentFiles.length > 0 ? (
                    <ul aria-label="Selected files" className="space-y-1.5">
                        {currentFiles.map((file, index) => (
                            <li
                                key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                                className="flex items-center gap-3 rounded-md border border-border bg-surface px-3 py-2 text-sm"
                            >
                                <FileIcon
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-muted-foreground"
                                />
                                <span className="min-w-0 flex-1">
                                    <span className="block truncate font-medium text-foreground">
                                        {file.name}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                        {formatFileSize(file.size)}
                                    </span>
                                </span>
                                <button
                                    type="button"
                                    aria-label={`Remove ${file.name}`}
                                    disabled={disabled}
                                    onClick={() => removeFile(index)}
                                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50"
                                >
                                    <X aria-hidden="true" className="h-4 w-4" />
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : null}
            </div>
        );
    },
);
FileUpload.displayName = "FileUpload";

/** Alias for {@link FileUpload} for consumers that prefer the dropzone name. */
const Dropzone = FileUpload;

export { FileUpload, Dropzone };
