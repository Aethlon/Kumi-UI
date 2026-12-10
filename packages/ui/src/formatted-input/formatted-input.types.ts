import type * as React from "react"

export interface FormattedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string
  hint?: string
  error?: string
  /** Transforms whatever the user typed into the display format. */
  format: (raw: string) => string
  /** Derives the unformatted value from the formatted one. Defaults to identity. */
  parse?: (formatted: string) => string
  /** Called with the formatted value and its parsed (raw) form on every edit. */
  onValueChange?: (formatted: string, raw: string) => void
  /** Optional adornment pinned to the inline-end of the field. */
  suffix?: React.ReactNode
  controlClassName?: string
  inputClassName?: string
}
