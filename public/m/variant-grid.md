# Variant grid

Seed × style exploration matrix rendering unique SVG horizon variations for each `(seed, style)` intersection from one shared prompt, with active cell selection (`selectedId` / `onSelect`).

## Installation

```bash
npx shadcn@latest add @kumi/variant-grid
```

## Usage

```tsx
import {
  VariantGrid,
  DEFAULT_VARIANT_SEEDS,
  DEFAULT_VARIANT_STYLES,
} from "@kumi/ui/variant-grid"

export default function Demo() {
  return (
    <VariantGrid
      prompt="solstice tower above calm obsidian sea"
      seeds={DEFAULT_VARIANT_SEEDS}
      styles={DEFAULT_VARIANT_STYLES}
      onSelect={(cell) => console.log("Chosen cell:", cell.seed, cell.style)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `seeds` | `(number \| string)[]` | `[42107, 90210, 137]` | Row axis seeds |
| `styles` | `string[]` | `["Photo", "Anime", "3D"]` | Column axis style names |
| `prompt` | `string` | — | Shared prompt caption shown above the matrix |
| `selectedId` | `string \| null` | — | Controlled selected cell id (`"${seed}::${style}"`) |
| `defaultSelectedId` | `string \| null` | `null` | Initial uncontrolled cell id |
| `onSelect` | `(cell: VariantGridCell) => void` | — | Fires with `{ id, seed, style }` when a matrix cell is clicked |
| `variant` | `"default" \| "quiet"` | `"default"` | Cell background prominence |
| `size` | `"sm" \| "md"` | `"md"` | Base text and cell proportions |
| `className` | `string` | — | Additional classes on root container |

## Accessibility

- Exposes structured grid cells with explicit accessible labels naming both seed and style (`aria-pressed` / active `--brand` hairline).
- Zero hardcoded colors or external images — cells generate crisp token-driven SVG compositions deterministically from `(seed, style)`.

## Related

- `seed-control` and `style-picker` for adjusting the matrix axes before generation.
- `generation-card` for promoting a selected cell into final post-processing.
