# Handoff card

Task passed between two agents with accept and working states. The card animates its status badge, collapses the action row once accepted, and keeps every state in words.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-card
```

## Usage

```tsx
import { HandoffCard } from "@kumi/ui/handoff-card"

<HandoffCard
  from="Explorer"
  to="Builder"
  task="Implement the settings consolidation from the mapped file list."
  onAccept={() => builder.start()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `from` / `to` | string | - | Agent names on each side of the handoff |
| `task` | string | - | What is being handed over |
| `status` | `"pending" \| "accepted" \| "working"` | `"pending"` | Initial state; Accept moves pending → working |
| `onAccept` | `() => void` | - | Fires when Accept is pressed |
| `className` | string | - | Merged after the component classes |

## Accessibility

- Status is a written badge inside a polite live region (PENDING / ACCEPTED / WORKING), so the amber, emerald and brand hues are never the only signal.
- Accept is a native button with a visible focus ring and a 44px touch target on phones; the collapsed action row becomes `inert` so it leaves the tab order.

## Motion

- The badge pops on change, the action row collapses with a `grid-template-rows` 0fr→1fr tween, and the sender→receiver arrow eases forward as the handoff progresses.
- The example autoplays a calm status cycle every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Related

- [`handoff-panel`](#/docs/handoff-panel) - Accept/decline with a confirmation
- [`handoff-timeline`](#/docs/handoff-timeline) - History of handoffs
