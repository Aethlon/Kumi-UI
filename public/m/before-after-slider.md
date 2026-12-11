# Before / after slider

A range-driven clip between two image states: one slider value decides how much of the before image is revealed.

## When to use

- The exact reveal is set from code, a preset, or a synced control rather than by dragging on the image.
- A before/after pair needs a visible numeric readout alongside the clip.

## When not to use

- Direct manipulation on the image itself is the point — use `image-compare` (draggable divider).
- Values outside a two-state comparison — use `slider` on its own.

## Usage

```tsx
import { BeforeAfterSlider } from "@kumi/ui/before-after-slider"

<BeforeAfterSlider
  before={{ src: SRC, alt: "Soft pass", label: "Soft", filter: "blur(2px)" }}
  after={{ src: SRC, alt: "Sharp pass", label: "Sharp", filter: "contrast(1.12)" }}
  defaultValue={50}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before` / `after` | `BeforeAfterSide` | required | `src`, `alt`, optional `label` and CSS `filter`. |
| `value` / `defaultValue` | `number` (0–100) | `50` | Controlled / uncontrolled reveal percentage. |
| `onValueChange` | `(value) => void` | — | Fired on slider input. |
| `step` | `number` | `1` | Slider step. |
| `showLabels` | `boolean` | `true` | Before / after badges. |
| `aspect` | `"video" \| "standard" \| "square"` | `"video"` | Stage ratio. |

## Accessibility

- The slider thumb takes arrow keys (and Home/End); the hint row names the pattern in text with `Kbd` keys.
- The percentage is a mono badge, so the reveal amount is never conveyed by position alone. The root also exposes it as `data-value`.
- The divider carries a grip pill so the split point is visible without relying on the thin rule alone; the clip follows the thumb 1:1 while dragging (no lagging transition), and badges fade with a 200ms eased tween.
- Both image descriptions are text for screen readers.
