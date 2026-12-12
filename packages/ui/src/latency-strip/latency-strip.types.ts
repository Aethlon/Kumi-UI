import type * as React from "react"

export interface LatencyPoint {
  /** Stable point identity, e.g. a request id. */
  id: string
  /** Observed latency in `unit` (defaults to milliseconds). Negative values clamp to 0. */
  ms: number
}

export interface LatencyThresholds {
  /** At or below this value a point is fast (emerald). Defaults to 200. */
  fast?: number
  /** Above this value a point is slow (rose). Defaults to 1000. */
  slow?: number
}

export type LatencyTone = "fast" | "sky" | "amber" | "rose"

export interface LatencyStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Per-request latency points, oldest first. Empty renders nothing. */
  points: LatencyPoint[]
  /** Header label. Defaults to `"Latency"`. */
  label?: string
  /** Unit suffix for readouts. Defaults to `"ms"`. */
  unit?: string
  /** Tone boundaries. Defaults: fast 200, slow 1000 (sky up to 2.5x fast, amber up to slow). */
  thresholds?: LatencyThresholds
  /** Show the p50/p95 header summary and dashed percentile markers. Defaults to `true`. */
  showPercentiles?: boolean
}
