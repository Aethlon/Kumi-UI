import type * as React from "react"

export type JobRowStatus = "running" | "success" | "failed" | "queued" | "cancelled"

export interface JobRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Job name. */
  name: string
  jobId?: string
  status?: JobRowStatus
  duration?: string
  /** Fires from the trailing retry button when provided. */
  onRetry?: () => void
  /** Row activation (e.g. select this job). */
  onSelect?: () => void
}
