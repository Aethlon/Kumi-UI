# Compact breakdown

Period-switchable proportional breakdown card. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/compact-breakdown
```

## Usage

```tsx
import { CompactBreakdown } from "@/components/ui/compact-breakdown"

export default function CompactBreakdownDemo() {
  return (
    <CompactBreakdown
      periods={[
        {
          id: "7d",
          label: "7D",
          total: "$142.80",
          items: [
            { name: "Orchestration", value: 68, formatted: "$68.00" },
            { name: "Verification", value: 49, formatted: "$49.00" },
            { name: "Search tools", value: 25.8, formatted: "$25.80" },
          ],
        },
        {
          id: "30d",
          label: "30D",
          total: "$590.40",
          items: [
            { name: "Verification", value: 280, formatted: "$280.00" },
            { name: "Orchestration", value: 210, formatted: "$210.00" },
            { name: "Search tools", value: 100.4, formatted: "$100.40" },
          ],
        },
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

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`experiment-card`](#/docs/experiment-card) — Experiment card
- [`kpi-chart`](#/docs/kpi-chart) — KPI chart

## Interaction

- Period buttons are 44px targets with hover, focus and press states. Segments grow from zero on mount and tween width when the period changes; each category keeps one hue across periods, always beside its printed name and value.
