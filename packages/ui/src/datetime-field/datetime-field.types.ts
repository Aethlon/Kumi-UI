import type * as React from "react"

/** Props for Datetime field — see ./datetime-field.tsx. Extends the native input attributes (minus `type`/`size`,
 *  which this component owns) plus label/hint/error wiring. */
export interface DatetimeFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Visible label linked to the control with `htmlFor`. */
  label?: string
  /** Helper text rendered below the field and referenced by `aria-describedby`. */
  hint?: string
  /** Controlled error. When set it wins over built-in validation and sets `aria-invalid`. */
  error?: string
  /** Extra classes merged onto the underlying input element. */
  inputClassName?: string
  /** Fires with the raw string value on every keystroke. */
  onValueChange?: (value: string) => void
  ref?: React.Ref<HTMLInputElement>
}
