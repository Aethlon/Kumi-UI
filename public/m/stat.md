# Stat

Metric block with label, value and trend. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/stat
```

## Usage

```tsx
import { Stat } from "@kumi/ui/stat"

export default function StatDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <Stat label="Uptime" value="99.2%" delta="+0.4%" trend="up" />
      <Stat label="Latency" value="42ms" delta="+3ms" trend="down" />
      <Stat label="Active runs" value="12" live />
    </div>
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

## Interaction

- The delta prints its direction as a word (increased, decreased or unchanged) beside the arrow, and the root exposes data-trend and data-live. Values count up through CountUp; reduced motion shows the final value.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`metric-card`](#/docs/metric-card) — Metric card
- [`description-list`](#/docs/description-list) — Description list
