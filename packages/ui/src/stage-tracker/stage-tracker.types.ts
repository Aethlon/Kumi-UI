import type * as React from "react"

export type StageTrackerStatus = "complete" | "current" | "pending" | "failed"

export interface StageTrackerStage {
  id: string
  label: string
  status?: StageTrackerStatus
  /** Dotmatrix timestamp or duration, e.g. "08:42" or "2m". */
  meta?: string
  detail?: string
}

export interface StageTrackerProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  stages?: StageTrackerStage[]
  /** Index of the current stage when stages carry no status. */
  currentIndex?: number
  selectedId?: string
  onSelectStage?: (stage: StageTrackerStage, index: number) => void
}
