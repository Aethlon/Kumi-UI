import type * as React from "react"

export type SegmentedInputPattern = "alphanumeric" | "numeric" | "alpha"

export interface SegmentedInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  label?: string
  hint?: string
  error?: string
  name?: string
  /** Controlled code string (separators are ignored). Pair with `onChange`. */
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  onComplete?: (value: string) => void
  /** Number of boxes. Default 6. */
  length?: number
  /** Insert `separator` after every this many boxes. */
  groupSize?: number
  separator?: string
  pattern?: SegmentedInputPattern
  placeholder?: string
  disabled?: boolean
  readOnly?: boolean
  autoFocus?: boolean
  required?: boolean
  inputClassName?: string
}
