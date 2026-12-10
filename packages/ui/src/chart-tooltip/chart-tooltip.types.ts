import type * as React from "react"

export interface ChartTooltipEntry {
  label: string
  /** Pre-formatted value shown in dotmatrix, e.g. "12.4k" or 842. */
  value: string | number
  /** Swatch colour as a CSS var, e.g. "var(--chart-2)". Defaults cycle chart tokens. */
  color?: string
}

export interface ChartTooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Hovered point label, e.g. "Mon 09". */
  label?: string
  entries?: ChartTooltipEntry[]
  /** Optional total value shown in dotmatrix. */
  total?: string | number
  totalLabel?: string
  emptyLabel?: string
  children?: React.ReactNode
}
