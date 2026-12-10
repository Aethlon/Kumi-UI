# PromptBar

PromptBar is the agent-prompt preset: it composes the shipped PromptComposer with prompt defaults (placeholder `Ask anything…`, streaming send/stop morph, keyboard-hint footer, optional counter) and density variants. Reach for it when you want the full prompt behaviour without hand-wiring PromptComposer slots.

## Differentiation

- **PromptBar vs ComposerBar** — ComposerBar is a slot-only generic shell (no text state, no streaming). PromptBar owns prompt semantics and delegates rendering to PromptComposer.
- **PromptBar vs ChatInput** — ChatInput is human-to-human messaging (attach/mic, no stop state). PromptBar is for instructing a running agent.

## When to use

- Agent consoles, run detail views, and command surfaces anchored at the bottom of a conversation.

## When not to use

- Plain chat threads — use ChatInput. Custom slot assemblies — use ComposerBar + PromptComposer directly.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled prompt text |
| `onSubmit` | `(value: string) => void` | — | Trimmed prompt on Enter/send |
| `placeholder` | `string` | `"Ask anything…"` | Field hint |
| `streaming` / `onStop` | `boolean` / handler | `false` | Stop-button state while the agent runs |
| `attachments` | `ReactNode` | — | Chips/tray above the field |
| `leftActions` / `rightActions` | `ReactNode` | — | Action-row slots |
| `footer` | `ReactNode` | hints | Footer line override |
| `variant` | `default \| compact \| hero` | `default` | Shell density preset |

## Accessibility

The composed field keeps PromptComposer's `aria-label="Prompt"`, Enter-to-send / Shift+Enter-newline contract, and IME guard. While streaming, submit is blocked, the wrapper reports `aria-busy`, and the button is labelled `Stop generating`.

## Motion

All motion is inherited from PromptComposer (smooth-ease focus ring, send↔stop morph). No springs.
