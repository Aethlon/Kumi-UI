export interface AsyncSelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface AsyncSelectProps {
  id?: string
  label?: string
  options?: AsyncSelectOption[]
  loadOptions?: (query: string) => Promise<AsyncSelectOption[]>
  debounceMs?: number
  delayMs?: number
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
  emptyText?: string
}
