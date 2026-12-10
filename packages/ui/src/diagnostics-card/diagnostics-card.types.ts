import type * as React from "react"

export type DiagnosticStatus = "pass" | "fail" | "warn" | "pending"

export interface DiagnosticCheck {
  /** Stable key for the check row. */
  id: string
  /** Check name. */
  label: string
  /** Result shown after a run (or immediately, before any run). */
  status: DiagnosticStatus
  /** Supporting detail, e.g. a measured value or failure reason. */
  detail?: string
}

export interface DiagnosticsCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Card heading. */
  title?: string
  /** Checks with their settled results. */
  checks?: DiagnosticCheck[]
  /** How long a run stays in the pending state, in milliseconds. */
  runDurationMs?: number
  /** Called when a run finishes, with the settled checks. */
  onRunComplete?: (checks: DiagnosticCheck[]) => void
  /** Disables the run control. */
  disabled?: boolean
  /** Footer content under the check list. */
  children?: React.ReactNode
}
