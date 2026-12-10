import type * as React from "react"

export type BuildLogStepStatus = "pending" | "running" | "done" | "failed" | "skipped"

export interface BuildLogStep {
  id: string
  label: string
  status: BuildLogStepStatus
  /** Wall-clock duration; formatted as ms below 1s, seconds above. */
  durationMs?: number
  /** Small dotmatrix detail (file count, cache hit, error hint). */
  detail?: string
}

export interface BuildLogProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: BuildLogStep[]
  title?: string
  /** Overrides the summed step durations in the summary. */
  totalDurationMs?: number
  /** Renders each row as a button when provided. */
  onStepClick?: (step: BuildLogStep) => void
  emptyText?: string
}
