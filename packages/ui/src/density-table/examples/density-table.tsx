import { DensityTable } from "@kumi/ui/density-table"
import type { DensityTableColumn, DensityTableRow } from "@kumi/ui/density-table"

const COLUMNS: DensityTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: DensityTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

export function DensityTableExample() {
  return (
    <div className="w-full">
      <DensityTable caption="Relay telemetry" columns={COLUMNS} rows={ROWS} defaultDensity="compact" />
    </div>
  )
}

export default DensityTableExample
