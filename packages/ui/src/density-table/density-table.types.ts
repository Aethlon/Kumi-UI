import type * as React from "react"

export type DensityTableValue = string | number
export type DensityTableDensity = "compact" | "comfortable"

export interface DensityTableRow {
  id: string
  [key: string]: DensityTableValue | undefined
}

export interface DensityTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: DensityTableValue | undefined, row: DensityTableRow) => React.ReactNode
  render?: (row: DensityTableRow) => React.ReactNode
  className?: string
}

export interface DensityTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: DensityTableColumn[]
  rows: DensityTableRow[]
  caption?: string
  label?: string
  density?: DensityTableDensity
  defaultDensity?: DensityTableDensity
  onDensityChange?: (density: DensityTableDensity) => void
  emptyMessage?: string
}
