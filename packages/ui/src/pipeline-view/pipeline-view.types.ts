import type * as React from "react"

export type PipelineStageStatus = "passed" | "running" | "failed" | "queued" | "skipped"

export interface PipelineStage {
  id: string
  label: string
  status?: PipelineStageStatus
  duration?: string
  meta?: string
  detail?: string
}

export interface PipelineViewProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  /** Run id shown in dotmatrix, e.g. "#4821". */
  runId?: string
  stages?: PipelineStage[]
  selectedId?: string
  onSelectStage?: (stage: PipelineStage, index: number) => void
}
