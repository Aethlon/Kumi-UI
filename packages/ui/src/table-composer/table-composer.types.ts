import type * as React from "react"

export interface TableComposerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Visible label for the composed draft. */
  label?: string
  /** Controlled draft text; inserted tables are appended here. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  initialRows?: number
  initialColumns?: number
  maxRows?: number
  maxColumns?: number
  /** Whether the first grid row is used as the Markdown header row. */
  defaultHeaderRow?: boolean
  disabled?: boolean
}
