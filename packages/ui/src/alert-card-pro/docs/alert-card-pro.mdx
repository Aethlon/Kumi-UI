# Alert Card Pro

An ops alert card — unlike the inline `alert` primitive, this is a card for on-call queues: level and source meta, a fired-at time, and an acknowledge action with an auditable ack state.

## Installation

```bash
npx shadcn@latest add @kumi/alert-card-pro
```

## Usage

```tsx
import { AlertCardPro } from "@kumi/ui/alert-card-pro"

return (
  <AlertCardPro
    title="Checkout latency above threshold"
    message="p95 latency is 840 ms for the last 10 minutes."
    level="warning"
    source="checkout-api"
    firedAt="08:42"
    onAcknowledge={() => ack("checkout")}
  />
)
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Alert title. |
| `message` | `string` | — | Supporting message. |
| `level` | `AlertCardLevel` | `"warning"` | `critical` / `warning` / `info`. |
| `source` | `string` | — | Source service, dotmatrix. |
| `firedAt` | `string` | — | Fired-at label, dotmatrix. |
| `acknowledged` | `boolean` | — | Controlled ack state; internal state when omitted. |
| `acknowledgedBy` | `string` | — | Shown after ack as `ACKED BY …`. |
| `acknowledgedAt` | `string` | — | Ack time label, dotmatrix. |
| `onAcknowledge` | `() => void` | — | Fires once on ack. |
| `acknowledgeLabel` | `string` | `"Acknowledge"` | Button label. |
| `disabled` | `boolean` | `false` | Disables ack. |
| `children` | `ReactNode` | — | Footer under the actions. |
| `variant` / `size` | cva | `default` / `md` | Chrome and padding. |

## Accessibility

- Level is a printed word plus icon; after ack the action is replaced by a disabled **Acknowledged** state and the ack meta is announced politely.

## Motion

- Level changes re-pop the icon and badge (`s02-pop-in`) instead of hard-swapping glyphs.
- Acknowledging swaps the action for the acknowledged receipt with a staged pop, and the check pops in (`s02-check-pop`); the card dims to 70% over 200 ms `--ease-snappy`.
- The acknowledge button keeps a 44px target on touch and a visible focus ring; all motion collapses under `prefers-reduced-motion`.

## When to use

- Alert queues, on-call inboxes, and ops dashboards.

## When not to use

- Inline form or page notices — use the `alert` primitive.
