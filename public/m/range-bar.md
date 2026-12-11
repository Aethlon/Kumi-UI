# Range Bar

A two-handle min-max range slider. The filled span between the handles is the selection; both handle values and the span width are rendered as text readouts, with optional annotated marks under the track.

## Installation

```bash
npx shadcn@latest add @kumi/range-bar
```

## Usage

```tsx
import { RangeBar } from "@kumi/ui/range-bar"

export default function RangeBarDemo() {
  return (
    <RangeBar
      label="Price range"
      defaultValue={[0, 300]}
      min={0}
      max={500}
      step={10}
      formatValue={(v) => `$${v}`}
      marks={[{ value: 150, label: "Starter" }]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `label` | `string` | Visible label and handle aria-labels. |
| `value` / `defaultValue` | `[number, number]` | Controlled or uncontrolled `[lower, upper]` pair. |
| `onValueChange` | `(value: [number, number]) => void` | Fired with a normalized, ordered pair. |
| `min` / `max` / `step` | `number` | Scale bounds and step. Defaults `0` / `100` / `1`. |
| `marks` | `RangeMark[]` | Annotated pips (thresholds, budget bands). |
| `formatValue` | `(value: number) => string` | Readout formatting, e.g. currency. |
| `disabled` | `boolean` | Disables both handles. |

Inverted or out-of-bounds pairs are normalized (`min`/`max` clamped, lower first) rather than rendered invalid. Standard `div` attributes are forwarded to the root.

## Accessibility

- Both handles are real sliders: `Tab` reaches each thumb, arrow keys step the focused handle, and handles cannot cross.
- The live region announces both ends and the span width as percent of range.

## Motion

- Handle and indicator transitions use 150ms eased tweens (`--ease-snappy`) on a 44px-tall control and collapse under `prefers-reduced-motion`.

## When to use

- Filtering by price, date, score, or any bounded span with two ends.

## When not to use

- For a single position - use `timeline-scrubber` or `slider`.
- For displaying a fixed distribution - use `histogram`-style charts instead.
