# Image Cropper

A draggable crop box over an image stage, with aspect chips and a percentage readout.

## Installation

```bash
npx shadcn@latest add @kumi/image-cropper
```

## Usage

```tsx
import { ImageCropper } from "@kumi/ui/image-cropper"

export default function Example() {
  return <ImageCropper src="/photo.jpg" alt="Team photo" onCropChange={(crop) => save(crop)} />
}
```

## When to use

- Letting users frame an avatar, cover or attachment before upload.
- Constraining a crop to a known aspect ratio.

## When not to use

- For pixel-perfect professional editing — use a dedicated editor.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` / `alt` | string | — | Image to crop; placeholder tile when omitted |
| `label` | string | `"Crop image"` | Visible stage label |
| `description` | string | keyboard hint | Linked to the crop box with `aria-describedby` |
| `aspect` / `defaultAspect` | `ImageCropAspect` | `"free"` | Controlled or initial aspect (`free`, `square`, `4:3`, `16:9`, `3:2`) |
| `crop` / `defaultCrop` | `ImageCropRect` | `{15,15,60,55}` | Controlled or initial rectangle, in percentages |
| `disabled` | boolean | `false` | Blocks drag, keyboard and aspect changes |
| `showReadout` | boolean | `true` | Percentage readout under the stage |
| `onAspectChange` | `(aspect) => void` | — | Fires when an aspect chip is chosen |
| `onCropChange` | `(crop) => void` | — | Fires on every drag / keyboard move |
| `variant` / `size` | cva | `default` / `md` | Chrome and stage height |

## Variants

- `variant`: `default` (bordered card) · `quiet` (frameless)
- `size`: `sm` · `md` · `lg` (stage height)

## Accessibility

- The crop box is focusable: arrow keys move it, Shift + arrow keys resize it.
- Aspect chips are toggle buttons with `aria-pressed`.
- The percentage readout is announced with `aria-live="polite"`.
- Reset is a real button, so the default crop is always recoverable by keyboard.

## Do / Don't

- Do pass meaningful `alt` text, or hide a decorative image with `alt=""`.
- Don't convey the crop by coordinates alone — the box itself is the control.

## Interaction

- Dragging is honest: while the pointer is down the crop box follows 1:1 with no transition (\data-dragging\, grabbing cursor); keyboard steps and aspect changes tween \left/top/width/height\ for 200ms on \--ease-smooth\ when released.
- Aspect buttons and Reset are 44px touch targets with press feedback; the percentage readout is the printed state, announced politely.
- The example autoplays the crop box easing between rects every 2.6s, pausing on hover/focus and handing over permanently the moment the box is grabbed.
