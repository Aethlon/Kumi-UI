# Signature Pad

A pointer-drawn signature canvas with a live stroke count, undo and clear.

## Installation

```bash
npx shadcn@latest add @kumi/signature-pad
```

## Usage

```tsx
import { SignaturePad } from "@kumi/ui/signature-pad"

export default function Example() {
  return <SignaturePad label="Approve the agreement" onStrokeCountChange={(n) => save(n)} />
}
```

## When to use

- Collecting a handwritten sign-off inside a form.
- Capturing a mark where typed confirmation is not enough.

## When not to use

- For typed legal e-signature evidence — use a dedicated signing service.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | string | `"Signature"` | Visible and accessible canvas label |
| `description` | string | hint text | Linked to the canvas with `aria-describedby` |
| `disabled` | boolean | `false` | Blocks drawing, undo and clear |
| `strokeWidth` | number | `2.5` | Stroke width in canvas pixels |
| `onStrokeCountChange` | `(count: number) => void` | — | Fires after a stroke, undo or clear |
| `onClear` | `() => void` | — | Fires when the pad is cleared |
| `onStrokeEnd` | `(points) => void` | — | Fires with the finished stroke points |
| `variant` / `size` | cva | `default` / `md` | Chrome and canvas height |

## Variants

- `variant`: `default` (bordered card) · `quiet` (frameless)
- `size`: `sm` · `md` · `lg` (canvas height)

## Accessibility

- The canvas is labelled by the visible label and described by the hint.
- The stroke count and Signed/Unsigned state are announced with `aria-live`.
- Undo and Clear are real buttons, reachable and operable by keyboard.
- Drawing uses `touch-none`, so touch pointers do not scroll the page mid-stroke.

## Do / Don't

- Do keep a Clear action visible so a bad stroke is recoverable.
- Don't rely on the canvas alone — always pair it with a text status.
