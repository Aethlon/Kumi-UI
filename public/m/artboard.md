# Artboard

A framed artboard surface with top and left rulers, a dotted workspace grid, a centred canvas and a live zoom percent readout in mono data.

## Installation

```bash
npx shadcn@latest add @kumi/artboard
```

## Usage

```tsx
import { Artboard } from "@kumi/ui/artboard"

export default function Demo() {
  return <Artboard title="Frame 01" dimensions="1920 × 1080">…scene…</Artboard>
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Artboard"` | Header label |
| `dimensions` | string | `"1920 × 1080"` | Frame size label (mono) |
| `rulers` | boolean | `true` | Show tick rulers |
| `zoom` / `defaultZoom` | number | `100` | Zoom percent, steps 25–400 |
| `onZoomChange` | `(zoom) => void` | — | Fired on zoom change |
| `children` | ReactNode | placeholder | Scene inside the canvas |

## Accessibility

- Rulers are decorative (`aria-hidden`); the canvas carries the dimensions as text.
- Zoom buttons are labelled 44px icon buttons; the percent readout is `aria-live`, and the canvas width transitions with an eased tween that collapses under reduced motion.
- Away from 100% a brand dot sits beside the printed `ZOOM n%` readout — colour never replaces the number. The root exposes the state as `data-zoom`.
- Rulers fade in once (`s02-overlay-in`) when shown; everything collapses to the end state under `prefers-reduced-motion`.

## When to use

- Design and generative image editors that need a framed, ruled workspace.

## When not to use

- Leaf content with no spatial frame — use a Card.
