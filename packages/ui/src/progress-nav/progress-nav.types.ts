import type * as React from "react"

export interface ProgressNavItem {
  id: string
  label: string
  description?: string
  href?: string
  disabled?: boolean
  /** Overrides the derived complete state (items before `current`). */
  complete?: boolean
}

export interface ProgressNavProps
  extends Omit<
    React.HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue" | "onSelect"
  > {
  items: ProgressNavItem[]
  /** Index of the current item. */
  current?: number
  /** Explicit 0-100 percentage; derived from `current` when omitted. */
  value?: number
  /** Header label shown beside the percentage readout. */
  label?: string
  onSelect?: (index: number, item: ProgressNavItem) => void
}
