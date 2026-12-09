import { DataTable } from "@kumi/ui/data-table"

const ROWS = [
  { relay: "#A013F", name: "Reflow oven M2", uptime: "99.2%" },
  { relay: "USR-2291", name: "Lathe spindle", uptime: "87.4%" },
  { relay: "#B77C2", name: "Conveyor belt 4", uptime: "100.0%" },
  { relay: "USR-3108", name: "Press station 9", uptime: "61.8%" },
  { relay: "#C0FFE", name: "Curing kiln 1", uptime: "92.1%" },
  { relay: "USR-0417", name: "Weld robot arm", uptime: "98.6%" },
]

export default function DataTableDemo() {
  return (
    <DataTable
      caption="Relay telemetry"
      columns={[
        { key: "relay", label: "Relay", sortable: true },
        { key: "name", label: "Name", sortable: true },
        { key: "uptime", label: "Uptime", sortable: true },
      ]}
      rows={ROWS}
      pageSize={4}
      onRowAction={() => {}}
    />
  )
}
