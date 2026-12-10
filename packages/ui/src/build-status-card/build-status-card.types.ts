import type * as React from "react"

export type BuildStatus = "queued" | "running" | "passed" | "failed" | "canceled"

export type BuildStepStatus = "pending" | "running" | "passed" | "failed" | "skipped"

export interface BuildStep {
  /** Stable key for the step row. */
  id: string
  /** Step name, e.g. "Install dependencies". */
  label: string
  /** Step result. */
  status: BuildStepStatus
  /** Step duration, shown in dotmatrix, e.g. "42s". */
  duration?: string
}

export interface BuildStatusCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card heading. Defaults to "Build". */
  title?: string
  /** Branch name shown in the meta line. */
  branch?: string
  /** Short commit sha shown in dotmatrix. */
  commit?: string
  /** Overall build status. */
  status: BuildStatus
  /** Total build duration, shown in dotmatrix, e.g. "3m 12s". */
  duration?: string
  /** Pipeline steps with their results. */
  steps?: BuildStep[]
  /** Shows a Retry action when the build failed or was canceled. */
  onRetry?: () => void
  /** Disables the retry action. */
  disabled?: boolean
  /** Footer content under the step list. */
  children?: React.ReactNode
}
