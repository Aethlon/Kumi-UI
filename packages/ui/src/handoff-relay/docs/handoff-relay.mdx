# Handoff relay

Replayable baton relay across agent roles. Hop cards show who holds the baton, a brand rail tracks progress, and the log lists each hop in order.

## Installation

```bash
npx shadcn@latest add @kumi/handoff-relay
```

## Usage

```tsx
import { HandoffRelay } from "@kumi/ui/handoff-relay"

<HandoffRelay
  hops={[
    { id: "h1", agent: "Triage", role: "Intake", log: "Classified ticket SEV-2", duration: "0.4s" },
    { id: "h2", agent: "Scout", role: "Lookup", log: "Isolated retry spike", duration: "1.8s" },
    { id: "h3", agent: "Patcher", role: "Edit", log: "Added backoff cap", duration: "2.3s" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hops` | `RelayHop[]` | - | `id`, `agent`, `role`, `log`, optional `duration` |
| `title` / `subtitle` | string | `"Handoff relay"` | Header copy |
| `showTelemetry` | boolean | `true` | Show the hop/latency strip |
| `className` | string | - | Merged after the component classes |

## Accessibility

- Hop cards are native buttons with `aria-pressed` and a screen-reader status ("current", "passed", "upcoming"); the active hop also carries a brand dot and the hop number is printed.
- Play/Pause and Reset are labelled buttons with visible focus rings; the log is an ordered list capped to its own scroll area (`overscroll-contain`).

## Motion

- The brand rail eases its width at 300ms (`--ease-smooth`); hop cards ease background, opacity and scale (`--ease-snappy`); new log rows settle in at 240ms.
- Status hues carry meaning with the printed labels: brand for the active hop, emerald for passed hops, muted for upcoming.
- The example autoplays hop by hop every ~2.6s, pauses on hover/focus, hands over on interaction, and parks under `prefers-reduced-motion`.

## Related

- [`handoff-swimlanes`](#/docs/handoff-swimlanes) - The same handoffs laid out across lanes
- [`handoff-timeline`](#/docs/handoff-timeline) - Chronological history
