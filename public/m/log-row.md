# Log row

One timestamped, levelled log line: dotmatrix time, a semantic level dot and label, and the message. This is the row the shipped `LogViewer` draws inline, extracted so streams, build logs and pro viewers share exactly one rendering — including wrap mode and search-match highlighting.

## When to use

- Use it to compose a custom log list, or reuse it inside `LogStream` / `LogViewerPro`.
- Use the shipped `LogViewer` when you want a finished card with its own level filter.

## Install

```tsx
import { LogRow } from "@kumi/ui/log-row"
```

## Usage

```tsx
<LogRow time="08:42:03" level="warn" message="retrying request" highlight="retry" />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `string` | — | Dotmatrix timestamp before the level |
| `level` | `"debug" \| "info" \| "success" \| "warn" \| "error"` | `"info"` | Dot and label colour |
| `message` | `string` | — | Line text (children overrides) |
| `highlight` | `string` | — | Case-insensitive substring marked in the message |
| `wrap` | `boolean` | `false` | Wrap long messages; default truncates with ellipsis |
| `variant` | `"default" \| "quiet"` | `"default"` | Hover wash on or off |

Slot: `log-row` (with `data-level`).

## Accessibility

- Level is text plus a dot, never colour alone; the timestamp is tabular dotmatrix so columns stay aligned.
- Truncation is the mobile default: a 390px row never forces horizontal page scroll. Set `wrap` when the full line must be readable.
- Highlighted rows carry `data-highlighted="true"` and each match is a `<mark>`; the highlight colour is never the only signal — the level word and timestamp stay printed.

## Motion

- The hover wash and highlight tint tween colour only (`--ease-snappy`, 150ms) and collapse under `prefers-reduced-motion`.

## Do / don't

- Do keep times in one format per list (`HH:MM:SS`) so the column scans vertically.
- Don't nest interactive controls inside a row; put row actions in the containing viewer.
