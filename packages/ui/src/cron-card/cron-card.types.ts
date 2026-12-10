import type * as React from "react"

export type CronCardTime = Date | number | string

export interface CronCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** Job name. Defaults to `"Cron job"`. */
  label?: string
  /** Five-field cron expression, rendered in dotmatrix. */
  expression: string
  /** Human-readable expansion, e.g. `"Every day at 09:00"`. */
  human?: string
  /** Next scheduled run; formatted as a local `HH:MM` time. */
  nextRun?: CronCardTime
  /** Previous run; formatted as a local `HH:MM` time. */
  lastRun?: CronCardTime
  /** Whether the schedule is active. Defaults to `true`. */
  enabled?: boolean
  /** When provided, a Pause/Resume button toggles the schedule. */
  onToggle?: (enabled: boolean) => void
}
