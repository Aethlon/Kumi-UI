# Webhook Card

One webhook delivery: event name, endpoint, signature meta, attempt progress, payload preview, and a working redeliver action.

## When to use

- Use it in a deliveries list or a dead-letter queue view.
- Redeliver moves the card to Retrying (spinner) and increments the attempt counter, then settles to Delivered.
- Do not use it for Do not use it for outbound API requests (use `request-card`)..

## Install

```tsx
import { WebhookCard } from "@kumi/ui/webhook-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| event / endpoint | string | — | Dotmatrix event name and truncated endpoint |
| status | delivered|pending|failed|retrying | pending | Initial delivery status; redelivery transitions locally |
| attempts / maxAttempts | number | 1 / 5 | Progress bar and `ATTEMPT n/m` meta; redeliver disables at the cap |
| payload | string | record | — | Previewed as mono JSON, copyable verbatim |
| onRedeliver | (attempt)=>void | — | Fired with the new attempt number |
| className | string | — | Merged after the component classes |
| variant / size | `"default" \| "quiet" \| "panel"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Surface and density |

The redeliver spinner uses `motion-safe:animate-spin` only, and the 900ms settle timer is cleaned up on unmount.

## Accessibility

- Copy/toggle actions are real buttons with `aria-label`/`aria-expanded`/`aria-pressed` and visible focus rings (`focus-visible:ring-3 focus-visible:ring-ring/50`).
- Long URLs, headers, and bodies wrap or scroll inside the card, so it stays usable at 390px.
- Motion is a 150ms eased color/chevron tween; the payload preview stages open/closed via `grid-template-rows: 0fr → 1fr` (inert while closed) and the status badge re-keys with a check pop on change. Actions are 44px tall on touch screens. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Use it in a deliveries list or a dead-letter queue view.
- Redeliver moves the card to Retrying (spinner) and increments the attempt counter, then settles to Delivered.
- Do not use it for outbound API requests (use `request-card`).
