import type * as React from "react"

export type ReasoningTraceStepStatus = "done" | "active" | "pending" | "error"

export interface ReasoningTraceStep {
  id: string
  label: string
  detail?: string
  /** Wall-clock time spent in this step, in milliseconds. */
  elapsedMs: number
  status?: ReasoningTraceStepStatus
}

export interface ReasoningTraceProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: ReasoningTraceStep[]
  title?: string
  /** Explicit total; defaults to the sum of step elapsed times. */
  totalMs?: number
  defaultSelectedId?: string
  selectedId?: string
  onStepSelect?: (step: ReasoningTraceStep) => void
}
