import * as React from "react"

import { TimeRangePicker, type TimeRangeValue } from "@kumi/ui/time-range-picker"
import { Badge } from "@kumi/ui/badge"

export default function TimeRangePickerDemo() {
  const [range, setRange] = React.useState<TimeRangeValue>({ start: "09:00", end: "17:30" })
  return (
    <div className="grid w-full max-w-md gap-3">
      <TimeRangePicker value={range} onValueChange={setRange} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {range.start} – {range.end}
        </Badge>
      </p>
      <TimeRangePicker label="Disabled" defaultValue={{ start: "08:00", end: "12:00" }} disabled />
    </div>
  )
}
