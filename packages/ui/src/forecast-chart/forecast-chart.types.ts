import type * as React from "react"

export interface ForecastActualPoint {
  label: string
  value: number
}

export interface ForecastPoint {
  label: string
  value: number
  lower: number
  upper: number
}

export interface ForecastChartProps extends React.HTMLAttributes<HTMLDivElement> {
  actual: ForecastActualPoint[]
  forecast: ForecastPoint[]
  title?: string
  unit?: string
  emptyLabel?: string
}
