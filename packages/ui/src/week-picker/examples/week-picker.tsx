import * as React from "react"

import { WeekPicker, type WeekValue } from "@kumi/ui/week-picker"
import { Badge } from "@kumi/ui/badge"

export default function WeekPickerDemo() {
  const [week, setWeek] = React.useState<WeekValue>({ year: 2026, week: 12 })
  return (
    <div className="grid w-full max-w-md gap-3">
      <WeekPicker label="Reporting week" value={week} onValueChange={setWeek} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {week.year} · W{String(week.week).padStart(2, "0")}
        </Badge>
      </p>
      <WeekPicker label="Disabled" defaultValue={{ year: 2026, week: 1 }} disabled />
    </div>
  )
}
