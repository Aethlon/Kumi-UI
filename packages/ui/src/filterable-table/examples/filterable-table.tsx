import { FilterableTable } from "@kumi/ui/filterable-table"
import type { FilterableTableColumn, FilterableTableRow } from "@kumi/ui/filterable-table"

const COLUMNS: FilterableTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: FilterableTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
  { id: "r5", relay: "#D11CE", name: "Weld robot arm", status: "Live", uptime: "98.6%" },
]

export function FilterableTableExample() {
  return (
    <div className="w-full">
      <FilterableTable caption="Relay telemetry" columns={COLUMNS} rows={ROWS} searchPlaceholder="Filter relays..." />
    </div>
  )
}

export default FilterableTableExample
