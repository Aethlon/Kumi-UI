import type * as React from "react"

export interface RichTextEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled markup text (plain text plus a small HTML subset). */
  value?: string
  /** Initial content for uncontrolled use. */
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  rows?: number
  disabled?: boolean
}
