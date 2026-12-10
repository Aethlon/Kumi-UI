# Relation card

A single subject → predicate → object triple. Entities are quiet outline chips; the predicate is the one brand-tinted element, so the relation reads before the names. Optional confidence bar and source id sit at the trailing edge. The row wraps cleanly at 390px.

## Installation

```bash
npx shadcn@latest add @kumi/relation-card
```

## Usage

```tsx
import { RelationCard } from "@kumi/ui/relation-card"

<RelationCard
  subject="Atlas Agent"
  predicate="built by"
  objectLabel="Kumi Studio"
  confidence={0.94}
  source="DOC-118"
  selected
  onSelect={(relation) => select(relation)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `subject` | string | — | Leading entity chip |
| `predicate` | string | — | Relation label, shown in the brand chip |
| `objectLabel` | string | — | Trailing entity chip |
| `confidence` | number (0–1) | — | Confidence bar plus percent |
| `source` | string | — | Source id in the data face |
| `selected` / `onSelect` | — | — | Keyboard-operable selection |

## Accessibility

- The row carries an `aria-label` spelling the whole triple.
- Confidence is a percent-labeled bar plus a printed number — never color alone.
- Selectable rows activate with Enter/Space and keep their focus ring.
- The confidence tween is eased and collapses under `prefers-reduced-motion`.

## When to use

- Extraction review lists and knowledge-base evidence rows.

## When not to use

- Whole graphs — use Entity graph or Knowledge graph.
- Entities without relations — use Entity card.
