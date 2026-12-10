import type * as React from "react"

export interface EditableValueProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange" | "prefix"> {
  /** Controlled value (string or number). Pair with `onSave` / `onChange`. */
  value?: string | number
  defaultValue?: string | number
  /** Formats the committed raw string for display. Defaults to thousands grouping for numbers. */
  format?: (raw: string) => string
  prefix?: React.ReactNode
  suffix?: React.ReactNode
  /** `number` validates the draft as a number before saving. Default `number`. */
  type?: "number" | "text"
  placeholder?: string
  ariaLabel?: string
  align?: "left" | "right"
  /** Called with the committed raw string (commas stripped for numbers). */
  onSave?: (value: string) => void
  onChange?: (value: string) => void
  disabled?: boolean
  readOnly?: boolean
  inputClassName?: string
}
