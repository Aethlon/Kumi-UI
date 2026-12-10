import type * as React from "react"

export type InlineGroupSeparator = "dot" | "slash" | "dash" | "pipe" | "none"

export interface InlineGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Decorative separator inserted between children.
   * `dot` is a small disc, `pipe` a hairline rule, `none` relies on `gap`.
   */
  separator?: InlineGroupSeparator
  /** Accessible group label, rendered as `aria-label`. */
  label?: string
  children?: React.ReactNode
}
