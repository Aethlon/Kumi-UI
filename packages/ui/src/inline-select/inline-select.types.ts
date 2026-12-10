import type * as React from "react"

export interface InlineSelectOption {
  value: string
  label: string
}

export interface InlineSelectProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  label?: string
  /** Controlled value. Pair with `onSave` / `onChange`. */
  value?: string
  defaultValue?: string
  options: readonly (InlineSelectOption | string)[]
  placeholder?: string
  /** Called with the committed value on Enter, Save, or blur. */
  onSave?: (value: string) => void
  onChange?: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  selectClassName?: string
}
