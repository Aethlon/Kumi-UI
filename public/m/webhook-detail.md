# Webhook detail

One webhook delivery with metadata, headers, pretty payload and retry attempts. Developer components surface IDE-style content such as files, diffs, terminals, and logs.

## Installation

```bash
npx shadcn@latest add @kumi/webhook-detail
```

## Usage

```tsx
import { WebhookDetail } from "@kumi/ui/webhook-detail"

export default function WebhookDetailDemo() {
  return (
    <WebhookDetail
      deliveryId="wh_9f31ka"
      event="invoice.paid"
      endpoint="https://hooks.kumi.dev/invoices"
      status={200}
      deliveredAt="08:42:11"
      payload={{ id: "inv_1042", amount: 4200 }}
      headers={{ "content-type": "application/json" }}
      attempts={[{ at: "08:42:11", status: 200, durationMs: 143 }]}
    />
  )
}
```

## API

- `deliveryId` — string. Delivery identifier shown in the metadata grid.
- `event` — string. Event type, e.g. `invoice.paid`.
- `endpoint` — string. Receiver URL (truncated in mono).
- `method` — string. HTTP method. Default `"POST"`.
- `status` — number. Response status; `2xx` renders delivered, others failed.
- `deliveredAt` — string. Delivery timestamp (dotmatrix).
- `payload` — unknown. Object payloads are pretty-printed; strings render as-is.
- `headers` — `Record<string, string>`. Rendered as `key: value` lines.
- `attempts` — `{ at, status, durationMs?, message? }[]`. Retry timeline.
- `onRetry` — `(deliveryId) => void | Promise<void>`. Shows a Retry button with a settling spinner.
- `density` — `"comfortable" | "compact"`.
- `className` — string. Additional classes merged onto the root element.

## Accessibility

- Machine output uses the mono face; the attempts list is an ordered list.
- Copy buttons are labelled ("Copy code") and announce themselves by label change.
- Interactive elements keep a visible focus-visible ring.
- Keyboard: `Tab` reaches Retry and copy controls in DOM order.

## Motion

- Transitions are eased tweens only — never spring physics.
- Attempt rows stagger in once per attempt set (`s02-list-in`, ≤300ms); the status chip and attempt-count badge re-key with a check pop when they change; header/payload bodies re-enter (`s02-pop-in`) when their text changes. Retry is 44px tall on touch screens and announces busy/done through a polite live region.
- `prefers-reduced-motion` is honoured globally, so motion collapses for users who request it.

## When to use

- Inspecting a single delivery: what was sent, what came back, what was retried.

## When not to use

- Listing many deliveries — use `webhook-log` for the stream and expand one row here.

## Related

- [`webhook-log`](#/docs/webhook-log) — Webhook log
- [`code-block`](#/docs/code-block) — Code block
