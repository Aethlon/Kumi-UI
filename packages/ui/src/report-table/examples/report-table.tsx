import { ReportTable } from "@kumi/ui/report-table"
import type { ReportTableColumn, ReportTableRow } from "@kumi/ui/report-table"

const COLUMNS: ReportTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ReportTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

export function ReportTableExample() {
  return (
    <div className="w-full">
      <ReportTable
        title="Relay uptime report"
        subtitle="All relays, last 24 hours"
        generatedAt="10 Dec 2026, 08:42"
        caption="Relay uptime for the last 24 hours"
        columns={COLUMNS}
        rows={ROWS}
        summary="Fleet average 94.7%. One relay below target this period."
      />
    </div>
  )
}

export default ReportTableExample
