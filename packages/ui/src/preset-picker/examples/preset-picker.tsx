import * as React from "react"

import { PresetPicker } from "@kumi/ui/preset-picker"

export function PresetPickerExample() {
  const [selectedId, setSelectedId] = React.useState("calm")
  const [applied, setApplied] = React.useState("")
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <PresetPicker
        label="Pick a preset"
        value={selectedId}
        onValueChange={setSelectedId}
        onPresetApply={(preset) => setApplied(`Applied: ${preset.label}`)}
      />
      {applied ? (
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          {applied}
        </p>
      ) : null}
      <PresetPicker label="Disabled" disabled />
    </div>
  )
}

export default PresetPickerExample
