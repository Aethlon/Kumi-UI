# Change summary

Comparative metric rows with period-over-period deltas. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/change-summary
```

## Usage

```tsx
import { ChangeSummary } from "@/components/ui/change-summary"

export default function ChangeSummaryDemo() {
  return (
    <ChangeSummary
      rows={[
        { label: "Median latency", value: "214ms", delta: "-18%", direction: "down" },
        { label: "Pass rate", value: "98.4%", delta: "+2.1%", direction: "up" },
        { label: "Token budget", value: "42.1K", delta: "+6%", direction: "up" },
        { label: "Blocked rules", value: "0", delta: "0", direction: "flat" },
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

- [`compact-breakdown`](#/docs/compact-breakdown) — Compact breakdown
- [`experiment-card`](#/docs/experiment-card) — Experiment card
