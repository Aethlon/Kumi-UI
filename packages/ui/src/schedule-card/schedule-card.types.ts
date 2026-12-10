import type * as React from "react"

export type ScheduleCardStatus = "scheduled" | "running" | "done" | "failed"

export interface ScheduleCardEntry {
  /** Stable entry identifier. */
  id: string
  /** Entry label, e.g. a job name or window name. */
  label: string
  /** When it runs, shown verbatim (dotmatrix). */
  time: string
}

export interface ScheduleCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Schedule"`. */
  title?: string
  /** Optional one-line summary under the title. */
  description?: string
  /** Next run, shown verbatim in dotmatrix. */
  nextRun?: string
  /** Last run label, shown verbatim in dotmatrix. */
  lastRun?: string
  /** Cadence summary, e.g. `"Daily · 09:00 UTC"`. */
  frequency?: string
  /** Status badge. Defaults to `"scheduled"`. */
  status?: ScheduleCardStatus
  /** Upcoming entries listed under the summary. */
  entries?: ScheduleCardEntry[]
  /** When provided, a "Run now" button is shown. */
  onRunNow?: () => void
}
