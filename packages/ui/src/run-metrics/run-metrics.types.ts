import type * as React from "react"

export interface RunMetricCell {
  id?: string
  label: string
  value: React.ReactNode
  detail?: string
}

export interface RunMetricsProps extends React.HTMLAttributes<HTMLElement> {
  /** Explicit cells. When omitted, cells are derived from the scalar props below. */
  metrics?: RunMetricCell[]
  steps?: number
  tokens?: number
  cost?: string
  duration?: string
  title?: string
  subtitle?: string
}
