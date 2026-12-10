import type * as React from "react"

export interface DateDividerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Pre-formatted day label, e.g. `"Today"`, `"Yesterday"`, or `"Tue, Jun 10"`. */
  date?: string
  /** Overrides `date` when provided. */
  label?: string
  children?: React.ReactNode
}
