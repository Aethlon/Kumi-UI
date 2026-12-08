# Trend chart

Standalone line, area or bar trend with dashed comparison and a brand last point. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/trend-chart
```

## Usage

```tsx
import { TrendChart } from "@kumi/ui/trend-chart"

export default function TrendChartDemo() {
  return (
    <div className="grid w-full max-w-lg gap-8">
      <TrendChart
        title="Weekly active relays"
        kind="line"
        data={[
          { label: "MON", value: 118 },
          { label: "TUE", value: 126 },
          { label: "WED", value: 141 },
          { label: "THU", value: 138 },
          { label: "FRI", value: 152 },
          { label: "SAT", value: 149 },
          { label: "SUN", value: 161 },
        ]}
        comparison={[110, 119, 124, 131, 136, 140, 145]}
      />
      <TrendChart
        title="Tokens per day"
        kind="area"
        height={160}
        formatValue={(value) => `${(value / 1000).toFixed(0)}K`}
        data={[
          { label: "MON", value: 48200 },
          { label: "TUE", value: 61900 },
    // …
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

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`activity-heatmap`](#/docs/activity-heatmap) — Activity Heatmap
- [`event-calendar`](#/docs/event-calendar) — Event Calendar
