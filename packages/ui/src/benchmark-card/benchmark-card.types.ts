import type * as React from "react"

export interface BenchmarkCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Metric name. Defaults to `"Benchmark"`. */
  label?: string
  /** Current measured value. */
  value: number
  /** Baseline the value is compared against. */
  baseline: number
  /** Unit suffix shown after the value and baseline. */
  unit?: string
  /** Whether a lower value is better. Defaults to `true` (latency-style). */
  lowerIsBetter?: boolean
  /** Value formatter. Defaults to integers bare, decimals at one place. */
  formatValue?: (value: number) => string
  /** Optional note under the baseline line. */
  description?: string
}
