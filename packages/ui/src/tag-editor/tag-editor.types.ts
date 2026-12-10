import type * as React from "react"

export interface TagEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled tags. */
  value?: string[]
  /** Initial tags for uncontrolled use. */
  defaultValue?: string[]
  onValueChange?: (tags: string[]) => void
  placeholder?: string
  /** Optional quick-add suggestions rendered as chips. */
  suggestions?: string[]
  /** Maximum number of tags allowed. */
  maxTags?: number
  disabled?: boolean
}
