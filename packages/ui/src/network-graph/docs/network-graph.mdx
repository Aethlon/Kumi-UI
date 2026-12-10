# Network Graph

A node-link diagram on a scaled field. Nodes are buttons positioned over an
SVG edge layer; hovering, focusing or selecting a node highlights its edges
in brand blue, dims the rest, and shows edge labels at the midpoints.

## Installation

```bash
npx shadcn@latest add @kumi/network-graph
```

## Usage

```tsx
import { NetworkGraph } from "@kumi/ui/network-graph"

<NetworkGraph
  nodes={[
    { id: "api", label: "API gateway", x: 42, y: 30, group: "Edge", tone: "brand" },
    { id: "auth", label: "Auth", x: 68, y: 14, group: "Core", tone: "emerald" },
  ]}
  edges={[{ source: "api", target: "auth", label: "JWT" }]}
/>
```

## API

- `nodes` — `NetworkNode[]`: `{ id, label, x, y, group?, tone? }`. Coordinates live in a `100 × 62` field that scales to the container.
- `edges` — `NetworkEdge[]`: `{ id?, source, target, label?, weight? }`.
- `selectedId` / `defaultSelectedId` / `onSelectionChange(id, node)` — selection state.
- `hideReadout` — hides the selected-node connection summary.
- `variant` — `default` | `quiet`. `size` — `sm` | `md`.
- `aria-label` — group label; defaults to node and connection counts.

## Accessibility

- Every node is a focusable button whose label includes its connection count; focus highlights edges exactly like hover.
- The SVG edge layer is decorative (`aria-hidden`); the readout is `aria-live="polite"` and spells out the neighbour names.
- Group legend entries pair a tone dot with text and a dotmatrix member count.

## Motion

- Edge stroke and node opacity transitions are eased snappy tweens; nothing loops.

## When to use

- Service topology, dependency maps, relationship webs with hand-placed positions.

## When not to use

- Force-directed layouts (positions are yours to supply) or strict hierarchies — use `organization-chart` / `tree-chart`.
