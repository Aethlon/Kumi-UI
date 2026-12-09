# Canvas Frame

An aspect-ratio artboard surface with a safe-area guides overlay, decorative corner dots, and a live zoom readout in mono data. The inner content scales around its centre with an eased tween.

## Installation

```bash
npx shadcn@latest add @kumi/canvas-frame
```

## Usage

```tsx
import { CanvasFrame } from "@kumi/ui/canvas-frame"

export default function Demo() {
  return (
    <CanvasFrame title="Frame 01" aspect="16/9">
      …scene…
    </CanvasFrame>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Canvas frame"` | Top-left frame label |
| `dimensions` | string | derived from `aspect` | Size label (dotmatrix) |
| `aspect` | `"16/9" \| "4/3" \| "1/1" \| "9/16"` | `"16/9"` | Surface aspect ratio |
| `guides` / `defaultGuides` | boolean | `true` | Safe-area guides overlay, Switch-controlled |
| `onGuidesChange` | `(guides) => void` | — | Fired when the Guides switch toggles |
| `zoom` / `defaultZoom` | number | `100` | Zoom percent, steps 50–200 |
| `onZoomChange` | `(zoom) => void` | — | Fired on zoom change |
| `disabled` | boolean | `false` | Disables the zoom buttons and Guides switch |
| `children` | ReactNode | placeholder | Content centred on the surface |

## Accessibility

- Guides and corner dots are decorative (`aria-hidden`); the frame title and size label carry the meaning as text.
- The Guides control is a labelled switch; zoom buttons are labelled icon buttons and the percent readout is `aria-live`.
- Zoom uses an eased scale transition that collapses to none under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- The frame is full-width on small screens; guides stay legible because they use percentage insets.

## When to use

- Generative editors and previews that need a page/artboard surface with margins, safe areas, and zoom.

## When not to use

- Plain content stacking with no spatial frame — use a Card.
- Free-form resizing — the corner dots are decorative; drive `aspect` from your own controls.
