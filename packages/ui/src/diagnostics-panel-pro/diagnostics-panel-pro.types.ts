import type * as React from "react"

export type DiagnosticsProStatus = "pass" | "fail" | "warn" | "pending"

export interface DiagnosticsProCheck {
  /** Stable key for the check row. */
  id: string
  /** Check name. */
  label: string
  /** Result shown after a run (or immediately, before any run). */
  status: DiagnosticsProStatus
  /** Supporting detail, e.g. a measured value or failure reason. */
  detail?: string
  /** Duration label, dotmatrix, e.g. "42 ms". */
  duration?: string
  /** Optional group heading; checks render grouped in first-seen order. */
  group?: string
}

export interface DiagnosticsPanelProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Panel heading. Defaults to "Diagnostics". */
  title?: string
  /** Checks with their settled results. */
  checks?: DiagnosticsProCheck[]
  /** How long a run stays in the pending state, in milliseconds. */
  runDurationMs?: number
  /** Called when a run finishes, with the settled checks. */
  onRunComplete?: (checks: DiagnosticsProCheck[]) => void
  /** Last-run label shown in the header, dotmatrix, e.g. "08:42". */
  lastRunAt?: string
  /** Disables the run control. */
  disabled?: boolean
  /** Footer content under the check list. */
  children?: React.ReactNode
}
