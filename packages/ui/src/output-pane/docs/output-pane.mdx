# Output pane

A plain scrolling stdout/stderr surface with a title, dotmatrix line count and a clear action. It is the display half of a command runner — `TerminalPane` adds prompts and a live input line on top of the same scroll behaviour.

## When to use

- Use it under a build/run button that captures process output as lines.
- Use `TerminalPane` when output arrives as shell commands with prompts.
- Use `LogViewer` / `LogViewerPro` when lines carry timestamps and levels.

## Install

```tsx
import { OutputPane } from "@kumi/ui/output-pane"
```

## Usage

```tsx
<OutputPane
  title="stdout"
  lines={[{ text: "compiled in 1.2s", tone: "success" }, "plain line"]}
  onClear={() => setLines([])}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `(string \| OutputPaneLine)[]` | `[]` | Strings render as default stdout |
| `tone` (per line) | `"default" \| "success" \| "error" \| "muted"` | `"default"` | Semantic line colour |
| `title` | `string` | — | Header title and log region label |
| `onClear` | `() => void` | — | Renders Clear (disabled while empty); parent owns the lines |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered card, or flush inside a panel |

Slots: `output-pane`, `output-pane-body`.

## Accessibility

- Output is a `role="log"` live region that scrolls internally; at 390px lines wrap anywhere instead of forcing horizontal page scroll.
- Clear is a labelled button with a visible focus ring, at least 44px tall on touch screens, and is disabled when there is nothing to clear. The body scrolls with `overscroll-contain` so output never chains to the page at 390px.

## Motion

- Each arriving line mounts with a short pop-in entrance (existing lines keep their key, so only the new line animates); reduced motion renders lines instantly.

## Do / don't

- Do let the parent own `lines` and trim old entries itself — the pane only displays and scrolls.
- Don't reuse it for timestamped, levelled logs; that is what the log family is for.
