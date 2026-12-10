import type * as React from "react"

export interface CounterCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Metric name shown above the value. */
  label: string
  /** Numeric value, tweened in with `CountUp`. */
  value: number
  /** Percentage change vs. the previous period, e.g. `14.2` renders as `+14.2%`. */
  delta?: number
  /** Optional caption rendered after the delta pill, e.g. `"vs. last week"`. */
  deltaLabel?: string
  /** Prefix rendered before the animated value, e.g. `"$"`. */
  prefix?: string
  /** Suffix rendered after the animated value, e.g. `"ms"`. */
  suffix?: string
  /** Decimal places for the animated value. Default `0`. */
  decimals?: number
  /** Count-up tween duration in seconds. Default `0.9`. */
  duration?: number
  /** Leading glyph slot (phosphor `weight="light"`, 16px). */
  icon?: React.ReactNode
  /** Treat a falling delta as good (latency, errors). Default `false`. */
  invertTrend?: boolean
  /** Extra footer content under the value. */
  footer?: React.ReactNode
}
