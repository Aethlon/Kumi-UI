import { useState } from "react"

import { EditableGrid, type EditableGridRow } from "@kumi/ui/editable-grid"

const INITIAL: EditableGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", zone: "Hall A", owner: "Maintenance" } },
  { id: "r2", values: { name: "Lathe spindle S2", zone: "Hall B", owner: "Machining" } },
]

export function EditableGridExample() {
  const [rows, setRows] = useState(INITIAL)
  const save = (next: EditableGridRow) =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setRows((current) => current.map((row) => (row.id === next.id ? next : row)))
        resolve()
      }, 500)
    })
  return (
    <EditableGrid
      caption="Assets \u00b7 edit a row, then save"
      columns={[
        { key: "name", label: "Name" },
        { key: "zone", label: "Zone" },
        { key: "owner", label: "Owner" },
      ]}
      rows={rows}
      onSave={save}
    />
  )
}

export default EditableGridExample
