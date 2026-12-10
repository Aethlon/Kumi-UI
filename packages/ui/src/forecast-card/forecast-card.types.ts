import type * as React from "react"

export interface ForecastCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Forecast headline, e.g. "Active trials forecast". */
  title: string
  /** Most-likely predicted value. */
  predictedValue: number
  /** Lower bound of the likely range. */
  low: number
  /** Upper bound of the likely range. */
  high: number
  unit?: string
  /** Horizon chip, e.g. "NEXT 7D". */
  horizon?: string
  /** Model confidence, 0-100. */
  confidence?: number
  /** Formats numeric values for display. */
  formatValue?: (value: number) => string
  time?: string
  children?: React.ReactNode
}
