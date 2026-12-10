# Streaming Table

Controlled table whose rows append as a stream lands — the newest row stays highlighted with a trailing caret while `streaming` is on.

## Installation

```bash
npx shadcn@latest add @kumi/streaming-table
```

## Usage

```tsx
import { StreamingTable } from "@kumi/ui/streaming-table"

<StreamingTable
  columns={[
    { key: "name", label: "Candidate" },
    { key: "status", label: "Status" },
    { key: "score", label: "Score", align: "right" },
  ]}
  rows={rows}
  streaming
/>
```

## API

- `columns` — `{ key, label, align? }[]` in display order; `align` is `left | center | right`.
- `rows` — controlled `Record<string, ReactNode>[]`; append an entry to stream a new row.
- `streaming` — highlight the last row, trail a `StreamingCursor` in its last cell, and announce appends politely.
- `caption` — optional table caption in dotmatrix type.
- `emptyLabel` — text for the empty row. Defaults to `No rows yet`.
- `variant` — `default | quiet`. `size` — `sm | md` cell density.
- Standard div props are forwarded to the scroll wrapper.

## Accessibility

Native table semantics (`scope="col"` headers) are preserved. When `streaming` is on, the wrapper is a polite live region (`aria-live="polite"`) and the caption carries a printed "Streaming" word next to its decorative brand dot — keep row counts small so announcements stay useful. The wrapper scrolls horizontally at 390px instead of squeezing columns.

## Motion

Each appended row mounts with a short rise-and-settle (`s02-item-in`, 240ms `--ease-snappy`); positional keys mean rows already on screen never replay. The newest streaming row stays highlighted (`data-latest`) with a trailing caret, and the caption dot breathes while rows are arriving. Under `prefers-reduced-motion` the entrance is parked at its final state.

## When to use

- Incremental results from an agent run, extraction, or ranking pass.
- Any table that fills in as tokens or tool calls return rows.

## When not to use

- Sortable or paginated data grids — use `DataTable` for interactive tables.
- Long static reports; render a plain table instead.
