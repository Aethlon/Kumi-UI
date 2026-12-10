import type * as React from "react"

export interface CalendarHeatmapCell {
  /** ISO date (yyyy-mm-dd) or Date. Matched against the rendered month. */
  date: string | Date
  value: number
  /** Optional explicit level 0-4; derived from value/maxValue when omitted. */
  level?: number
  label?: string
}

export interface CalendarHeatmapProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** Month to render. Defaults to the current month. */
  month?: string | Date
  data?: CalendarHeatmapCell[]
  /** Scale ceiling for derived levels. Defaults to max value in the month. */
  maxValue?: number
  unit?: string
  showLegend?: boolean
  showWeekdays?: boolean
  onCellHover?: (cell: CalendarHeatmapCell | null, index: number) => void
  onCellSelect?: (cell: CalendarHeatmapCell, index: number) => void
  children?: React.ReactNode
}
