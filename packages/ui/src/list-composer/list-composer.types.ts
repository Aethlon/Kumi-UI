import type * as React from "react"

export type ListComposerKind = "bullet" | "numbered"

export interface ListComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; inserted lists are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  defaultKind?: ListComposerKind
  /** Starting items shown in the editor. */
  defaultItems?: string[]
  disabled?: boolean
}
