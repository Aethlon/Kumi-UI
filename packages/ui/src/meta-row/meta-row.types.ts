import type * as React from "react"

export type MetaRowSeparator = "dot" | "slash" | "none"
export type MetaRowTone = "neutral" | "brand" | "emerald" | "amber" | "rose" | "sky"

export interface MetaRowItem {
  label: React.ReactNode
  value: React.ReactNode
  tone?: MetaRowTone
}

export interface MetaRowProps extends Omit<React.HTMLAttributes<HTMLDListElement>, "children"> {
  /** Key-value pairs rendered as dotmatrix `dt`/`dd`. */
  items?: MetaRowItem[]
  /** Decorative separator between pairs. */
  separator?: MetaRowSeparator
  /** Custom content when `items` is not used. */
  children?: React.ReactNode
}
