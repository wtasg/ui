# Pagination Component

**Status:** Stable

Accessible pagination navigation with first/previous/next/last controls, compact page ranges, ellipsis handling, and current-page semantics.

## Usage Example

```tsx
import { useState } from "react";
import { Pagination } from "@wtasnorg/ui";

function Example() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={12} onPageChange={setPage} />;
}
```

## Props

### `Pagination`

| Prop | Type | Required | Description |
| --- | --- | --- | --- |
| `page` | `number` | Yes | Current page number, starting at 1. |
| `pageCount` | `number` | Yes | Total number of pages. |
| `onPageChange` | `(page: number) => void` | Yes | Called with the next page number when navigation is requested. |
| `siblingCount` | `number` | No | Number of sibling pages shown around the current page. Defaults to 1. |
| `showEdges` | `boolean` | No | Shows first/last page buttons when true. Defaults to true. |
| `disabled` | `boolean` | No | Disables all pagination buttons. |
| `ariaLabel` | `string` | No | Accessible label for the navigation landmark. |

_Also accepts standard HTML/React DOM attributes for the underlying element._

## Types

- `PaginationProps`
