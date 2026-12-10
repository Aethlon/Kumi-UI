# Memory list

Compact memory rows with printed importance meters. Rows expand in place to source and full text; the sort toggle re-ranks by importance or recency.

## Installation

```bash
npx shadcn@latest add @kumi/memory-list
```

## Usage

```tsx
import { MemoryList } from "@kumi/ui/memory-list"

<MemoryList
  items={[
    { id: "m1", text: "Prefers matte surfaces.", kind: "semantic", importance: 92 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MemoryListItem[]` | — | Text, kind, importance (0–100), source, updated, timestamp |
| `title` | `string` | `"Memories"` | Header label |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled or initial expanded row |
| `onSelect` | `(item) => void` | — | Fires when a row is toggled |
| `variant` / `size` | `"default" \| "quiet"` / `"sm" \| "md"` | `default` / `md` | Panel chrome and padding |

## Accessibility

- Rows are buttons with `aria-expanded`; the importance meter exposes its value via `role="meter"` and printed text.
- Sort controls are toggle buttons with `aria-pressed`.

## Motion

- Bars animate width and the chevron rotates on eased tweens; reduced-motion is honoured globally.

## When to use

- Scanning many memories by salience in a narrow rail.

## When not to use

- Editing memories — use `memory-panel-pro`.
