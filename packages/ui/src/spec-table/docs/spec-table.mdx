# Spec Table

Specification rows with values, units and expandable notes. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/spec-table
```

## Usage

```tsx
import { SpecTable, type SpecTableRow } from "@/components/ui/spec-table"



const PRODUCTS: Record<string, { label: string; rows: SpecTableRow[] }> = {
  oven: {
    label: "Reflow oven M2",
    rows: [
      { id: "dim", name: "Dimensions", value: "820 \u00d7 640 \u00d7 510", unit: "mm", note: "Includes conveyor extension; depth grows by 240 mm with the extended belt." },
      { id: "weight", name: "Dry weight", value: "86.4", unit: "kg" },
      { id: "power", name: "Peak draw", value: "2,400", unit: "W", note: "Measured at full zone load over a 10 minute soak." },
      { id: "zones", name: "Heating zones", value: "8 + cooling", unit: "\u2014" },
    ],
  },
  lathe: {
    label: "Lathe spindle \u00b7 S2",
    rows: [
      { id: "speed", name: "Spindle speed", value: "40 \u2013 4,200", unit: "rpm", note: "Constant torque below 800 rpm; constant power above." },
      { id: "bore", name: "Through bore", value: "52", unit: "mm" },
      { id: "runout", name: "Runout", value: "0.004 max", unit: "mm" },
    ],
  },
}

export function SpecTableExample() {
  const [active, setActive] = useState<keyof typeof PRODUCTS>("oven")
  return (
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

## Interaction

- Rows with a note expand through a grid-rows tween (0fr to 1fr, inert and aria-hidden while closed) driven by the toggle button, which carries aria-expanded, a 44px touch target on small screens, press feedback and a focus ring.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`stat-delta`](#/docs/stat-delta) — Stat Delta
- [`status-strip`](#/docs/status-strip) — Status Strip
