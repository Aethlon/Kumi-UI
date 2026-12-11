# Export Table

Table that builds a CSV payload from its rows and copies it to the clipboard, with a visible payload preview.

## When to use

- Use it when readers need spreadsheet-ready data without a download flow.
- Do not use it for file downloads — there is no blob or anchor download.

## Install

```tsx
import { ExportTable } from "@kumi/ui/export-table"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| columns | ExportTableColumn[] | — | Set `csvValue(row)` for a custom CSV cell |
| rows | ExportTableRow[] | — | Rows with a stable `id` |
| copyLabel / copiedLabel | string | "Copy CSV" / "Copied" | Button labels |
| showPreview | boolean | true | Show the collapsible CSV payload preview |
| onCopyCsv | (csv, rows) => void | — | Called with the exact payload before copying |
| caption / label | string | "Export table" | Accessible table name |

CSV cells follow RFC 4180 quoting: values containing commas, quotes, or newlines are quoted and quotes doubled.

## Variants

`variant: default | quiet`, `size: sm | md`.

## Accessibility

- Copy status is announced via an `aria-live="polite"` line.
- If the clipboard is unavailable, the payload preview stays visible as the fallback.
- Clipboard access happens only inside the click handler, never during render.
- The CSV payload preview opens through a staged `grid-template-rows` reveal with `aria-expanded`; copy feedback pops the status line and icon, and resets when the data changes.

## Do / Don't

- Do use `csvValue` when displayed text differs from export text.
- Don't export secrets — the payload is plain visible text in the preview.
