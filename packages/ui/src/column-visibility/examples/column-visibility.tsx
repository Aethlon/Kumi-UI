import { ColumnVisibility } from "@kumi/ui/column-visibility"
import type { ColumnVisibilityColumn, ColumnVisibilityRow } from "@kumi/ui/column-visibility"

const COLUMNS: ColumnVisibilityColumn[] = [
  { key: "relay", label: "Relay", kind: "mono", hideable: false },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: ColumnVisibilityRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%", samples: 942 },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%", samples: 611 },
]

export function ColumnVisibilityExample() {
  return (
    <div className="w-full">
      <ColumnVisibility caption="Relay telemetry" columns={COLUMNS} rows={ROWS} defaultHiddenKeys={["samples"]} />
    </div>
  )
}

export default ColumnVisibilityExample
