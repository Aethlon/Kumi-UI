# Image tools

Live adjustment sliders — brightness, contrast, saturation and blur — applied to a preview as a CSS filter, with presets and a mono readout.

## When to use

- A generated image needs a quick grade before it is accepted, exported, or compared.
- The exact filter string should be visible and reusable (`buildImageFilter`).

## When not to use

- Tool selection without values — use `image-editor-bar`.
- Comparing the result against the original — pair with `image-compare` or `before-after-slider`.

## Usage

```tsx
import { ImageTools, buildImageFilter } from "@kumi/ui/image-tools"

<ImageTools
  src="https://picsum.photos/seed/kumi-tools/960/540"
  alt="Generated frame"
  onAdjustmentsChange={(adjustments, filter) => console.log(filter)}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` / `alt` | `string` | required | Preview image. |
| `adjustments` / `defaultAdjustments` | `ImageToolsAdjustments` | `100 / 100 / 100 / 0` | Controlled / uncontrolled values (`brightness`, `contrast`, `saturation` 0–200%, `blur` 0–20px). |
| `onAdjustmentsChange` | `(adjustments, filter) => void` | — | Fired on every slider, preset, or reset. |
| `onApply` | `(adjustments, filter) => void` | — | Fired by the Apply button. |
| `showPresets` / `showReadout` | `boolean` | `true` | Preset row and filter-string badge visibility. |
| `aspect` | `"video" \| "standard" \| "square"` | `"video"` | Preview ratio. |

## Accessibility

- Every slider is labelled by its visible text label and operable with arrow keys; deviated controls get a per-control reset button.
- The filter readout is real mono text, so the current grade is never position-only.
- Filter transitions collapse under `prefers-reduced-motion`.
