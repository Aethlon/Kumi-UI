import type * as React from "react"

export type JobCardStatus = "running" | "success" | "failed" | "queued" | "cancelled"

export interface JobCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Job name, e.g. "Nightly import". */
  name?: string
  /** Job id shown in dotmatrix, e.g. "#J-4821". */
  jobId?: string
  status?: JobCardStatus
  duration?: string
  startedAt?: string
  /** 0-100, shown as a progress bar while running. */
  progress?: number
  detail?: string
  onRetry?: () => void
  onCancel?: () => void
}
