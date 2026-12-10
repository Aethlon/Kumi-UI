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

- Undo and send-now are labelled buttons ≥28px (44px on phones); the scheduled time is plain text (dotmatrix), not colour-coded alone.
- After Undo the row morphs in place and prints “Send later undone” with a Restore button.

## Motion

- Undo/restore is one tweened state change on the same row: the shell eases to its dashed muted treatment, the icon pops (`s02-check-pop`), the subtitle staggers in (`s02-list-in`), and the badge label swaps without a layout jump (200ms `--ease-snappy`).
- Actions depress to 0.98 on press; `prefers-reduced-motion` collapses every tween to its end state.
- The living example alternates undo and restore every ~2.6s, pauses on hover or focus, and hands over permanently once you interact.

## Do / don't

- Do remove the row (or reset via a fresh key) after `onSendNow` — the component does not dequeue for you.
- Don't stack many of these in one composer; use [`queue-message`](#/docs/queue-message) for batches.

## Related

- [`schedule-send`](#/docs/schedule-send) — pick the time.
- [`queue-message`](#/docs/queue-message) — queue list composer.
