import type * as React from "react"

/** Props for Year picker. See ./year-picker.tsx for behaviour notes. */
export interface YearPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Selected year as a number, or null. */
  value?: number | null
  /** Initial year when uncontrolled. */
  defaultValue?: number | null
  /** Fires with the committed year (or null on Clear). */
  onValueChange?: (year: number | null) => void
  /** Earliest selectable year; out-of-range cells are disabled. */
  min?: number
  /** Latest selectable year; out-of-range cells are disabled. */
  max?: number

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
