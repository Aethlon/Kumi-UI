# Swarm Grid

Responsive tiled board of swarm agents with status pills and dotmatrix metrics. Tiles are selectable when `onSelect` is provided.

## Installation

```bash
npx shadcn@latest add @kumi/swarm-grid
```

## Usage

```tsx
import * as React from "react"
import { SwarmGrid } from "@kumi/ui/swarm-grid"

export function SwarmGridDemo() {
  const [selected, setSelected] = React.useState("Researcher")
  return (
    <SwarmGrid
      selectedName={selected}
      onSelect={(agent) => setSelected(agent.name)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `agents` | `SwarmGridAgent[]` | four demo agents | `{ name, role?, task?, status?, metric? }` per tile. |
| `selectedName` | `string` | — | Name of the highlighted tile. |
| `onSelect` | `(agent) => void` | — | When provided, each tile becomes a pressed-state button. |
| `label` | `string` | `"Swarm grid"` | Accessible list name. |
| `variant` / `size` | `"default" \| "single" \| "wide"` / `"sm" \| "md" \| "lg"` | `default` / `md` | Column layout and type scale. |
| `className` | `string` | — | Merged onto the list. |

## Motion

- The board staggers in once on mount (`s02-list-in`, ≤ 290ms); it never loops.
- Tiles tween background, border, shadow and transform over 200ms (`--ease-snappy`) with `active:scale-[0.99]` press feedback.
- The trailing arrow eases in on hover, keyboard focus or selection; the status pill replays a short entrance when a status changes.
- `prefers-reduced-motion` collapses every tween to its end state.

## Accessibility

- Tiles are buttons only when selectable, with `aria-pressed` and a visible focus-visible ring; otherwise they are plain list content.
- Status is printed as text in the pill (Running, Paused, Needs you, Done) and metrics are text, never color alone.

## When to use

- A quick visual scan of a swarm where each agent is a tile.

## When not to use

- For a ranked detail roster use `swarm-panel`; for aggregate counts use `swarm-status`.
