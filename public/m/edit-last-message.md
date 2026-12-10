# Edit last message

Inline edit affordance for the most recent sent message: pencil to edit, **Save / Cancel**, then an “edited” badge. For editing a single-line title in place prefer [`quick-editor`](#/docs/quick-editor).

## Installation

```bash
npx shadcn@latest add @kumi/edit-last-message
```

## Usage

```tsx
import * as React from "react"
import { EditLastMessage } from "@kumi/ui/edit-last-message"

export function Demo() {
  const [text, setText] = React.useState("Deploy at noon.")
  return <EditLastMessage message={text} onSave={setText} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` / `defaultMessage` | `string` | — | Controlled or uncontrolled text |
| `onSave` | `(text) => void` | — | Trimmed, non-empty text |
| `onCancel` | `() => void` | — | Fires on Cancel / Escape |
| `edited` | `boolean` | `false` | Pre-show the edited badge |
| `label` | `string` | `"Last message"` | Edit-field label |
| `variant` / `size` | `default\|compact` / `sm\|md` | `default` / `md` | Density |

## Accessibility

- Edit button is icon-only but fully labelled; edit field auto-focuses with a visible label.
- Keyboard: `Enter` saves, `Shift+Enter` newline, `Escape` cancels (hint shown in dotmatrix).
- Save disables when the draft is empty/whitespace.

## Do / don't

- Do call your API from `onSave` and keep `message` controlled once edited server-side.
- Don't use for multi-message history editing — this targets exactly one (the last) message.

## Related

- [`quick-editor`](#/docs/quick-editor) — one-line inline rename editor.
- [`queue-message`](#/docs/queue-message) — queue before sending instead of editing after.
