import type * as React from "react"

export type ChartAnnotationTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export type ChartAnnotationsLayout = "overlay" | "list" | "both"

export interface ChartAnnotation {
  id: string
  label: string
  description?: string
  /** Position along the chart track, 0–100 (%). */
  position: number
  /** Optional dotmatrix telemetry, e.g. "MAR 12 · +18%". Defaults to the position. */
  meta?: string
  tone?: ChartAnnotationTone
}

export interface ChartAnnotationsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  annotations?: ChartAnnotation[]
  selectedId?: string
  onSelect?: (id: string, annotation: ChartAnnotation) => void
  layout?: ChartAnnotationsLayout
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
