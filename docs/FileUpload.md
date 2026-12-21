# FileUpload Component

**Status:** Stable

Accessible file upload and drag-and-drop dropzone with single or multiple selection, size and count validation, controlled or uncontrolled files, and a removable file list.

## Usage Example

```tsx
import { FileUpload } from "@wtasnorg/ui";

function Example() {
  return (
    <FileUpload
      label="Upload documents"
      hint="PDF or PNG up to 5 MB"
      accept=".pdf,.png"
      multiple
      maxFiles={3}
      maxSize={5 * 1024 * 1024}
      onFilesChange={(files) => console.log(files)}
    />
  );
}
```

## Props

### `FileUpload`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `accept` | `string` | No | Accepted MIME types or file extensions, passed to the file input. |
| `multiple` | `boolean` | No | Allows selecting multiple files. |
| `disabled` | `boolean` | No | Disables selection, dropping, and removal. |
| `maxSize` | `number` | No | Maximum file size in bytes. |
| `maxFiles` | `number` | No | Maximum number of files kept when multiple selection is enabled. |
| `files` | `File[]` | No | Controlled list of files. |
| `defaultFiles` | `File[]` | No | Initial files for uncontrolled usage. |
| `onFilesChange` | `((files: File[]) => void)` | No | Called with the next file list after additions or removals. |
| `onError` | `((errors: string[]) => void)` | No | Called whenever validation reports one or more errors. |
| `label` | `ReactNode` | No | Accessible label and dropzone heading. |
| `description` | `ReactNode` | No | Supporting dropzone description. |
| `hint` | `ReactNode` | No | Text announcing the maximum number/size of files. |
| `buttonLabel` | `string` | No | Text of the browse call-to-action. |
| `showFileList` | `boolean` | No | Shows the selected file list below the dropzone. |
| `name` | `string` | No | Form field name for the underlying file input. |
| `id` | `string` | No | Input element id. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

### `Dropzone`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `accept` | `string` | No | Accepted MIME types or file extensions, passed to the file input. |
| `multiple` | `boolean` | No | Allows selecting multiple files. |
| `disabled` | `boolean` | No | Disables selection, dropping, and removal. |
| `maxSize` | `number` | No | Maximum file size in bytes. |
| `maxFiles` | `number` | No | Maximum number of files kept when multiple selection is enabled. |
| `files` | `File[]` | No | Controlled list of files. |
| `defaultFiles` | `File[]` | No | Initial files for uncontrolled usage. |
| `onFilesChange` | `((files: File[]) => void)` | No | Called with the next file list after additions or removals. |
| `onError` | `((errors: string[]) => void)` | No | Called whenever validation reports one or more errors. |
| `label` | `ReactNode` | No | Accessible label and dropzone heading. |
| `description` | `ReactNode` | No | Supporting dropzone description. |
| `hint` | `ReactNode` | No | Text announcing the maximum number/size of files. |
| `buttonLabel` | `string` | No | Text of the browse call-to-action. |
| `showFileList` | `boolean` | No | Shows the selected file list below the dropzone. |
| `name` | `string` | No | Form field name for the underlying file input. |
| `id` | `string` | No | Input element id. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Subcomponents & Utilities

### `Dropzone`

_Component_

Alias for {@link FileUpload} for consumers that prefer the dropzone name.


## Types

- `FileUploadProps` — Props for the FileUpload component and Dropzone alias.
