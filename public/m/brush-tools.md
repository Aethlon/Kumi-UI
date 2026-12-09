# Brush tools

A tool palette for a canvas editor: brush size and hardness sliders with a live preview dot, an eraser switch and undo/redo buttons. Values are controlled through props.

## Installation

```bash
npx shadcn@latest add @kumi/brush-tools
```

## Usage

```tsx
import { useState } from "react"
import { BrushTools } from "@kumi/ui/brush-tools"

export default function Demo() {
  const [size, setSize] = useState(44)
  return <BrushTools brushSize={size} onBrushSizeChange={setSize} />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brushSize` / `defaultBrushSize` | number | `44` | Brush diameter in px (4–120) |
| `hardness` / `defaultHardness` | number | `80` | Edge hardness, 0–100 |
| `eraser` / `defaultEraser` | boolean | `false` | Eraser mode (Switch) |
| `onChange` | `(next) => void` | — | Fired with the full next tool state |
| `canUndo` / `canRedo` | boolean | `false` | Enable the history buttons |
| `onUndo` / `onRedo` | `() => void` | — | History callbacks |

Each value is controlled when its prop is provided, otherwise the panel keeps internal state.

## Accessibility

- Sliders carry `aria-label`s and mono readouts; the eraser is a labelled Switch.
- Undo/redo are icon buttons with aria-labels and visible focus rings; they disable when history is empty.
- The preview dot is decorative (`aria-hidden`) and the summary line is `aria-live`.

## When to use

- Painting, masking and retouch surfaces that need a compact brush palette.

## When not to use

- Colour selection — pair with a colour picker instead.
