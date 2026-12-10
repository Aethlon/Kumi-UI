import * as React from "react"

import { SelectableRows } from "@kumi/ui/selectable-rows"
import type { SelectableRowsColumn, SelectableRowsRow } from "@kumi/ui/selectable-rows"

const COLUMNS: SelectableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: SelectableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

export function SelectableRowsExample() {
  const [ids, setIds] = React.useState<string[]>(["r1"])
  return (
    <div className="grid w-full gap-3">
      <SelectableRows caption="Relay telemetry" columns={COLUMNS} rows={ROWS} selectedIds={ids} onSelectionChange={(next) => setIds(next)} />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        Chosen: {ids.length ? ids.join(", ") : "none"}
      </p>
    </div>
  )
}

export default SelectableRowsExample
