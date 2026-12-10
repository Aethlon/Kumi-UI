import * as React from "react"

import { DateField } from "@kumi/ui/date-field"

export default function DateFieldDemo() {
  const [value, setValue] = React.useState("2026-12-10")
  const readout = value
    ? new Date(value + "T00:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })
    : "—"
  return (
    <div className="grid w-full max-w-sm gap-6">
      <DateField label="Start date" required hint="First day of the reporting window." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">{readout.toUpperCase()}</p>
      <DateField label="Earliest allowed" defaultValue="2020-01-01" min="2026-01-01" error="Choose a date on or after 2026-01-01." />
      <DateField label="Locked date" defaultValue="2026-12-10" disabled />
    </div>
  )
}
