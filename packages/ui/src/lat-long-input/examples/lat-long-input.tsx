import * as React from "react"

import { Button } from "@kumi/ui/button"
import { LatLongInput, formatDMS, isValidLatLong, type LatLongValue } from "@kumi/ui/lat-long-input"

const PRESETS: Array<{ name: string; value: LatLongValue }> = [
  { name: "London", value: { latitude: "51.5074", longitude: "-0.1278" } },
  { name: "Sydney", value: { latitude: "-33.8688", longitude: "151.2093" } },
  { name: "New York", value: { latitude: "40.7128", longitude: "-74.0060" } },
]

export default function LatLongInputExample() {
  const [value, setValue] = React.useState<LatLongValue>({ latitude: "51.5074", longitude: "-0.1278" })
  const [valid, setValid] = React.useState(true)

  return (
    <div className="grid w-full max-w-md gap-4">
      <LatLongInput
        label="Site location"
        value={value}
        onValueChange={setValue}
        onValidityChange={(next) => setValid(next)}
      />
      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((preset) => (
          <Button key={preset.name} type="button" variant="secondary" size="sm" onClick={() => setValue(preset.value)}>
            {preset.name}
          </Button>
        ))}
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {isValidLatLong(value)
          ? `${formatDMS(Number(value.latitude), "N", "S")} · ${formatDMS(Number(value.longitude), "E", "W")}`
          : valid
            ? "ENTER BOTH COORDINATES"
            : "OUT OF RANGE"}
      </p>
    </div>
  )
}
