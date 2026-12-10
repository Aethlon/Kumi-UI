import type * as React from "react"

export interface ChartLegendItem {
  id: string
  label: string
  /** Dotmatrix value, e.g. "12.4k". */
  value?: string
  /** Swatch colour as a CSS var, e.g. "var(--chart-2)". Defaults cycle chart tokens. */
  color?: string
  /** Initial visibility when uncontrolled. Default true. */
  visible?: boolean
  disabled?: boolean
}

export interface ChartLegendProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  items?: ChartLegendItem[]
  /** Controlled hidden series ids. Leave unset for uncontrolled internal state. */
  hiddenIds?: string[]
  defaultHiddenIds?: string[]
  /** Show the Show all / Hide all utility. Default true. */
  showToggleAll?: boolean
  onToggle?: (id: string, item: ChartLegendItem, nextVisible: boolean) => void
  onVisibilityChange?: (hiddenIds: string[]) => void
  emptyLabel?: string
  children?: React.ReactNode
}
