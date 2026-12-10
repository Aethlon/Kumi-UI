import type * as React from "react"

export interface CodeEditorInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled code text. */
  value?: string
  /** Initial code text for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Language tag shown as a badge next to the label. */
  language?: string
  placeholder?: string
  rows?: number
  disabled?: boolean
}
