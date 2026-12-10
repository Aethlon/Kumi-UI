import type * as React from "react"

export interface SystemMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Custom leading icon; defaults to an info glyph. */
  icon?: React.ReactNode
  /** Notice text. */
  children?: React.ReactNode
}
