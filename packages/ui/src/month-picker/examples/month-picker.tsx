import * as React from "react"

import { MonthPicker } from "@kumi/ui/month-picker"

export default function MonthPickerDemo() {
  const [value, setValue] = React.useState<string | null>("2026-12")
  return (
    <div className="grid w-full max-w-sm gap-6">
      <MonthPicker label="Billing month" hint="Step years with the arrows." value={value} onValueChange={setValue} />
      <p className="font-dotmatrix text-xs text-muted-foreground">VALUE {value ?? "—"} · {value ? value.split("-")[0] + " SET" : "UNSET"}</p>
      <MonthPicker label="Locked month" defaultValue="2026-06" min="2026-01" max="2026-12" error="That month is closed." />
      <MonthPicker label="Disabled month" defaultValue="2026-03" disabled />
    </div>
  )
}
