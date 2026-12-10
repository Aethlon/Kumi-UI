import type * as React from "react"

/** Props for Code input. See ./code-input.tsx for behaviour notes. */
export interface CodeInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Show the copy button (default true). */
  copyable?: boolean
  /** RegExp source the value must match (validated after blur). */
  pattern?: string
  /** Message shown when `pattern` does not match. */
  patternError?: string
  /** Fires on every keystroke with the raw value. */
  onValueChange?: (value: string) => void
  /** Fires after a successful clipboard write. */
  onCopy?: () => void

  /** Visible label linked to the control with `htmlFor`. */
  label?: string
  /** Helper text rendered below the field and referenced by `aria-describedby`. */
  hint?: string
  /** Controlled error. When set it wins over built-in validation and sets `aria-invalid`. */
  error?: string
  /** Extra classes merged onto the underlying input element. */
  inputClassName?: string
  ref?: React.Ref<HTMLInputElement>
}
