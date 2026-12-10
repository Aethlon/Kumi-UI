# Plan vs actual

Two bars per step: a dashed planned estimate and a solid actual duration, normalised to the slowest step. Overruns switch the actual bar to the striped foreground tone and print `· OVER`.

## Installation

```bash
npx shadcn@latest add @kumi/plan-vs-actual
```

## Usage

```tsx
import { PlanVsActual } from "@kumi/ui/plan-vs-actual"

<PlanVsActual
  steps={[
    { id: "1", label: "Index AST & routes", plannedSeconds: 6, actualSeconds: 5 },
    { id: "2", label: "Refactor token layer", plannedSeconds: 12, actualSeconds: 18 },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `steps` | `PlanActualStep[]` | — | `{ id, label, plannedSeconds, actualSeconds }` |
| `title` | `string` | `"Plan vs actual"` | Surface heading |
| `subtitle` | `string` | — | Secondary header line |
| `showTelemetry` | `boolean` | `true` | Planned / actual / delta / overrun strip |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- Each row is a `role="meter"` named for its step, with `aria-valuenow` and a value text that spells both actual and planned seconds.
- Overruns are printed as `· OVER` in addition to the striped fill, so the state never relies on the pattern alone.

## Motion

- Bars grow from zero once on mount, staggered 60ms per row (≤ 240ms) with `--ease-smooth`; later data changes tween the width.
- Planned markers fade in on the same stagger. `prefers-reduced-motion` renders the final widths immediately.

## Do / Don't

- Do feed real measured durations so the variance verdict is honest.
- Don't hide the numbers behind the bars — every value is printed.
