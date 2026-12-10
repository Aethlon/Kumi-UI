import * as React from "react"

import { DatetimeField } from "@kumi/ui/datetime-field"

export default function DatetimeFieldDemo() {
  const [value, setValue] = React.useState("2026-12-10T09:30")
  const readout = value
    ? new Date(value).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })
    : "—"
  return (
    <div className="grid w-full max-w-sm gap-6">
      <DatetimeField label="Starts at" required hint="Date and local start time." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">{readout.toUpperCase()}</p>
      <DatetimeField label="Earliest launch" defaultValue="2020-01-01T09:00" min="2026-01-01T00:00" error="Choose a moment on or after 2026-01-01T00:00." />
      <DatetimeField label="Locked moment" defaultValue="2026-12-10T09:30" disabled />
    </div>
  )
}
