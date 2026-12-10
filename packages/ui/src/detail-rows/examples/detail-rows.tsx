import * as React from "react"

import { DetailRows } from "@kumi/ui/detail-rows"
import type { DetailRowsColumn, DetailRowsRow } from "@kumi/ui/detail-rows"

const COLUMNS: DetailRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: DetailRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%", note: "Zone 3 running 2 degrees hot. Watch the next soak cycle." },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%", note: "Belt swap scheduled for Friday after the last shift." },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%", note: "Spindle vibration above threshold since 07:15." },
]

export function DetailRowsExample() {
  const [selected, setSelected] = React.useState<string | null>("r1")
  return (
    <div className="grid w-full gap-3">
      <DetailRows
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        selectedId={selected}
        onRowSelect={(row) => setSelected(row.id)}
        renderDetail={(row) => <p>{String(row.note)}</p>}
      />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        Selected: {selected ?? "none"}
      </p>
    </div>
  )
}

export default DetailRowsExample
