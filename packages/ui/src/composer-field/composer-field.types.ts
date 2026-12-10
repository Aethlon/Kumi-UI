export interface ComposerFieldProps {
  /** Controlled text. When provided, the field is fully controlled. */
  value?: string
  /** Initial text for uncontrolled use. */
  defaultValue?: string
  /** Fires on every edit, and with "" after a successful submit. */
  onValueChange?: (value: string) => void
  /** Fires with the trimmed text on Enter (unless `enterToSend` is false). */
  onSubmit?: (value: string) => void
  /** Accessible name. Rendered as a screen-reader-only label. */
  label?: string
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  /** Caps input length and shows a dotmatrix counter when set. */
  maxLength?: number
  /** Rows the auto-growing field expands to before scrolling. */
  maxRows?: number
  /** When true (default), Enter submits and Shift+Enter inserts a newline. */
  enterToSend?: boolean
  /** Hide the character counter even when `maxLength` is set. */
  hideCounter?: boolean
  autoFocus?: boolean
  name?: string
  id?: string
  required?: boolean
  /** Classes merged onto the textarea (the visible field surface). */
  className?: string
}
