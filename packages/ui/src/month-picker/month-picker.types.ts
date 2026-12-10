import type * as React from "react"

/** Props for Month picker. See ./month-picker.tsx for behaviour notes. */
export interface MonthPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Selected month as "YYYY-MM", or null. */
  value?: string | null
  /** Initial month when uncontrolled. */
  defaultValue?: string | null
  /** Fires with the committed "YYYY-MM" value (or null on Clear). */
  onValueChange?: (value: string | null) => void
  /** Earliest selectable month ("YYYY-MM"); out-of-range cells are disabled. */
  min?: string
  /** Latest selectable month ("YYYY-MM"); out-of-range cells are disabled. */
  max?: string

  /** Visible label referenced by the trigger via `aria-labelledby`. */
  label?: string
  /** Helper text rendered below the field and referenced by `aria-describedby`. */
  hint?: string
  /** Controlled error. When set it wins over built-in validation and sets `aria-invalid`. */
  error?: string
  /** Marks the field required (asterisk + empty-value message after blur). */
  required?: boolean
  /** Disable the trigger and panel. */
  disabled?: boolean
  /** Trigger text when nothing is selected. */
  placeholder?: string
  ref?: React.Ref<HTMLDivElement>
}
