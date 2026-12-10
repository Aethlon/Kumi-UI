import type * as React from "react"

/** Props for Search field. See ./search-field.tsx for behaviour notes. */
export interface SearchFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Keyboard-shortcut hint shown in place of the clear button when empty. */
  shortcut?: React.ReactNode
  /** Show the loading spinner instead of the search icon. */
  loading?: boolean
  /** Fires on every keystroke with the raw value. */
  onValueChange?: (value: string) => void
  /** Fires when the clear button or Escape empties the field. */
  onClear?: () => void
  /** Fires when Enter is pressed with the current value. */
  onSearch?: (value: string) => void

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
