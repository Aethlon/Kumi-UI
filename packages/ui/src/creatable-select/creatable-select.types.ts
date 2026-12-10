export interface CreatableSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface CreatableSelectProps {
  id?: string
  label?: string
  options: CreatableSelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onCreate?: (label: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  createLabel?: (query: string) => string
  emptyText?: string
}
