# Filter menu

Grouped filter popover with collapsible checkbox groups, applied chips and clear all. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/filter-menu
```

## Usage

```tsx
import { FilterMenu } from "@kumi/ui/filter-menu"

export default function FilterMenuDemo() {
  const [value, setValue] = React.useState<string[]>(["failed", "auth"])

  return (
    <FilterMenu
      groups={[
        {
          id: "status",
          label: "Status",
          options: [
            { value: "failed", label: "Failed", count: 12 },
            { value: "running", label: "Running", count: 4 },
            { value: "completed", label: "Completed", count: 128 },
          ],
        },
        {
          id: "source",
          label: "Source",
          options: [
            { value: "auth", label: "Auth service", count: 9 },
            { value: "billing", label: "Billing", count: 3 },
            { value: "telemetry", label: "Telemetry", count: 21 },
          ],
        },
        {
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

- [`trend-chart`](#/docs/trend-chart) — Trend chart
- [`activity-heatmap`](#/docs/activity-heatmap) — Activity Heatmap
