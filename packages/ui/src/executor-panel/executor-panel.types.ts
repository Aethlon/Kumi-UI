export type ExecutorRunStatus = "pending" | "running" | "done" | "failed"

export interface ExecutorRun {
  id: string
  /** Tool name, rendered in dotmatrix type (for example "vitest.run"). */
  tool: string
  /** Short command or action summary, shown as secondary copy. */
  summary?: string
  status: ExecutorRunStatus
  /** Duration line (for example "1.2s"); averaged in the telemetry strip. */
  duration?: string
  /** Process exit code for failed runs (for example 1). */
  exitCode?: number
}

export interface ExecutorPanelProps {
  title?: string
  subtitle?: string
  runs: ExecutorRun[]
  /** When provided, each execution row gets an advance button. */
  onAdvanceRun?: (id: string) => void
  className?: string
}
