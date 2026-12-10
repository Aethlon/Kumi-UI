import { ExportTable } from "@kumi/ui/export-table"
import type { ExportTableColumn, ExportTableRow } from "@kumi/ui/export-table"

const COLUMNS: ExportTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExportTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
]

export function ExportTableExample() {
  return (
    <div className="w-full">
      <ExportTable caption="Relay telemetry export" columns={COLUMNS} rows={ROWS} />
    </div>
  )
}

export default ExportTableExample
