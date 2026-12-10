import type * as React from "react"

export interface PresetPickerPreset {
  id: string
  label: string
  description?: string
  category?: string
  /** Dotmatrix `key=value` summary rows, e.g. `{ tone: "calm", density: "cozy" }`. */
  settings?: Record<string, string>
}

export interface PresetPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the picker. */
  label?: string
  /** Controlled selected preset id. */
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  /** Called with the preset when "Apply preset" is pressed. */
  onPresetApply?: (preset: PresetPickerPreset) => void
  presets?: PresetPickerPreset[]
  disabled?: boolean
}
