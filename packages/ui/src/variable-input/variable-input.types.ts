import type * as React from "react"

export interface VariableTokenOption {
  /** Token name inserted as `{{name}}`. Letters, digits, `_`, `.`, `-`. */
  name: string
  label?: string
  description?: string
}

export interface VariableInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled text, including any `{{token}}` segments. */
  value?: string
  /** Initial text for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  onTokenInsert?: (name: string) => void
  /** Insertable tokens rendered as quick-pick buttons. */
  variables?: VariableTokenOption[]
  placeholder?: string
  disabled?: boolean
}
