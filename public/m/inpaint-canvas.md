# Inpaint canvas

Paint a mask over a base image, then clear or apply it. The painted region is tinted with the brand signal and a brush circle follows the pointer.

## Installation

```bash
npx shadcn@latest add @kumi/inpaint-canvas
```

## Usage

```tsx
import { InpaintCanvas } from "@kumi/ui/inpaint-canvas"

export default function Demo() {
  return <InpaintCanvas title="Retouch — sky" brushSize={44} hardness={80} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Inpaint mask"` | Surface label |
| `brushSize` | number | `44` | Brush diameter in px |
| `hardness` | number | `80` | Mask edge hardness, 0–100 |
| `eraser` | boolean | `false` | Dragging removes strokes |
| `onApply` | `(strokes) => void` | — | Fired on Apply with painted strokes |
| `onClear` | `() => void` | — | Fired after Clear |
| `onStrokeCountChange` | `(count) => void` | — | Fired when the count changes |
| `children` | ReactNode | placeholder | Base artwork under the mask |

## Accessibility

- The stage is a labelled surface (`role="img"`) with a text hint; stroke count and brush coordinates are real text, never colour alone.
- Clear and Apply are native buttons with visible focus rings; both disable when no strokes exist.
- Pointer painting works with mouse or touch (`touch-none`); reduced-motion disables the brush fade transition.

## When to use

- Generative inpainting and retouch flows where the user paints the area to regenerate.

## When not to use

- Precise vector editing — use a node canvas. For mask inspection without painting, use Mask editor.
