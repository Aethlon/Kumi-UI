import type * as React from "react"

/** Mirrors the Badge primitive's variant union (see ../badge/badge). */
export type BadgeRowBadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost"
  | "link"

export interface BadgeRowItem {
  /** Stable key; falls back to the item label when omitted. */
  id?: string
  /** Badge label. */
  label: React.ReactNode
  /** Badge variant forwarded to the Badge primitive. */
  variant?: BadgeRowBadgeVariant
  /** Optional leading node (phosphor light icon). */
  icon?: React.ReactNode
}

export interface BadgeRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Items to render as badges. Takes precedence over `children`. */
  items?: BadgeRowItem[]
  /**
   * Maximum visible badges before folding the rest into a `+N` overflow
   * chip. Omit (or pass a value >= items.length) to show every item.
   */
  max?: number
  /** Overflow chip label; defaults to `+N` with dotmatrix numerals. */
  overflowLabel?: React.ReactNode | ((hiddenCount: number) => React.ReactNode)
  /** Custom badge content when `items` is not used. */
  children?: React.ReactNode
}
