# Steps slider

Inference step slider (`1` to `100` by default) displaying live step counts in `font-dotmatrix` alongside a subtle latency/detail framing track.

## Installation

```bash
npx shadcn@latest add @kumi/steps-slider
```

## Usage

```tsx
import { StepsSlider } from "@kumi/ui/steps-slider"

export default function Demo() {
  return (
    <StepsSlider
      defaultValue={28}
      min={1}
      max={100}
      onValueChange={(steps) => console.log("Steps:", steps)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Controlled step count |
| `defaultValue` | `number` | `28` | Initial uncontrolled step count |
| `onValueChange` | `(value: number) => void` | — | Fires as step count changes |
| `min` | `number` | `1` | Minimum inference steps |
| `max` | `number` | `100` | Maximum inference steps |
| `disabled` | `boolean` | `false` | Disables slider input |
| `label` | `string` | `"Steps"` | Header label beside numeric readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Track visual intensity |
| `size` | `"sm" \| "md"` | `"md"` | Base text scale |
| `className` | `string` | — | Additional classes on root container |

## Accessibility

- Built on Base UI `<Slider>` with full keyboard step (`ArrowLeft` / `ArrowRight`) support and accessible `aria-label`.
- Value displays cleanly in tabular monospace numerals (`font-dotmatrix`).

## Related

- `guidance-slider` for CFG weighting.
- `sampler-picker` for selecting sampling schedulers suited to lower or higher step counts.
