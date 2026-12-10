import type * as React from "react"

export type WatchdogStatus = "healthy" | "degraded" | "down" | "unknown"

export interface WatchdogCheck {
  /** Stable key for the check row. */
  id: string
  /** Check name, e.g. "API health". */
  label: string
  /** Last watchdog result. */
  status: WatchdogStatus
  /** Last run time label, dotmatrix, e.g. "08:42". */
  lastRun?: string
  /** Expected interval label, e.g. "every 30s". */
  interval?: string
  /** Supporting detail, e.g. a failure reason. */
  detail?: string
}

export interface WatchdogPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Panel heading. Defaults to "Watchdog". */
  title?: string
  /** Watchdog checks with their last results. */
  checks?: WatchdogCheck[]
  /** Called when a single check is re-run from its row. */
  onCheckNow?: (id: string) => void
  /** Disables per-row Check now actions. */
  disabled?: boolean
  /** Footer content under the check list. */
  children?: React.ReactNode
}
