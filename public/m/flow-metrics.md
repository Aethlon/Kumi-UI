# Flow Metrics

Ordered step cards joined by arrows. Each step after the first states its conversion from the previous step as text; optional signed deltas compare against the previous period with a trend icon and words. The header badge and progress bar carry end-to-end conversion. The row scrolls horizontally inside the card at narrow widths.

## Installation

```bash
npx shadcn@latest add @kumi/flow-metrics
```

## Usage

```tsx
import { FlowMetrics } from "@kumi/ui/flow-metrics"

export default function FlowMetricsDemo() {
  return (
    <FlowMetrics
      label="Onboarding flow"
      steps={[
        { id: "signup", label: "Signup", value: 4200, delta: 6.1 },
        { id: "verify", label: "Verified", value: 3480, delta: 4.2 },
        { id: "activate", label: "Activated", value: 1760, delta: -2.4 },
        { id: "subscribe", label: "Subscribed", value: 640, delta: 11.8 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `steps` | `FlowStepMetric[]` | `{ id, label, value, delta?, detail? }` in flow order. |
| `label` | `string` | Visible label and figure summary. |
| `formatValue` | `(value: number) => string` | Step value formatting. Defaults to a locale integer. |
| `selectedId` | `string` | Controlled selection. |
| `onSelect` | `(step, index) => void` | Fired when a step card is activated. |

Step conversion is `value / previous value`; a zero previous step yields `0%` rather than NaN. Deltas are signed percents versus the previous period.

## Accessibility

- Step cards are buttons whose aria-labels state value, conversion and delta direction in words.
- Trend is never icon-only: the sign, percent and "vs prev. period" text accompany it, and the detail line repeats direction in words.
- The figure `aria-label` summarises steps count, end-to-end conversion and first/last values.

## Motion

- Selection and hover use 150ms eased colour tweens; the end-to-end bar inherits the progress easing. All collapse under `prefers-reduced-motion`.

- Step cards cascade in once on mount, press at 0.98, and the detail line restages with a pop on selection. All collapse under `prefers-reduced-motion`.

## When to use

- Multi-step product or checkout flows where per-step conversion and period movement matter.

## When not to use

- For drop-off accounting per stage - use `funnel-metrics`.
- For board column health - use `kanban-metrics`.
