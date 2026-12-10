import type * as React from "react"

export type ExperimentPanelTone = "brand" | "sky" | "emerald" | "amber" | "violet" | "muted"

export interface ExperimentPanelVariant {
  id: string
  name: string
  weight: number
  metric?: string
  metricValue?: string
  tone?: ExperimentPanelTone
}

export interface ExperimentPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  variants?: ExperimentPanelVariant[]
  /** Step applied by the −/+ allocation buttons. */
  step?: number
  disabled?: boolean
  onWeightsChange?: (variants: ExperimentPanelVariant[]) => void
}
