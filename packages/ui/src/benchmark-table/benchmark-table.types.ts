import type * as React from "react"

export type BenchmarkTableRunStatus = "passed" | "failed" | "running"

export interface BenchmarkTableRun {
  /** Stable run identifier. */
  id: string
  /** Run label, e.g. branch or build name. */
  label: string
  /** Optional commit/date label shown under the run name. */
  commit?: string
  /** Run status. Defaults to `"passed"`. */
  status?: BenchmarkTableRunStatus
  /** Metric values by key. Missing metrics render as `—`. */
  metrics: Record<string, number>
}

export interface BenchmarkTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Card heading. Defaults to `"Benchmark runs"`. */
  title?: string
  /** Runs to compare, in order. */
  runs?: BenchmarkTableRun[]
  /** Metric keys as columns. Defaults to the first run's metric keys. */
  metrics?: string[]
  /** Display labels for metric keys. */
  metricLabels?: Record<string, string>
  /** Run id highlighted as the baseline row. */
  baselineRunId?: string
  /** Value formatter. Defaults to integers bare, decimals at one place. */
  formatValue?: (value: number) => string
  /** Empty-state copy. Defaults to `"No benchmark runs"`. */
  emptyLabel?: string
}
