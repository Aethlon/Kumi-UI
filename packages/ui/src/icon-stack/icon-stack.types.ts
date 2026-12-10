import type * as React from "react"

export type IconStackTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface IconStackItem {
  /** Accessible label and hover title for the chip. */
  label: string
  /** Icon node (phosphor light icon, size owned by the chip). */
  icon: React.ReactNode
  tone?: IconStackTone
}

export interface IconStackProps extends React.HTMLAttributes<HTMLDivElement> {
  items?: IconStackItem[]
  /** Maximum visible chips before folding the rest into a `+N` chip. */
  max?: number
  /** Explicit hidden count; derived from `items.length - max` when omitted. */
  overflowCount?: number
  /** Accessible group label. */
  label?: string
  /** Custom chip content when `items` is not used. */
  children?: React.ReactNode
}
