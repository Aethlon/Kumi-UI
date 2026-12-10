export interface DatePresetSelection {
  id: string
  label: string
  start: Date
  end: Date
}

export interface DatePresetsProps {
  id?: string
  label?: string
  value?: string
  defaultValue?: string
  referenceDate?: Date
  onValueChange?: (selection: DatePresetSelection) => void
  onChange?: (selection: DatePresetSelection) => void
  disabled?: boolean
  className?: string
}
