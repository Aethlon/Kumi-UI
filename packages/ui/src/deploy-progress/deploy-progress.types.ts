import type * as React from "react"

export type DeployStepStatus = "complete" | "running" | "pending" | "failed"

export interface DeployStep {
  id: string
  label: string
  status?: DeployStepStatus
  duration?: string
  detail?: string
}

export interface DeployProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  /** Release version shown in dotmatrix, e.g. "v1.24.0". */
  version?: string
  steps?: DeployStep[]
  /** Index of the running step when steps carry no status. */
  currentIndex?: number
  selectedId?: string
  onSelectStep?: (step: DeployStep, index: number) => void
  /** When provided, renders an Advance button that calls this after a step completes upstream. */
  onAdvance?: () => void
  advanceLabel?: string
}
