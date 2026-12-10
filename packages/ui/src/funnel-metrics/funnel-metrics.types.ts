import type * as React from "react"

export interface FunnelStageMetric {
  /** Stable id used for selection. */
  id: string
  /** Stage label, e.g. "Activated". */
  label: string
  /** Units reaching this stage. */
  value: number
  /** Optional supporting line shown in the detail panel. */
  detail?: string
}

export interface FunnelMetricsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Funnel stages from widest to narrowest. */
  stages: FunnelStageMetric[]
  /** Visible label for the funnel summary. */
  label?: string
  /** Formats a stage value. Defaults to a locale integer. */
  formatValue?: (value: number) => string
  /** Shows per-stage drop-off counts and percents. Defaults to true. */
  showDropOff?: boolean
  /** Controlled selected stage id; internal selection otherwise. */
  selectedId?: string
  /** Fired when a stage row is activated. */
  onSelect?: (stage: FunnelStageMetric, index: number) => void
}
