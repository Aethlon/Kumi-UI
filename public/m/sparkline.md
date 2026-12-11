# Sparkline

Kumi Sparkline component. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/sparkline
```

## Usage

```tsx
import { Sparkline } from "@kumi/ui/sparkline"

export default function SparklineDemo() {
  return (
    <Field label="Runs / hour">
      <div className="w-full max-w-xs"><Sparkline data={[4, 7, 5, 9, 6, 11, 8, 12, 10, 14]} /></div>
    </Field>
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

- The line draws once on mount (area fade staggered within 300ms) and the latest point carries a brand marker paired with the accessible label. Under reduced motion the final line and marker render statically.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`treemap`](#/docs/treemap) — Treemap
- [`card`](#/docs/card) — Card
