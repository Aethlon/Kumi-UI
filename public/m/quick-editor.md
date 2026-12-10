# Quick editor

Bordered one-line inline editor with explicit **Save** and **Cancel** icon buttons — for renaming titles, notes, and short values in place. This is the *explicit* compact variant:

| Variant | Purpose | Chrome |
| --- | --- | --- |
| `quick-editor` (this) | Edit-in-place a short value | Bordered row, label slot, Save + Cancel |
| `quick-input` | Bare quick reply / prompt | No border chrome, inset send arrow only |
| `quick-bar` | Bottom dock of a chat | Full-width bar with attach + mic + send |

## Installation

```bash
npx shadcn@latest add @kumi/quick-editor
```

## Usage

```tsx
import * as React from "react"
import { QuickEditor } from "@kumi/ui/quick-editor"

export function Demo() {
  const [title, setTitle] = React.useState("Draft")
  return <QuickEditor label="Title" value={title} onChange={setTitle} onSave={setTitle} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` / `defaultValue` | `string` | — | Controlled or uncontrolled |
| `onChange` | `(value) => void` | — | Every keystroke |
| `onSave` | `(value) => void` | — | Trimmed value on Save/Enter |
| `onCancel` | `() => void` | — | Resets uncontrolled draft |
| `label` | `string` | — | Short visible prefix label |
| `variant` / `size` | `default\|flush` / `sm\|md` | `default` / `md` | Chrome and density |

## Accessibility

- Labelled by `label` or `aria-label="Quick edit"`; Save/Cancel are labelled icon buttons.
- Keyboard: `Enter` saves, `Escape` cancels. Save disables on empty text.
- Saving announces and reveals a polite status line (`SAVED · value`); editing again retracts it.

## Motion

- Save/Cancel ease hover, focus and press states (150ms, `--ease-snappy`) and depress to 0.98 while pressed.
- The check pops on save (`s02-check-pop`) and the Save glyph tints brand only while there is text to save.
- The saved line reveals inline with `grid-template-rows: 0fr → 1fr` + opacity (200ms, `--ease-smooth`) and collapses again on the next edit.
- `prefers-reduced-motion` collapses every tween to its end state; icon controls keep 44px touch targets on phones.

## Do / don't

- Do use for titles/names where accidental submits matter — explicit buttons prevent surprises.
- Don't use for sending chat messages — that is `quick-input` / `quick-bar`.

## Related

- [`quick-input`](#/docs/quick-input) — bare send field.
- [`edit-last-message`](#/docs/edit-last-message) — edit a sent chat message.
