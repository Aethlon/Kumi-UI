import type * as React from "react"

/** Props for Currency input. See ./currency-input.tsx for behaviour notes. */
export interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue"> {
  /** Controlled amount: a number, or raw text while editing. Formatted on blur. */
  value?: string | number | null
  /** Initial amount when uncontrolled. */
  defaultValue?: string | number | null
  /** ISO 4217 currency code. */
  currency?: string
  /** BCP 47 locale for Intl formatting. */
  locale?: string
  /** Smallest allowed amount (validated after blur). */
  min?: number
  /** Largest allowed amount (validated after blur). */
  max?: number
  /** Fires on blur with the committed numeric amount (or null when empty/invalid). */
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
