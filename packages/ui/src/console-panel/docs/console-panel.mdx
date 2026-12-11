# Console panel

A complete REPL-ish console in one frame: header (title, line count, clear), scrollable command/output/error transcript, a prompt input line and a dotmatrix footer. It reuses the shipped `Terminal` line shape; `TerminalPane` is the borderless body+input building block, while ConsolePanel is the finished framed surface.

## When to use

- Use it for embedded consoles, playgrounds and devtools where one panel must feel like a working REPL.
- Use `TerminalPane` when composing your own window chrome (header + tabs + pane).
- Use `OutputPane` for captured stdout without prompts or input.

## Install

```tsx
import { ConsolePanel } from "@kumi/ui/console-panel"
```

## Usage

```tsx
<ConsolePanel
  lines={lines}
  promptContext="kumi"
  onSubmit={run}
  onClear={() => setLines([])}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines` | `ConsolePanelLine[]` | `[]` | `command` / `output` / `error` lines, newest last |
| `title` | `string` | `"Console"` | Header title and log region label |
| `promptLabel` | `string` | `">"` | Prompt glyph in the brand colour |
| `promptContext` | `string` | — | Short context before the prompt |
| `onSubmit` | `(input) => void` | — | Trimmed input on Enter; field clears itself |
| `onClear` | `() => void` | — | Renders the header clear button when set |
| `showInput` / `showFooter` | `boolean` | `true` | Toggle the input row or the dotmatrix footer |
| `variant` | `"default" \| "flush"` | `"default"` | Bordered panel, or flush inside a surface |

Slots: `console-panel`, `console-panel-body`, `console-panel-input-row`.

## Accessibility

- The transcript is a `role="log"` live region scrolling internally; long lines wrap at 390px instead of overflowing the panel.
- Clear is a labelled icon button; the input is a labelled native field composed from `Input` with a visible focus ring.

## Do / don't

- Do handle a `clear` command (and the header button) in your own state — the panel only reports intent.
- Don't feed unbounded arrays; trim scrollback in your submit handler.

## Motion & interaction

New lines fade in once (s02-overlay-in); clear and input targets are at least 44px. The log body scrolls internally with overscroll-contain. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
