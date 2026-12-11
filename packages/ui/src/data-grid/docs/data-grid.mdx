# Data Grid

Spreadsheet-style grid with click-to-edit cells and optional row selection. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/data-grid
```

## Usage

```tsx
import { DataGrid, type DataGridRow } from "@/components/ui/data-grid"



const INITIAL: DataGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
  { id: "r2", values: { name: "Lathe spindle S2", status: "Standby", uptime: "87.4%" } },
  { id: "r3", values: { name: "Conveyor belt 4", status: "Online", uptime: "100.0%" } },
]

export function DataGridExample() {
  const [rows, setRows] = useState(INITIAL)
  const [selected, setSelected] = useState<string[]>([])
  return (
    <div className="flex w-full max-w-full flex-col gap-2">
      <DataGrid
        caption="Relays \u00b7 click a cell to edit"
        columns={[
          { key: "name", label: "Name" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        rows={rows}
        selectable
        selectedIds={selected}
        onSelectionChange={setSelected}
        onChange={setRows}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {selected.length} selected
      </p>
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

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`density-table`](#/docs/density-table) — Density Table
- [`detail-rows`](#/docs/detail-rows) — Detail Rows

## Interaction upgrade

- Editable cells are 44px touch targets with hover/focus/active eased states; the editing row is marked with `data-editing`. The example autoplays a deterministic 2.6s status/uptime cycle, pauses on hover/focus, hands over on interaction, and stays static under reduced motion.
