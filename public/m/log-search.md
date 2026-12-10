# Log search

A search field built for logs: dotmatrix input, a live `current / total` match count, prev/next buttons, and keyboard flow — Enter for next match, Shift+Enter for previous, Escape to clear. The parent owns matching and scrolling; `LogViewerPro` wires it to its rows.

## When to use

- Use it above any log list with match navigation, or standalone inside `LogViewerPro`.
- Use `SearchInput` for generic content search without match counts.
- Use the bare filter field in `LogFilterBar` when you only need to narrow the list.

## Install

```tsx
import { LogSearch } from "@kumi/ui/log-search"
```

## Usage

```tsx
<LogSearch
  value={query}
  onValueChange={setQuery}
  matchCount={matches.length}
  currentMatch={current}
  onNext={nextMatch}
  onPrev={prevMatch}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | `""` | Controlled or uncontrolled query |
| `onValueChange` | `(value) => void` | — | Fired on typing, clear button and Escape |
| `matchCount` | `number` | — | Total matches; count hides when undefined |
| `currentMatch` | `number` | 1 | 1-based index shown as `2 / 4` |
| `onNext` / `onPrev` | `() => void` | — | Enter / Shift+Enter and the caret buttons |
| `variant` | `"default" \| "boxed"` | `"default"` | Bare row, or a bordered search box |

Slot: `log-search`, `log-search-count`.

## Accessibility

- The count is a polite live region (`2 / 4`, `0 / 0` when nothing matches); nav buttons disable at zero matches.
- The field keeps a visible focus ring and shrinks around the count at 390px instead of overflowing.

## Do / don't

- Do reset `currentMatch` to 1 whenever the query changes.
- Don't call `onNext` on a zero-match query from your own shortcuts — the buttons already guard it.
