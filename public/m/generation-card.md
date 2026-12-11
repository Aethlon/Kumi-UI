# Generation card

Single generated output card showing an SVG silhouette artwork well (or live determinate progress / retry state), prompt preview, seed & model telemetry metadata in `font-dotmatrix`, and quick Upscale, Vary, and Download actions.

## Installation

```bash
npx shadcn@latest add @kumi/generation-card
```

## Usage

```tsx
import { GenerationCard } from "@kumi/ui/generation-card"

export default function Demo() {
  return (
    <GenerationCard
      prompt="origami fox on a sunlit cedar workbench, shallow depth of field"
      model="Illustrious XL"
      styleLabel="Editorial"
      seed={42107}
      tone="emerald"
      status="ready"
      onUpscale={() => console.log("Upscale")}
      onVary={() => console.log("Vary")}
      onDownload={() => console.log("Download")}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `prompt` | `string` | required | Generation prompt text shown under the media well |
| `seed` | `number \| string` | — | Seed value rendered in `font-dotmatrix` |
| `model` | `string` | — | Model checkpoint label rendered in footer metadata |
| `styleLabel` | `string` | — | Optional style badge shown in the top-left of the frame |
| `status` | `"ready" \| "loading" \| "failed"` | `"ready"` | Controls whether ready artwork, live progress, or failed banner displays |
| `progress` | `number` | — | Determinate progress (`0–100`) shown while `status="loading"` |
| `tone` | `"sky" \| "emerald" \| "amber" \| "violet" \| "cyan" \| "rose" \| "orange"` | `"sky"` | Semantic telemetry tint for the art wash and accents |
| `imageLabel` | `string` | — | Accessible label / caption tag inside the preview well |
| `selected` | `boolean` | `false` | Highlights the card ring with `--brand` |
| `onSelect` | `() => void` | — | Makes the card selectable on click or keyboard activation |
| `onUpscale` | `() => void` | — | Upscale action button callback |
| `onVary` | `() => void` | — | Vary action button callback |
| `onDownload` | `() => void` | — | Download action button callback |
| `variant` | `"default" \| "quiet"` | `"default"` | Surface prominence (`bg-card` vs recessed `bg-muted/40`) |
| `size` | `"sm" \| "md"` | `"md"` | Base text scale |
| `className` | `string` | — | Additional classes merged on the root element |

## Accessibility

- Uses semantic button controls for select, Upscale, Vary, and Download actions with clear tooltips/labels and `focus-visible:ring-3`.
- Loading state drives real `Progress` semantics (`aria-valuenow`) rather than silent animation.

## Related

- `generation-grid` for arranging multiple generations with loading skeleton placeholders.
- `upscale-button` and `variant-grid` for multi-seed follow-up exploration.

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
