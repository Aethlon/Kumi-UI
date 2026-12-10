# Send later

Queued row for a single scheduled message, with **Undo** (and Restore) plus a send-now shortcut. This is the post-scheduling state; [`schedule-send`](#/docs/schedule-send) picks the time.

## Installation

```bash
npx shadcn@latest add @kumi/send-later
```

## Usage

```tsx
import { SendLater } from "@kumi/ui/send-later"

export function Demo() {
  return (
    <SendLater
      message="Weekly digest — please review."
      scheduledFor={new Date("2026-12-11T09:00:00")}
      onUndo={() => {}}
      onSendNow={() => {}}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `message` | `string` | — | Queued text (truncates with ellipsis) |
| `scheduledFor` | `Date \| string` | — | Formatted for you, or pass a label |
| `onUndo` / `onRestore` | `() => void` | — | Fired on Undo / Restore; row flips state internally |
| `onSendNow` | `() => void` | — | Parent should dequeue + send |
| `variant` / `size` | `default\|compact` / `sm\|md` | `default` / `md` | Density |

## Accessibility

- Undo and send-now are labelled buttons ≥28px; the scheduled time is plain text (dotmatrix), not colour-coded alone.
- After Undo the row announces “Send later undone” in text with a Restore button.

## Do / don't

- Do remove the row (or reset via a fresh key) after `onSendNow` — the component does not dequeue for you.
- Don't stack many of these in one composer; use [`queue-message`](#/docs/queue-message) for batches.

## Related

- [`schedule-send`](#/docs/schedule-send) — pick the time.
- [`queue-message`](#/docs/queue-message) — queue list composer.
