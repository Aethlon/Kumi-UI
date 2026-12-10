# Handoff Panel

Sender → receiver handoff card with a summary of what is being handed over and Accept/Decline actions while pending. Once accepted or declined, the actions are replaced by a written confirmation.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-panel
```

## Usage

```tsx
import { HandoffPanel } from "@kumi/ui/handoff-panel"

<HandoffPanel
  fromName="Atlas"
  fromRole="planner"
  toName="Scout"
  toRole="executor"
  summary="Plan is ready; the payment step still needs a closer look."
  state={state}
  onAccept={() => setState("accepted")}
  onDecline={() => setState("declined")}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fromName` / `toName` | string | — | Sender and receiver display names (initials chips) |
| `fromRole` / `toRole` | string | — | Optional dotmatrix role under each name |
| `summary` | string | — | What is being handed over, and any caveats |
| `meta` | string | — | Telemetry line, e.g. `"#H-221 · 09:41"` |
| `state` | `"pending" \| "accepted" \| "declined"` | `"pending"` | Drives actions vs. confirmation |
| `onAccept` / `onDecline` | `() => void` | — | When set and pending, render the action row |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare column for embedding in a timeline or thread.

## Accessibility

- The panel is a labelled `section` (`"Handoff from Atlas to Scout"`).
- Accept/Decline are real buttons with visible focus rings; the confirmation is a `role="status"` line, announced when state flips.
- Outcome is written out in words — never color alone.

## Motion

- The footer regions (actions, meta, accepted, declined) stay mounted and tween `grid-template-rows` 0fr→1fr with opacity; inactive regions are `inert` and `aria-hidden`. Confirmation icons pop and the connector arrow takes the emerald/rose state hue while the message text stays neutral.
- The example autoplays a calm pending → accepted → declined cycle every ~2.8s, pauses on hover/focus, hands over on interaction (accept, decline or reset), and parks under `prefers-reduced-motion`.

## When to use

- One handoff awaiting a response, or a settled handoff receipt.

## When not to use

- A history of many handoffs — `handoff-timeline`.
