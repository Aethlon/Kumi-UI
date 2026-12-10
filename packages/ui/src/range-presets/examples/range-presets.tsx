import * as React from "react"

import { RangePresets } from "../range-presets"

export default function RangePresetsExample() {
  const [presetId, setPresetId] = React.useState("50-100")
  const [range, setRange] = React.useState({ min: 50, max: 100 })
  return (
    <div className="grid w-full max-w-sm gap-3">
      <RangePresets
        value={presetId}
        onValueChange={(preset) => {
          setPresetId(preset.id)
          setRange({ min: preset.min, max: preset.max })
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        RANGE: ${range.min} – ${range.max}
      </p>
    </div>
  )
}
