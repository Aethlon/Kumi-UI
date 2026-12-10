# PromptActions

PromptActions is the prompt-specific action row: optional context controls (mode pickers, tool toggles), an optional attach button, and the shipped SendButton that morphs into a stop button while the agent streams. Pair it with PromptField, or use PromptBar for the complete preset.

## Differentiation

- **PromptActions vs ComposerActions** — ComposerActions is the generic attach/mic/send row with a mic `aria-pressed` toggle. PromptActions has no mic contract; it is streaming-first (send↔stop) with a context slot at the row start.
- **PromptActions vs PromptBar** — PromptBar composes the whole prompt surface; PromptActions is just the row.

## When to use

- Hand-assembled agent prompt surfaces (PromptField + PromptActions inside a ComposerBar).

## When not to use

- Human chat (mic/attach) — use ComposerActions or ChatInput. Comments — use CommentBox.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubmit` / `onStop` | `() => void` | — | Run / stop handlers |
| `streaming` | `boolean` | `false` | Send becomes `Stop generating` |
| `canSend` | `boolean` | — | `false` disables send (stop stays enabled) |
| `onAttach` | `() => void` | — | Renders the attach button |
| `children` | `ReactNode` | — | Context controls at the row start |
| `trailingActions` | `ReactNode` | — | Controls before send/stop |
| `variant` / `size` | `default \| compact` / `sm \| md` | `default` / `md` | Row density |

## Accessibility

Icon buttons carry `aria-label`s from the shipped primitives; the send/stop button announces `Send message` or `Stop generating`. While streaming, `aria-busy` is set on the row and stop remains enabled even when `canSend` is false. A screen-reader status line announces "Agent running" / "Agent idle". Icon targets are 44px on touch and tighten on desktop.

## Motion

Send↔stop morph is a 200ms smooth-ease opacity/translate tween in SendButton; row color transitions use the snappy ease. `prefers-reduced-motion` collapses the morph to its end state.
