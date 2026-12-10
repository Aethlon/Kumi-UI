export interface RangePreset {
  id: string
  label: string
  min: number
  max: number
}

export interface RangePresetsProps {
  id?: string
  label?: string
  presets?: RangePreset[]
  value?: string
  defaultValue?: string
  onValueChange?: (preset: RangePreset) => void
  onChange?: (preset: RangePreset) => void
  disabled?: boolean
  className?: string
}
