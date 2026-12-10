# Queued message bar

Sends waiting above the composer, with remove and send-now for each row.

## Installation

```bash
npx shadcn@latest add @kumi/queued-message-bar
```

## Usage

```tsx
import { QueuedMessageBar, type QueuedMessage } from "@kumi/ui/queued-message-bar"

export default function QueuedMessageBarDemo() {
  const [items, setItems] = useState<QueuedMessage[]>([
    { id: "1", text: "Summarize the relay logs" },
    { id: "2", text: "Then draft the handoff" },
  ])

  return (
    <QueuedMessageBar
      items={items}
      onRemove={(id) => setItems((current) => current.filter((item) => item.id !== id))}
      onSendNow={(id) => setItems((current) => current.filter((item) => item.id !== id))}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `{ id, text }[]` | - | Waiting messages, oldest first |
| `onRemove` | `(id: string) => void` | - | Renders the remove button when provided |
| `onSendNow` | `(id: string) => void` | - | Renders "Send now" on the first row when provided |
| `className` | `string` | - | Merged onto the root |

The bar renders nothing when `items` is empty.

## Accessibility

- Every action is a labelled button naming its message (`Remove queued message: …`, `Send now: …`).
- The count is a polite live region; the brand dot is decorative.
- Actions are 44px touch targets on phones and tighten on desktop.
- Long queues scroll inside the bar (`overscroll-contain`).

## Motion

- Rows enter with the staggered `s02-list-in` cascade and the count pops on change.
- Row hover and button presses tween 150ms with the snappy ease; presses settle at `scale(0.98)`.
- `prefers-reduced-motion` collapses everything to the end state.

## When to use

- Above a composer while an agent is busy and the user keeps typing follow-ups.

## When not to use

- Composing a batch from scratch with add/remove controls - use `queue-message`.

## Related

- [`queue-message`](#/docs/queue-message) - the full queue composer
- [`draft-indicator`](#/docs/draft-indicator) - draft state beside the composer
