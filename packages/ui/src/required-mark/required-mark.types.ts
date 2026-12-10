import type * as React from "react"

export interface RequiredMarkProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Screen-reader text announced after the mark. Defaults to "required". */
  label?: string
  /** Mark content. Defaults to an asterisk. */
  children?: React.ReactNode
}
