import type * as React from "react"

export type ArgumentFieldType = "string" | "number" | "select"

export interface ArgumentDefinition {
  name?: string
  label?: string
  type?: ArgumentFieldType
  placeholder?: string
  options?: string[]
  required?: boolean
  defaultValue?: string
}

export interface ArgumentInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Group label announced above the rows. */
  label?: string
  /** Positional definitions; extra rows can be added beyond them. */
  definitions?: ArgumentDefinition[]
  /** Controlled positional values. */
  value?: string[]
  /** Initial values for uncontrolled use. */
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
  addLabel?: string
  disabled?: boolean
}
