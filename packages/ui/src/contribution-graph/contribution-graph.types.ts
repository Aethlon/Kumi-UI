import type * as React from "react"

export interface ContributionGraphDay {
  date?: string | Date
  count: number
  label?: string
}

export interface ContributionGraphProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** One entry per day, oldest first. Defaults to a deterministic 52-week sample. */
  data?: ContributionGraphDay[]
  /** Number of week columns to generate when no data is passed. Default 52. */
  weeks?: number
  endDate?: string | Date
  /** Noun used in the total/readout, e.g. "contributions". Default "contributions". */
  unit?: string
  showLegend?: boolean
  onDayHover?: (day: ContributionGraphDay, index: number) => void
  onDaySelect?: (day: ContributionGraphDay, index: number) => void
  children?: React.ReactNode
}
