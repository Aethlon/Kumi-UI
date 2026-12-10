import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CoordinateInput, formatCoordinatePair, type CoordinatePairValue } from "@kumi/ui/coordinate-input"

const PRESETS: Array<{ name: string; value: CoordinatePairValue }> = [
  { name: "Origin", value: { x: "0", y: "0" } },
  { name: "Bay 04", value: { x: "12.500", y: "-3.250" } },
  { name: "Survey A", value: { x: "418.250", y: "96.750" } },
]

export default function CoordinateInputExample() {
  const [value, setValue] = React.useState<CoordinatePairValue>({ x: "12.500", y: "-3.250" })

  return (
    <div className="grid w-full max-w-sm gap-4">
      <CoordinateInput
        label="Canvas point"
        value={value}
        onValueChange={setValue}
      />
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <Button key={preset.name} type="button" variant="secondary" size="sm" onClick={() => setValue(preset.value)}>
            {preset.name}
          </Button>
        ))}
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        PAIR / {formatCoordinatePair(value) || "—"}
      </p>
    </div>
  )
}
