# Queue message

Queue-list composer: type, press Enter or **Queue** to append, reorder by removing/re-adding, then **Send all** in order. Distinct from [`send-later`](#/docs/send-later) (single timed row) and [`schedule-send`](#/docs/schedule-send) (time picker).

## Installation

```bash
npx shadcn@latest add @kumi/queue-message
```

## Usage

```tsx
import { QueueMessage } from "@kumi/ui/queue-message"

export function Demo() {
  return <QueueMessage defaultQueue={[]} maxItems={5} onSendAll={(items) => send(items)} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `queue` / `defaultQueue` | `string[]` | — / `[]` | Controlled or uncontrolled list |
| `onQueueChange` | `(queue) => void` | — | Fires on add/remove/send-all |
| `onSendAll` | `(queue) => void` | — | Delivery hook; uncontrolled list clears |
| `maxItems` | `number` | — | Caps the queue (disables input at cap) |
| `label` | `string` | `"Queued messages"` | Heading + list aria-label |
| `variant` / `size` | `default\|compact` / `sm\|md` | `default` / `md` | Chrome and density |

## Accessibility

- Draft field has a screen-reader label; each remove button names its message (“Remove queued message 2: …”).
- Count is `aria-live="polite"`; list is a real `<ol>`.
- Keyboard: `Enter` queues the draft; Tab reaches every row action.

## Motion

- Rows enter with a pop and the count pops on change; the list scrolls inside the card.
- Queue, remove and send buttons press to `scale(0.98)` on a 150ms snappy tween, with 44px touch targets on phones.
- The header dot cross-fades to amber at the item cap.
- `prefers-reduced-motion` collapses the pops and presses to the end state.

## Do / don't

- Do pass `maxItems` when your backend has a batch cap.
- Don't use for timed delivery — combine with `schedule-send` timing on the parent instead.

## Related

- [`send-later`](#/docs/send-later) — one timed message with undo.
- [`schedule-send`](#/docs/schedule-send) — pick a send time.
