# Mask editor

Inspect a mask before regenerating: switch between original, mask-only and overlay previews, tune overlay opacity, invert the mask and read coverage.

## Installation

```bash
npx shadcn@latest add @kumi/mask-editor
```

## Usage

```tsx
import { MaskEditor } from "@kumi/ui/mask-editor"

export default function Demo() {
  return <MaskEditor coverage={38}>…artwork…</MaskEditor>
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode` / `defaultMode` | `"original" \| "mask" \| "overlay"` | `"overlay"` | Preview mode (ToggleGroup) |
| `opacity` / `defaultOpacity` | number | `65` | Overlay opacity, 0–100 |
| `inverted` / `defaultInverted` | boolean | `false` | Swap masked/unmasked areas |
| `coverage` | number | `34` | Mask coverage percent (Progress) |
| `children` | ReactNode | — | Base artwork in the preview |

## Accessibility

- Mode buttons are a labelled toggle group with pressed state; opacity is a labelled slider with a mono readout.
- Invert is a labelled Switch; the mode badge repeats state in text.
- The opacity slider disables in mask-only mode, where the mask is shown at full strength.

## When to use

- Reviewing or refining a painted mask (see Inpaint canvas) before applying it.

## When not to use

- Painting the mask itself — use the inpaint surface.

## Interaction

The example steps through Original/Mask/Overlay (with an inversion step) every 2.6s, pausing on hover/focus; mode, opacity, and invert controls hand over permanently on first use. Overlay opacity and inversion filter tween together, and Customize values below the stage sync the demo.
