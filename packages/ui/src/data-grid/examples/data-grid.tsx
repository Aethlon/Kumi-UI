import { useState } from "react"

import { DataGrid, type DataGridRow } from "@kumi/ui/data-grid"

const INITIAL: DataGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
  { id: "r2", values: { name: "Lathe spindle S2", status: "Standby", uptime: "87.4%" } },
  { id: "r3", values: { name: "Conveyor belt 4", status: "Online", uptime: "100.0%" } },
]

export function DataGridExample() {
  const [rows, setRows] = useState(INITIAL)
  const [selected, setSelected] = useState<string[]>([])
  return (
    <div className="flex w-full max-w-full flex-col gap-2">
      <DataGrid
        caption="Relays \u00b7 click a cell to edit"
        columns={[
          { key: "name", label: "Name" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        rows={rows}
        selectable
        selectedIds={selected}
        onSelectionChange={setSelected}
        onChange={setRows}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {selected.length} selected
      </p>
    </div>
  )
}

export default DataGridExample
