import * as React from "react"

import { DatePresets } from "../date-presets"
import type { DatePresetSelection } from "../date-presets.types"

export default function DatePresetsExample() {
  const [selection, setSelection] = React.useState<DatePresetSelection | null>(null)
  return (
    <div className="grid w-full max-w-sm gap-3">
      <DatePresets onValueChange={setSelection} />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {selection
          ? `${selection.label.toUpperCase()}: ${selection.start.toLocaleDateString("en-US")} – ${selection.end.toLocaleDateString("en-US")}`
          : "PERIOD: —"}
      </p>
    </div>
  )
}
