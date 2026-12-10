import type * as React from "react"

export interface PinInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  label?: string
  hint?: string
  error?: string
  name?: string
  /** Controlled digit string. Pair with `onChange`. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Number of digit boxes. Default 4. */
  length?: number
  /** Mask digits as a password field. Default false. */
  mask?: boolean
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  autoFocus?: boolean
  required?: boolean
  inputClassName?: string
}
