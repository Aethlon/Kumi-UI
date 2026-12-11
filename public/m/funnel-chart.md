# Funnel Chart

Kumi Funnel Chart component. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/funnel-chart
```

## Usage

```tsx
import { FunnelChart } from "@kumi/ui/funnel-chart"

export default function FunnelChartDemo() {
  return (
    <FunnelChart
      stages={[
        { label: "Visits", value: 12000 },
        { label: "Signups", value: 4800 },
        { label: "Activated", value: 2150 },
        { label: "Paid", value: 640 },
      ]}
    />
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- IDs, timestamps and numbers use the mono (dotmatrix) face with tabular figures.
- Status is always paired with text — a dot or bar alone is not accessible.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Move to interactive cells and controls.

## Motion

- Row hovers and value changes transition colors at duration-micro; numbers never animate layout.
- Loading placeholders shimmer quietly — motion signals waiting, it never decorates.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

- Bars grow from zero to their final widths once on mount (stagger capped at 200ms) and tween between datasets; the figure carries a text summary. Reduced motion renders the final widths instantly.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`gantt-chart`](#/docs/gantt-chart) — Gantt Chart
- [`gauge`](#/docs/gauge) — Gauge
