import type * as React from "react"

export interface JsonEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled JSON text. */
  value?: string
  /** Initial JSON text for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Fired after a validate/format check with the outcome. */
  onValidate?: (result: { valid: boolean; error: string | null }) => void
  placeholder?: string
  rows?: number
  disabled?: boolean
}
