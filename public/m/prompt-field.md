# PromptField

PromptField is the prompt-specific auto-growing textarea: `Prompt` labelling and agent placeholder by default, Enter-to-send with an IME guard, and a `streaming` state that blocks submit while a run is in flight (pair it with PromptActions, whose send button becomes stop).

## Differentiation

- **PromptField vs ComposerField** — ComposerField is the generic drafting field (boxed option, `enterToSend` toggle, `maxRows`-first). PromptField is bare-by-default for prompt shells and is streaming-aware.
- **PromptField vs PromptBar** — PromptBar is the complete preset (field + actions + footer via PromptComposer). PromptField is only the field, for hand-assembled prompt surfaces.

## When to use

- Custom agent prompt surfaces built from PromptField + PromptActions.

## When not to use

- Human messaging drafts — use ComposerField or ChatInput. Comments — use CommentBox.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` / `onValueChange` | `string` / handler | — | Controlled prompt text |
| `onSubmit` | `(value: string) => void` | — | Trimmed prompt on Enter; blocked while streaming |
| `label` | `string` | `"Prompt"` | Screen-reader label + `aria-label` |
| `placeholder` | `string` | `"Message the agent…"` | Field hint |
| `streaming` | `boolean` | `false` | Blocks submit, sets `aria-busy` |
| `maxLength` / `maxRows` | `number` | `10` rows | Counter cap / growth cap |
| `variant` | `bare \| boxed` | `bare` | In-shell transparent, or standalone surface |

## Accessibility

A screen-reader-only label is linked to the textarea. Enter submits outside IME composition; Shift+Enter inserts a newline. While streaming the field stays editable but submit is a no-op — announce that state in surrounding copy.

## Motion

Snappy-ease color transitions; instant auto-grow capped at 200px before internal scroll. The field keeps a 44px minimum height on touch, scrolls with `overscroll-contain`, and tweens the focus ring on its wrapper (150ms snappy ease). `prefers-reduced-motion` collapses the tween.
