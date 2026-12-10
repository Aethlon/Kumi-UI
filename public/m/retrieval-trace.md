# Retrieval trace

The query→chunks path made inspectable: the query and stage funnel up top, then ranked chunk rows with relevance bars, printed scores, and stage chips (embedded / reranked / kept / dropped). Expanding a chunk reveals its vector/keyword split.

## Installation

```bash
npx shadcn@latest add @kumi/retrieval-trace
```

## Usage

```tsx
import { RetrievalTrace } from "@kumi/ui/retrieval-trace"

<RetrievalTrace
  query="Which tokens may components reference?"
  chunks={[
    { id: "c1", text: "Semantic tokens only.", score: 0.91, stage: "kept" },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `query` | `string` | — | The retrieval query, printed in the header block |
| `chunks` | `RetrievalTraceChunk[]` | — | Text, score (0–1), source, stage, optional vector/keyword scores |
| `totalMs` / `stageSummary` | `number` / `string` | — | Funnel readout; summary overrides if given |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled or initial expanded chunk |
| `onChunkSelect` | `(chunk) => void` | — | Fires when a chunk row is toggled |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Chunk rows are buttons with `aria-expanded`; scores are meters plus printed values (`0.91`).
- The "Hide dropped" toggle is a pressed-state button.

## Motion

- Score bars animate width on eased layout tweens; reduced-motion is honoured globally.

## When to use

- Debugging or explaining why a chunk was (or was not) grounded on.

## When not to use

- End-user answer citations — use `citation-panel`.
