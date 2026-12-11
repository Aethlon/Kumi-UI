# Log viewer pro

The working log viewer: multi-level filter chips with counts, search with match navigation and highlighting, and a word-wrap toggle over internally scrolling `LogRow` lines. The shipped `LogViewer` is the simple snapshot — one segmented level filter, no search, no wrap; reach for Pro when a settled log needs finding things in.

## When to use

- Use it for settled, inspectable logs (CI output, agent transcripts, audit trails).
- Use `LogStream` for a live tailing feed without filters.
- Use `LogViewer` for a read-only summary card.

## Install

```tsx
import { LogViewerPro } from "@kumi/ui/log-viewer-pro"
```

## Usage

```tsx
<LogViewerPro lines={lines} />
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `LogViewerProLine[]` | — | `id`, `time`, `level`, `text` per line |
| `title` | `string` | `"Logs"` | Header title and log region label |
| `levels` / `defaultLevels` | `LogViewerProLevel[]` | all levels | Controlled or uncontrolled visible levels |
| `onLevelsChange` | `(levels) => void` | — | Fired by the level chips |
| `wrap` / `defaultWrap` | `boolean` | `false` | Controlled or uncontrolled word wrap |
| `onWrapChange` | `(wrap) => void` | — | Fired by the Wrap switch |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered card, or flush inside a panel |

Composes `LogFilterBar` (chips), `LogSearch` (query + prev/next) and `LogRow` (lines, highlight, wrap). Slots: `log-viewer-pro`, `log-viewer-pro-body`.

## Accessibility

- Level chips are toggle buttons (`aria-pressed`) with counts; Wrap is a labelled switch; the match count is a polite live region.
- Prev/Next navigation scrolls the current match into view (best-effort) and marks it with `data-current-match`; the body scrolls internally (`overscroll-contain`) and wraps at 390px instead of overflowing. The visible-line count is a polite live region.

## Motion

- The current-match highlight and header count tween/pop on change (`--ease-snappy`); reduced motion renders the end state instantly.

## Do / don't

- Do treat an empty level selection as "show nothing" — the empty state prompts the user to loosen filters.
- Don't put a second search box beside this viewer; LogSearch is built in.
