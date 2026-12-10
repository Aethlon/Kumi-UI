# Entity card

One extracted entity: kind chip (icon plus word), mention volume, and a confidence bar when the extractor reported one. Use it in an entity list or a detail pane.

## Installation

```bash
npx shadcn@latest add @kumi/entity-card
```

## Usage

```tsx
import { EntityCard } from "@kumi/ui/entity-card"

<EntityCard
  entity={{ id: "E-1042", label: "Atlas Agent", type: "product", mentions: 742, confidence: 0.94 }}
  selected
  onSelect={(entity) => select(entity)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `entity` | `Entity` | — | id, label, type, mentions, confidence (0–1), description |
| `variant` | `default \| quiet` | `default` | Card tone |
| `size` | `sm \| md` | `md` | Padding step |
| `selected` | boolean | `false` | Selected ring plus SELECTED badge |
| `onSelect` | `(entity) => void` | — | Makes the card a keyboard-operable button |

Entity types: `person`, `organization`, `place`, `product`, `event`, `concept`, `other`.

## Accessibility

- Kind is always a word with an icon; the confidence bar carries a percent `role="img"` label and the number is printed beside it.
- Selectable cards expose `aria-pressed` and activate with Enter/Space; the focus ring is never removed.
- Motion is an eased width tween that collapses under `prefers-reduced-motion`.

## When to use

- Extraction results, entity detail panes, rows inside an entity list.

## When not to use

- Abstract themes with sentiment — use Topic card.
- Relation triples — use Relation card.
