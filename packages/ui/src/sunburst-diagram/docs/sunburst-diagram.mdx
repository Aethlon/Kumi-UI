# Sunburst Diagram

A two-ring radial hierarchy: the root's children form the inner ring and
their children the outer ring, sized by value. Hovering, focusing or
clicking an arc activates it, dims unrelated arcs, and drives the centre
readout and the synced legend.

## Installation

```bash
npx shadcn@latest add @kumi/sunburst-diagram
```

## Usage

```tsx
import { SunburstDiagram } from "@kumi/ui/sunburst-diagram"

<SunburstDiagram
  root={{
    id: "traffic",
    label: "Traffic",
    value: 0,
    children: [
      { id: "search", label: "Search", value: 750, tone: "sky" },
      { id: "social", label: "Social", value: 250, tone: "rose" },
    ],
  }}
/>
```

## API

- `root` — `SunburstNode`: `{ id, label, value, tone?, children? }`. Internal node values are the sum of their children.
- `activeId` / `defaultActiveId` / `onActiveChange(id, node)` — activation state.
- `variant` — `default` | `quiet`. `size` — `sm` | `md`.
- `aria-label` — diagram summary; defaults to each top segment with its percentage.

## Accessibility

- Arcs are focusable `role="button"` paths with value-and-percent labels, and the legend below mirrors them as toggle buttons — full keyboard parity.
- The centre readout uses dotmatrix figures. Tone is decorative reinforcement; every segment is named in text in the legend.

## Motion

- Dimming transitions are eased opacity tweens; reduced-motion users get instant state changes via the global token collapse.

## Interaction

- Segments fade in once on mount; activating a segment by pointer, legend, focus or Enter/Space dims its peers and updates the centre readout. Legend rows are 44px tall with press feedback.

## When to use

- Hierarchical share-of-whole views: revenue mix, traffic sources, budget allocation.

## When not to use

- More than two levels of nesting, or when exact values matter more than proportions — pair with a table.
