import type * as React from "react"

export interface PerfCardMetric {
  /** Stable metric identifier, e.g. `"lcp"`. */
  id: string
  /** Metric label, e.g. `"Largest Contentful Paint"`. */
  label: string
  /** Score, 0–100. Clamped for display. */
  score: number
  /** Optional measured value, e.g. `"1.9 s"`. */
  value?: string
}

export interface PerfCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Performance"`. */
  title?: string
  /** Optional page URL label shown under the title. */
  url?: string
  /** Web-vitals style metrics; the overall score is their mean. */
  metrics?: PerfCardMetric[]
  /** Optional measurement timestamp label. */
  measuredAt?: string
  /** Empty-state copy. Defaults to `"No metrics measured"`. */
  emptyLabel?: string
}
