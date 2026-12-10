import type * as React from "react"

export type ScheduleViewJobStatus = "scheduled" | "running" | "done" | "failed"

export interface ScheduleViewJob {
  /** Stable job identifier. */
  id: string
  /** Job title. */
  title: string
  /** Start time label, shown in dotmatrix. */
  time: string
  /** Job status dot + label. Defaults to `"scheduled"`. */
  status?: ScheduleViewJobStatus
}

export interface ScheduleViewDay {
  /** Day name, e.g. `"Mon"`. */
  day: string
  /** Optional date label, e.g. `"Jan 12"`. */
  date?: string
  /** Jobs scheduled that day. */
  jobs: ScheduleViewJob[]
}

export interface ScheduleViewProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Schedule"`. */
  title?: string
  /** Optional week label shown next to the title. */
  weekLabel?: string
  /** Days to render as columns (two per row on narrow screens). */
  days?: ScheduleViewDay[]
  /** When provided, each job renders as a button that fires this callback. */
  onJobClick?: (job: ScheduleViewJob, dayIndex: number) => void
  /** Empty-state copy. Defaults to `"No schedule"`. */
  emptyLabel?: string
}
