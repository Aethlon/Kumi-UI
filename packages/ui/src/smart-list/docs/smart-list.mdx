# Smart List

A ranked list of scored rows. Rows sort by descending score, show a dotmatrix
rank and percent, and report selection through `onSelect`.

## When to use

- Use it for priority queues, triage lists, and recommendation rankings.
- Do not use it for editable collections; the rows are selection only.

## Install

```tsx
import { SmartList } from "@kumi/ui/smart-list"
```

## Usage

```tsx
<SmartList
  title="Attention ranked"
  items={[
    { id: "a", title: "Cache eviction spike", score: 0.92, meta: "6m" },
    { id: "b", title: "Retry storm", score: 0.54, tag: "Risky" },
  ]}
  onSelect={(item) => open(item.id)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `SmartListItem[]` | — | `{ id, title, description?, score, meta?, tag? }` |
| `title` / `meta` | `string` | — | Heading and dotmatrix caption |
| `sorted` | `boolean` | `true` | Sort by descending score |
| `selectedId` / `defaultSelectedId` | `string` | — | Controlled / initial selection (falls back to the top row) |
| `onSelect` | `(item) => void` | — | Selection callback |
| `emptyMessage` | `string` | `"No items to rank yet."` | Empty-state copy |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface chrome |

## Accessibility

Rows are buttons with `aria-pressed` for the selected row and visible focus
rings. The rank and percent are text, so the order survives without color.

## Motion

- Row backgrounds ease on hover/focus/press; the score fill tweens width when scores change. All motion collapses under `prefers-reduced-motion`.

## Do / Don't

- Do pass scores from one consistent model.
- Don't rely on color alone to convey urgency; the percent carries it.
