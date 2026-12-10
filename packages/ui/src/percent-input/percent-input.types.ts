import type * as React from "react"

/** Props for Percent input. See ./percent-input.tsx for behaviour notes. */
export interface PercentInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue"> {
  /** Controlled percentage points: a number, or raw text while editing (42.5 = 42.5%). */
  value?: string | number | null
  /** Initial value when uncontrolled. */
  defaultValue?: string | number | null
  /** Decimal places kept when formatting on blur. */
  decimals?: number
  /** Smallest allowed percentage (default 0). */
  min?: number
  /** Largest allowed percentage (default 100). */
  max?: number
  /** Fires on blur with the committed percentage points (or null when empty/invalid). */
  onValueChange?: (value: number | null) => void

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
