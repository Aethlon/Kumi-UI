import type * as React from "react"

export type ExecutiveMetricTrend = "up" | "down" | "flat"

export interface ExecutiveMetric {
  /** Stable key. */
  id: string
  /** Metric label. */
  label: string
  /** Headline value (dotmatrix). */
  value: React.ReactNode
  /** Delta label, e.g. "+8% QoQ". */
  delta?: React.ReactNode
  /** Trend glyph + tint. Defaults to "flat". */
  trend?: ExecutiveMetricTrend
}

export interface ExecutiveSummaryProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Eyebrow/title line. Defaults to "Executive summary". */
  title?: React.ReactNode
  /** Hero headline — the one sentence leadership reads. */
  headline: React.ReactNode
  /** Supporting paragraph under the headline. */
  summary?: React.ReactNode
  /** Key numbers rendered as metric tiles. */
  metrics?: ExecutiveMetric[]
  /** Highlight bullets under the metrics. */
  highlights?: React.ReactNode[]
  /** Dotmatrix meta: period · updated · source. */
  meta?: React.ReactNode
  /** CTA button label. Hidden when `onAction` is omitted. */
  actionLabel?: React.ReactNode
  /** Fired when the CTA is clicked. */
  onAction?: () => void
}
