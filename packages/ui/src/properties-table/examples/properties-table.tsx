import { useState } from "react"

import { PropertiesTable, type PropertyRow } from "@kumi/ui/properties-table"

const INITIAL: PropertyRow[] = [
  { id: "name", label: "Display name", value: "Reflow oven M2" },
  { id: "code", label: "Asset code", value: "OVN-0042", editable: false, hint: "Assigned by provisioning; cannot be renamed." },
  { id: "zone", label: "Zone", value: "Hall A \u00b7 Bay 3" },
  { id: "owner", label: "Owner", value: "Maintenance" },
]

export function PropertiesTableExample() {
  const [properties, setProperties] = useState(INITIAL)
  return (
    <PropertiesTable
      caption="Asset properties"
      properties={properties}
      onValueChange={(id, value) =>
        setProperties((current) => current.map((row) => (row.id === id ? { ...row, value } : row)))
      }
    />
  )
}

export default PropertiesTableExample
