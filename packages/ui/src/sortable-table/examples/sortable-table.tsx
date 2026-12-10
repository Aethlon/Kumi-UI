import * as React from "react"

import { SortableTable } from "@kumi/ui/sortable-table"
import type { SortableTableColumn, SortableTableRow, SortableTableSortDirection } from "@kumi/ui/sortable-table"

const COLUMNS: SortableTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right", sortable: true },
]

const ROWS: SortableTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

export function SortableTableExample() {
  const [key, setKey] = React.useState<string | null>(null)
  const [dir, setDir] = React.useState<SortableTableSortDirection>("asc")
  return (
    <div className="grid w-full gap-3">
      <SortableTable
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        sortKey={key}
        sortDirection={dir}
        onSortChange={(nextKey, nextDir) => {
          setKey(nextKey)
          setDir(nextDir)
        }}
      />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {key ? `Sorted by ${key} ${dir === "asc" ? "ascending" : "descending"}` : "Not sorted"}
      </p>
    </div>
  )
}

export default SortableTableExample
