import * as React from "react"

import { QuarterPicker, type QuarterValue } from "@kumi/ui/quarter-picker"
import { Badge } from "@kumi/ui/badge"

export default function QuarterPickerDemo() {
  const [quarter, setQuarter] = React.useState<QuarterValue>({ year: 2026, quarter: 3 })
  return (
    <div className="grid w-full max-w-md gap-3">
      <QuarterPicker label="Billing quarter" value={quarter} onValueChange={setQuarter} />
      <p className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
        Selected{" "}
        <Badge variant="secondary" className="font-dotmatrix">
          {quarter.year} · Q{quarter.quarter}
        </Badge>
      </p>
      <QuarterPicker label="Disabled" defaultValue={{ year: 2026, quarter: 1 }} disabled />
    </div>
  )
}
