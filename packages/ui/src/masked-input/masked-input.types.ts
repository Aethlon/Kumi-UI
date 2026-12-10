import type * as React from "react"

export interface MaskedInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string
  hint?: string
  error?: string
  /**
   * Mask pattern. `#` = digit, `A` = letter, `*` = alphanumeric.
   * Every other character is a literal separator, e.g. `##/##/####`.
   */
  mask: string
  /** Character shown for unfilled mask slots in the placeholder. Default `_`. */
  placeholderChar?: string
  /** Called with the formatted value and the raw (unmasked) characters on every edit. */
  onValueChange?: (formatted: string, raw: string) => void
  controlClassName?: string
  inputClassName?: string
}
