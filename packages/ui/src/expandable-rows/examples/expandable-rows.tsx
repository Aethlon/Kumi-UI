import { ExpandableRows } from "@kumi/ui/expandable-rows"
import type { ExpandableRowsColumn, ExpandableRowsRow } from "@kumi/ui/expandable-rows"

const COLUMNS: ExpandableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExpandableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
]

export function ExpandableRowsExample() {
  return (
    <div className="w-full">
      <ExpandableRows
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        defaultExpandedIds={["r1"]}
        renderExpanded={(row) => (
          <p>
            {String(row.name)} detail for relay <span className="font-dotmatrix">{String(row.relay)}</span>: uptime{" "}
            <span className="font-dotmatrix">{String(row.uptime)}</span>, last inspected this morning with no faults open.
          </p>
        )}
      />
    </div>
  )
}

export default ExpandableRowsExample
