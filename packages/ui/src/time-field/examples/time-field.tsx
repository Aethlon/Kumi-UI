import * as React from "react"

import { TimeField } from "@kumi/ui/time-field"

export default function TimeFieldDemo() {
  const [value, setValue] = React.useState("09:30")
  const minutes = value ? Number(value.split(":")[0]) * 60 + Number(value.split(":")[1]) : null
  return (
    <div className="grid w-full max-w-sm gap-6">
      <TimeField label="Start time" hint="Local time for the event." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {value || "—"} · {minutes === null ? "—" : minutes + " MIN AFTER MIDNIGHT"}
      </p>
      <TimeField label="Doors open" defaultValue="07:00" min="08:00" error="Choose a time on or after 08:00." />
      <TimeField label="Locked time" defaultValue="17:00" disabled />
    </div>
  )
}
