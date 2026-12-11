# Generation grid

Responsive multi-column grid of `GenerationCard` results with optional skeleton loading placeholders, selection state tracking, and delegated Upscale, Vary, and Download callbacks.

## Installation

```bash
npx shadcn@latest add @kumi/generation-grid
```

## Usage

```tsx
import { GenerationGrid, DEFAULT_GENERATION_GRID_ITEMS } from "@kumi/ui/generation-grid"

export default function Demo() {
  return (
    <GenerationGrid
      items={DEFAULT_GENERATION_GRID_ITEMS}
      loadingCount={1}
      onSelect={(id) => console.log("Selected:", id)}
      onUpscale={(id) => console.log("Upscale:", id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `GenerationGridItem[]` | `DEFAULT_GENERATION_GRID_ITEMS` | Items rendered as `GenerationCard` cells |
| `loadingCount` | `number` | `0` | Appends animated skeleton placeholder slots matching queued runs |
| `selectedId` | `string \| null` | `null` | Id of the currently selected item |
| `onSelect` | `(id: string) => void` | — | Fires when a generation card is clicked |
| `onUpscale` | `(id: string) => void` | — | Fires from a card's Upscale action with item id |
| `onVary` | `(id: string) => void` | — | Fires from a card's Vary action with item id |
| `onDownload` | `(id: string) => void` | — | Fires from a card's Download action with item id |
| `emptyLabel` | `string` | `"No generations yet"` | Fallback message when both `items` and `loadingCount` are empty |
| `variant` | `"default" \| "quiet"` | `"default"` | Forwarded to child cards |
| `size` | `"sm" \| "md"` | `"md"` | Typography scale |
| `className` | `string` | — | Additional classes merged on the grid container |

## Accessibility

- Header result count updates in `font-dotmatrix` (`aria-live="polite"`).
- Empty and skeleton states collapse motion cleanly under `prefers-reduced-motion`.

## Related

- `generation-card` for standalone single-item presentation.
- `generation-history` for chronological log filtering.

## Interaction

- State changes are eased tweens (150–300ms); nothing snaps and no animation
  blocks input.
- Interactive targets are at least 44px tall with focus-equivalent states —
  no hover-only affordances, and nothing overflows horizontally at 390px.
- Status and kind colours sit on indicators only and always pair with a
  printed word.
- The example is a living demo: it autoplays its primary state roughly every
  2.6s, pauses on hover/focus, hands over permanently on first interaction,
  cleans up its timers on unmount, and renders a static representative state
  under `prefers-reduced-motion`.
