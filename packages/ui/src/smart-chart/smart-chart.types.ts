import type * as React from "react"

export interface SmartChartDatum {
  label: string
  value: number
}

export interface SmartChartProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  /** Chart heading. */
  title: string
  /** Secondary line under the heading. */
  description?: string
  data: SmartChartDatum[]
  /** Suffix appended to values, for example " visits". */
  unit?: string
  /** AI insight shown in the callout under the chart. */
  insight?: string
  /** Confidence in the insight, from 0 to 1. */
  confidence?: number
  /** Initially active bar index. Defaults to the maximum bar. */
  defaultActiveIndex?: number
  onBarSelect?: (datum: SmartChartDatum, index: number) => void
  children?: React.ReactNode
}
