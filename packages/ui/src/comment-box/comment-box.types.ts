export interface CommentBoxProps {
  /** Controlled comment text. When provided, the box is fully controlled. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fires with the trimmed comment on Ctrl/Cmd+Enter or the submit button. */
  onSubmit?: (value: string) => void
  /** Cancel handler. The cancel button renders only when this is provided. */
  onCancel?: () => void
  /** Accessible name for the textarea. */
  label?: string
  placeholder?: string
  submitLabel?: string
  cancelLabel?: string
  disabled?: boolean
  maxLength?: number
  /** Initial textarea rows. Defaults to 3. */
  rows?: number
  autoFocus?: boolean
  name?: string
  id?: string
  /** Classes merged onto the root shell. */
  className?: string
}
