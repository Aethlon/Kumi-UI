# Handoff Timeline

Chronological list of handoff events on a hairline spine: sender → receiver, optional summary, dotmatrix time, and a written state word (accepted / pending / declined). Read-only.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-timeline
```

## Usage

```tsx
import { HandoffTimeline } from "@kumi/ui/handoff-timeline"

<HandoffTimeline
  events={[
    { id: "h1", from: "Atlas", to: "Scout", time: "09:12", state: "accepted", summary: "Plan handed over." },
    { id: "h2", from: "Scout", to: "Relay", time: "09:41", state: "pending" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Handoffs"` | Heading and `aria-label`, with a dotmatrix event count |
| `events` | `HandoffEvent[]` | — | `from`, `to`, `time`, optional `summary` and `state` |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare timeline for embedding in a run view.

## Accessibility

- Events are an ordered list; the arrow between names is decorative (`aria-hidden`) because the words already read left to right.
- State is a written badge word, never the dot color alone.

## Motion

- Events stagger once on mount; dots ease their `--rx-*` state color (emerald accepted, rose declined, muted pending) at 200ms; the event count pops on change. State badges keep the same hue with the word printed.
- The example cycles the newest event's state every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## When to use

- Showing how work moved between agents/humans over a run.

## When not to use

- A single actionable handoff — `handoff-panel` (accept/decline lives there).
