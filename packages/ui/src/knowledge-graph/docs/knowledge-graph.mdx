# Knowledge graph

A compact labeled graph: nodes by kind, edges with relation words, and a legend whose chips isolate one kind at a time. Hovering a node lights its relations and spells them out as triples in the readout.

## Installation

```bash
npx shadcn@latest add @kumi/knowledge-graph
```

## Usage

```tsx
import { KnowledgeGraph } from "@kumi/ui/knowledge-graph"

<KnowledgeGraph
  nodes={[{ id: "atlas", label: "Atlas Agent", kind: "product" }]}
  edges={[{ source: "atlas", target: "kumi", label: "built by" }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `KnowledgeNode[]` | — | id, label, kind, optional x/y in the 560×300 viewBox |
| `edges` | `KnowledgeEdge[]` | `[]` | source, target, relation label drawn on the edge |
| `title` | string | `Knowledge graph` | Panel heading |
| `selectedId` / `defaultSelectedId` | string \| null | — | Controlled or initial selection |
| `onSelectNode` | `(node) => void` | — | Click or Enter/Space on a node |

Known kinds (person, org/organization, place, product, event, concept) reuse the Entity palette; custom kinds cycle through reactive hues deterministically.

## Accessibility

- `role="img"` summary with node, relation and kind counts; nodes are focusable buttons.
- Legend chips are toggle buttons (`aria-pressed`) with a color dot plus a kind word.
- The readout is `aria-live="polite"` and states relations in words.
- The chart scrolls sideways at 390px; transitions collapse under `prefers-reduced-motion`.

## Motion & touch

- The graph stages in once (`s02-dialog-in`); node and edge emphasis tweens over 200ms `--ease-snappy`, legend chips are at least 44px tall, and focused nodes get a visible ring stroke plus the enlarged active node and spoken readout.
- Kind colours always pair with printed kind words in the legend and readout. The graph scrolls sideways at 390px and transitions collapse under reduced motion.
- The example autoplays node selection every 2.6s, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## When to use

- Small knowledge bases where edge labels and kinds matter.

## When not to use

- Unlabeled entity webs — use Entity graph.
- Large graphs (dozens of nodes) — labels will crowd; filter upstream first.
