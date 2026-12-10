import * as React from "react"

import { YearPicker } from "@kumi/ui/year-picker"

export default function YearPickerDemo() {
  const [year, setYear] = React.useState<number | null>(2027)
  return (
    <div className="grid w-full max-w-sm gap-6">
      <YearPicker label="Fiscal year" hint="Step decades with the arrows." value={year} onValueChange={setYear} />
      <p className="font-dotmatrix text-xs text-muted-foreground">YEAR {year ?? "—"} · {year === null ? "UNSET" : year >= 2026 ? "CURRENT ERA" : "PAST"}</p>
      <YearPicker label="Closed year" defaultValue={2020} min={2024} error="Choose a year on or after 2024." />
      <YearPicker label="Disabled year" defaultValue={2026} disabled />
    </div>
  )
}
