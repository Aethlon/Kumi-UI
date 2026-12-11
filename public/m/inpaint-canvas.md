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
- Keyboard painting: focus the surface and use the arrow keys to move and paint the brush (Shift for a larger step; the eraser erases). Clear and Apply are 44px targets; the stroke count and `MASK READY` badge pop once per change, always as printed words.

## Motion & examples

- Painting follows the pointer 1:1 with no transition; only the brush fade, badge pops and button presses tween (150ms snappy), collapsing under reduced motion.
- The example cycles brush presets every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## When to use

- Generative inpainting and retouch flows where the user paints the area to regenerate.

## When not to use

- Precise vector editing — use a node canvas. For mask inspection without painting, use Mask editor.
