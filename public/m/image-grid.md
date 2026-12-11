# Image grid

A responsive grid of generated or attached images with single or multiple selection.

## When to use

- Picking a winning candidate from a batch of generations.
- Browsing attachments or reference images where selection drives the next step.

## When not to use

- One image at a time — use `image-preview`.
- A timed deck — use `image-carousel`.

## Usage

```tsx
import { ImageGrid } from "@kumi/ui/image-grid"

<ImageGrid
  images={[{ id: "a", src: "https://picsum.photos/seed/kumi-a/520/520", alt: "Candidate A", caption: "A" }]}
  onSelectionChange={(ids) => console.log(ids)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `images` | `ImageGridItem[]` | `[]` | Tiles (`id`, `src`, `alt`, optional `caption`). |
| `columns` | `2 \| 3 \| 4` | `3` | Large-screen column count; mobile is always 2. |
| `aspect` | `"square" \| "standard" \| "video"` | `"square"` | Tile media ratio. |
| `multiple` | `boolean` | `true` | `false` makes selection single-choice. |
| `selectedIds` / `defaultSelectedIds` | `string[]` | `[]` | Controlled / uncontrolled selection. |
| `onSelectionChange` | `(ids, images) => void` | — | Fired on tile toggle and on Clear. |

## Accessibility

- Each tile is a real button with `aria-pressed`; selection is announced in text and by the check mark, never colour alone.
- The selected count is a polite live region.
- Tiles are reachable in visual order with `Tab`; focus rings stay visible.

## Micro-interactions

- Tiles stagger in once on mount (≤300ms total, `s02-list-in`) and press with `active:scale-[0.98]` (120ms snappy); the selection check draws in with `s02-check-pop`, the selected-count badge pops when the count changes, and Clear is a 44px target. Image zoom answers keyboard focus as well as hover.
- Optional `onLongPress` (500ms hold with filling brand bar) fires instead of toggling; the tile button itself is the visible equivalent toggle, and Shift+F10 / ContextMenu on the focused tile fires the same callback.
- The example cycles the single selection every 2.6s, pausing on hover/focus and stopping on first interaction; no loop under reduced motion.
