import type * as React from "react"

export interface InlineEditProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Field label shown above the value. */
  label?: string
  /** Controlled value. Pair with `onSave` / `onChange`. */
  value?: string
  defaultValue?: string
  /** Shown (muted) when the value is empty. */
  placeholder?: string
  /** Called with the committed value on Enter, save button, or blur. */
  onSave?: (value: string) => void
  /** Alias fired alongside `onSave` for controlled wiring convenience. */
  onChange?: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  inputClassName?: string
}
