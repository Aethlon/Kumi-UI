# Editable Grid

Row-level inline editing with explicit save, cancel and async save state. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/editable-grid
```

## Usage

```tsx
import { EditableGrid, type EditableGridRow } from "@/components/ui/editable-grid"



const INITIAL: EditableGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", zone: "Hall A", owner: "Maintenance" } },
  { id: "r2", values: { name: "Lathe spindle S2", zone: "Hall B", owner: "Machining" } },
]

export function EditableGridExample() {
  const [rows, setRows] = useState(INITIAL)
  const save = (next: EditableGridRow) =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setRows((current) => current.map((row) => (row.id === next.id ? next : row)))
        resolve()
      }, 500)
    })
  return (
    <EditableGrid
      caption="Assets \u00b7 edit a row, then save"
      columns={[
        { key: "name", label: "Name" },
        { key: "zone", label: "Zone" },
        { key: "owner", label: "Owner" },
      ]}
      rows={rows}
      onSave={save}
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

- [`error-rate-bar`](#/docs/error-rate-bar) — Error Rate Bar
- [`event-table`](#/docs/event-table) — Event Table

## Interaction upgrade

- Row actions are 44px targets with press feedback; the editing row is marked with `data-editing`, inputs and the in-row error reveal with `s02-dialog-in`. The example autoplays a 2.6s zone/owner cycle and hands over on interaction.
