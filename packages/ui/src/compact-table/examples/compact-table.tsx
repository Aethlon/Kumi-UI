import { CompactTable } from "@kumi/ui/compact-table"
import type { CompactTableColumn, CompactTableRow } from "@kumi/ui/compact-table"

const COLUMNS: CompactTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: CompactTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", samples: 942 },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", samples: 611 },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", samples: 870 },
  { id: "r5", relay: "#D11CE", name: "Weld robot arm", status: "Live", samples: 1105 },
]

export function CompactTableExample() {
  return (
    <div className="w-full">
      <CompactTable caption="Relay telemetry, dense" columns={COLUMNS} rows={ROWS} />
    </div>
  )
}

export default CompactTableExample
