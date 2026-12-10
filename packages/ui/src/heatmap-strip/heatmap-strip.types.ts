import type * as React from "react"

export interface HeatmapStripCell {
  /** Raw intensity value. */
  value: number
  /** Cell tooltip / readout label. */
  label?: string
  date?: string | Date
}

export interface HeatmapStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** Structured cells. Takes precedence over `values`. */
  cells?: HeatmapStripCell[]
  /** Convenience raw values, oldest first. */
  values?: number[]
  /** Scale ceiling. Defaults to the maximum value (or 1 for empty data). */
  maxValue?: number
  /** Unit appended to values in the readout, e.g. "req/s". */
  unit?: string
  showLegend?: boolean
  onCellHover?: (cell: HeatmapStripCell, index: number) => void
  onCellSelect?: (cell: HeatmapStripCell, index: number) => void
  children?: React.ReactNode
}
