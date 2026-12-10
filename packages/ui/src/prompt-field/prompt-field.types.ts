export interface PromptFieldProps {
  /** Controlled prompt text. When provided, the field is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed prompt on Enter. Blocked while `streaming`. */
  onSubmit?: (value: string) => void
  /** Accessible name. Defaults to "Prompt". */
  label?: string
  placeholder?: string
  /** While true, submit is blocked and the wrapper reports busy. */
  streaming?: boolean
  disabled?: boolean
  maxLength?: number
  maxRows?: number
  autoFocus?: boolean
  name?: string
  id?: string
  /** Classes merged onto the textarea. */
  className?: string
}
