export interface QuickInputProps {
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  /** Fired with trimmed text on Enter / send-arrow; field clears uncontrolled. */
  onSend?: (value: string) => void
  /** Alias accepted by composer hosts. */
  onSubmit?: (value: string) => void
  placeholder?: string
  /** Accessible name. Defaults to “Quick message”. */
  label?: string
  id?: string
  autoFocus?: boolean
  disabled?: boolean
  className?: string
}
