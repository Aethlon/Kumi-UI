# Grouped Table

Sections with collapsible group header rows and row counts. Data display components present structured values, status, and charts for reading.

## Installation

```bash
npx shadcn@latest add @kumi/grouped-table
```

## Usage

```tsx
import { GroupedTable, type GroupedTableGroup } from "@/components/ui/grouped-table"


const GROUPS: GroupedTableGroup[] = [
  {
    id: "hall-a",
    label: "Hall A",
    meta: "2 devices",
    rows: [
      { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
      { id: "r2", values: { name: "Press station 9", status: "Standby", uptime: "61.8%" } },
    ],
  },
  {
    id: "hall-b",
    label: "Hall B",
    meta: "1 device",
    rows: [{ id: "r3", values: { name: "Lathe spindle S2", status: "Online", uptime: "87.4%" } }],
  },
]

export function GroupedTableExample() {
  return (
    <GroupedTable
      caption="Relays by hall \u00b7 headers collapse"
      columns={[
        { key: "name", label: "Name" },
        { key: "status", label: "Status" },
        { key: "uptime", label: "Uptime", align: "right" },
      ]}
      groups={GROUPS}
      defaultCollapsedIds={["hall-b"]}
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

- Group rows reveal through a staged `grid-template-rows` 0fr -> 1fr tween per cell and stay mounted for the exit tween before unmounting hidden and inert. Reduced motion unmounts immediately.

## When to use

- Dashboards, tables and status readouts.
- Data text (IDs, values, timestamps) always in the mono face.

## When not to use

- For interactive editing — tables are for reading; edit in place via forms.

## Related

- [`health-score`](#/docs/health-score) — Health Score
- [`heartbeat-line`](#/docs/heartbeat-line) — Heartbeat Line
