import type * as React from "react"

export interface FlowStepMetric {
  /** Stable id used for selection. */
  id: string
  /** Step label, e.g. "Activated". */
  label: string
  /** Units reaching or completing this step in the period. */
  value: number
  /** Percent change versus the previous period (signed, e.g. 8.5 or -3.2). */
  delta?: number
  /** Optional supporting line shown in the detail panel. */
  detail?: string
}

export interface FlowMetricsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Flow steps in order; conversion is computed between neighbours. */
  steps: FlowStepMetric[]
  /** Visible label for the flow summary. */
  label?: string
  /** Formats a step value. Defaults to a locale integer. */
  formatValue?: (value: number) => string
  /** Controlled selected step id; internal selection otherwise. */
  selectedId?: string
  /** Fired when a step card is activated. */
  onSelect?: (step: FlowStepMetric, index: number) => void
}
