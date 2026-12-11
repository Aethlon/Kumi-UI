# Image compare

Two images stacked with a draggable divider, so the same frame can be inspected before and after an edit.

## When to use

- Reviewing a colour pass, retouch, upscale, or regeneration against its source.
- Letting a reviewer scrub the exact boundary between two states.

## When not to use

- A form-driven value with no direct manipulation — use `before-after-slider`.
- More than two states — step through them with `image-preview` instead.

## Usage

```tsx
import { ImageCompare } from "@kumi/ui/image-compare"

<ImageCompare
  before={{ src: SRC, alt: "Original", label: "Original", filter: "grayscale(0.85)" }}
  after={{ src: SRC, alt: "Edited", label: "Edited", filter: "saturate(1.35)" }}
  defaultPosition={50}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `before` / `after` | `ImageCompareSide` | required | `src`, `alt`, optional `label` and CSS `filter`. |
| `position` / `defaultPosition` | `number` (0–100) | `50` | Controlled / uncontrolled divider position. |
| `onPositionChange` | `(position) => void` | — | Fired on drag and on slider input. |
| `showLabels` | `boolean` | `true` | Before / after badges on the stage. |
| `aspect` | `"video" \| "standard" \| "square"` | `"video"` | Stage ratio. |

## Motion & examples

- Dragging tracks the pointer 1:1 (no transition); the handle lifts while dragging and settles with a 150ms snappy tween. The stage exposes `data-position` / `data-dragging` state.
- The example cycles the divider every 2.6s, pausing on hover/focus and handing over permanently on first interaction; it stays static under reduced motion.

## Accessibility

- Dragging on the stage and the slider below it share one value; the slider is fully keyboard operable (arrows, Home, End).
- Both image descriptions are provided as text for screen readers; the divider handle itself is decorative.
- Live percentage readout is mono text, never conveyed by position alone.
