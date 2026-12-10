import type * as React from "react"

export interface OtpFieldProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  label?: string
  hint?: string
  error?: string
  name?: string
  /** Controlled one-time code. Pair with `onChange`. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Number of boxes. Default 6. */
  length?: number
  /** Insert a dash separator after every this many boxes. Default 3. */
  groupSize?: number
  /** Render group separators. Default true. */
  separator?: boolean
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  autoFocus?: boolean
  required?: boolean
  inputClassName?: string
}
