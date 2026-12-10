# Memory graph view

A compact, selectable node map of remembered entities. Node radius follows connection count, selecting a node highlights its links and prints kind tallies in dot-matrix. This differs from the radial `memory-graph` (agent at centre with tools) — here there is no centre agent, just the memory graph itself.

## Installation

```bash
npx shadcn@latest add @kumi/memory-graph-view
```

## Usage

```tsx
import { MemoryGraphView } from "@kumi/ui/memory-graph-view"

<MemoryGraphView
  nodes={[{ id: "a", label: "Kumi UI", kind: "entity", connections: 6 }]}
  edges={[]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `MemoryGraphViewNode[]` | — | id, label, kind, connections, optional detail |
| `edges` | `MemoryGraphViewEdge[]` | — | from/to node ids |
| `title` | `string` | `"Memory graph"` | Header label |
| `selectedId` / `defaultSelectedId` | `string` | first node | Controlled or initial selection |
| `onNodeSelect` | `(node) => void` | — | Fires on node activation |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- The SVG carries a summary `aria-label`; every node is also a real button in the list below the graph, which is the keyboard path.
- Counts (nodes, links, per-kind tallies, selected connections) are printed as text.
- Selected detail is announced with `aria-live="polite"`.

## Motion

- Nodes and edges stagger in once on mount (`s02-pop-in` / `s02-reveal`, delays capped at ~300ms) and never loop.
- Selecting a node eases its fill opacity, ring weight and its edges' stroke/brand highlight over `200ms` (`--ease-snappy`); the detail block reveals with `s02-reveal`.
- Node buttons keep 44px targets on touch, carry press feedback, and all motion is disabled under `prefers-reduced-motion`.

## When to use

- Showing how remembered entities connect, inside a narrow panel.

## When not to use

- Large graphs (hundreds of nodes) — use a dedicated graph surface.
