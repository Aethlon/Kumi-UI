# Entity graph

Entities as colored nodes, relations as edges. Hovering or tabbing to a node lights its edges, dims the rest of the graph, and names its neighbors in the readout below. Node radius grows with degree.

## Installation

```bash
npx shadcn@latest add @kumi/entity-graph
```

## Usage

```tsx
import { EntityGraph } from "@kumi/ui/entity-graph"

<EntityGraph
  nodes={[{ id: "atlas", label: "Atlas Agent", type: "product", mentions: 742 }]}
  edges={[{ source: "atlas", target: "kumi", label: "built by" }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `EntityGraphNode[]` | — | id, label, type, mentions, optional x/y in the 640×400 viewBox |
| `edges` | `EntityGraphEdge[]` | `[]` | source/target ids, optional relation label shown when lit |
| `title` | string | `Entity graph` | Panel heading |
| `selectedId` / `defaultSelectedId` | string \| null | — | Controlled or initial selection |
| `onSelectNode` | `(node) => void` | — | Fires on click or Enter/Space on a node |

Node kinds reuse the Entity card palette (person sky, org violet, place emerald, product cyan, event amber, concept orange).

## Accessibility

- The SVG is `role="img"` with a node/edge count summary; each node is a focusable button with a kind label.
- The readout is `aria-live="polite"` and states links and neighbors in words — never color alone.
- At 390px the chart scrolls horizontally inside the card instead of crushing labels.
- Highlight transitions are eased opacity tweens that collapse under `prefers-reduced-motion`.

## When to use

- "How are these extracted entities connected?" overviews.

## When not to use

- A labeled knowledge base with a legend — use Knowledge graph.
- Radial agent memory maps — use Memory graph.
