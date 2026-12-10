# Properties Table

Entity properties as label/value rows with inline edit affordances. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/properties-table
```

## Usage

```tsx
import { PropertiesTable, type PropertyRow } from "@/components/ui/properties-table"



const INITIAL: PropertyRow[] = [
  { id: "name", label: "Display name", value: "Reflow oven M2" },
  { id: "code", label: "Asset code", value: "OVN-0042", editable: false, hint: "Assigned by provisioning; cannot be renamed." },
  { id: "zone", label: "Zone", value: "Hall A \u00b7 Bay 3" },
  { id: "owner", label: "Owner", value: "Maintenance" },
]

export function PropertiesTableExample() {
  const [properties, setProperties] = useState(INITIAL)
  return (
    <PropertiesTable
      caption="Asset properties"
      properties={properties}
      onValueChange={(id, value) =>
        setProperties((current) => current.map((row) => (row.id === id ? { ...row, value } : row)))
      }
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

- [`pulse-card`](#/docs/pulse-card) — Pulse Card
- [`pulse-graph`](#/docs/pulse-graph) — Pulse Graph
