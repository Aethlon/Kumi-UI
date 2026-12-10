import type * as React from "react"

export interface MarkdownEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled markdown text. */
  value?: string
  /** Initial markdown text for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  rows?: number
  disabled?: boolean
}
