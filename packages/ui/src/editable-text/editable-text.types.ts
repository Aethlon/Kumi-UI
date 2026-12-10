import type * as React from "react"

export interface EditableTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Controlled text. Pair with `onSave` / `onChange`. */
  value?: string
  defaultValue?: string
  /** Shown (muted) when the text is empty. */
  placeholder?: string
  /** Edit in a textarea instead of a single-line input. Save with Ctrl/Cmd+Enter. */
  multiline?: boolean
  /** Accessible name for the click-to-edit trigger. */
  ariaLabel?: string
  /** Called with the committed text on Enter (or Ctrl/Cmd+Enter), Save, or blur. */
  onSave?: (value: string) => void
  onChange?: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  inputClassName?: string
}
