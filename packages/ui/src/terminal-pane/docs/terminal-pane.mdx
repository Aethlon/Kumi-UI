# Terminal pane

The working body of a terminal: scrollable scrollback plus a live prompt input line. It reuses the shipped `Terminal` line shape (`command` / `output` / `error`) but stays composable — drop it under a `TerminalHeader` and `TerminalTabs` instead of the shipped fixed window.

## When to use

- Use it as the body of a custom terminal window, REPL, or dev console you feed with your own lines.
- Use the shipped `Terminal` for a static, read-only transcript card.
- Use `ConsolePanel` when you want the whole framed panel (header, body, input, footer) in one component.

## Install

```tsx
import { TerminalPane } from "@kumi/ui/terminal-pane"
```

## Usage

```tsx
<TerminalPane
  lines={lines}
  promptContext="jenit@kumi ~/grid"
  onSubmit={(command) => run(command)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `TerminalPaneLine[]` | `[]` | Scrollback lines, newest last |
| `promptLabel` | `string` | `"$"` | Prompt glyph on command lines and the input row |
| `promptContext` | `string` | — | `user@host cwd` prefix before the prompt |
| `onSubmit` | `(command: string) => void` | — | Trimmed command on Enter; input clears itself |
| `showInput` | `boolean` | `true` | Hide the input row for a read-only pane |
| `placeholder` | `string` | `"Type a command…"` | Input placeholder |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered card, or flush inside your own window |

Slots: `terminal-pane`, `terminal-pane-body`, `terminal-pane-input-row`.

## Accessibility

- Scrollback is a `role="log"` live region; the body scrolls internally at 390px and long lines wrap anywhere instead of overflowing.
- The input is a labelled native input composed from `Input`; Enter submits, empty input is ignored.

## Do / don't

- Do append the submitted command yourself in `onSubmit` — the pane only reports it.
- Don't feed unbounded line arrays; trim scrollback in your state handler.
