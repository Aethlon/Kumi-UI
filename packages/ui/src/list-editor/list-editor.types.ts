import type * as React from "react"

export interface ListEditorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the editor. */
  label?: string
  /** Controlled items, one row per entry. */
  value?: string[]
  /** Initial items for uncontrolled use. */
  defaultValue?: string[]
  onValueChange?: (items: string[]) => void
  /** Placeholder shown in each row input. */
  itemPlaceholder?: string
  /** Text for the add button. */
  addLabel?: string
  disabled?: boolean
}
